// Private Compose staging browser flow. All users and booking details here are synthetic.
// Run with a disposable stack and STAGING_BASE_URL pointing at its HTTPS Caddy endpoint.
import assert from 'node:assert/strict';
import { chromium, request } from 'playwright';

const BASE = process.env.STAGING_BASE_URL || 'https://localhost';
const email = `staging-ui-${Date.now()}@example.invalid`;
const password = 'Synthetic-UI-Test-Password-63!';
const cancelReason = `SYNTHETIC_STAGING_CANCEL_${Date.now()}`;
const pageErrors = [];

async function switchLanguage(page, currentLabel, nextLabel, lang, dir) {
  await page.getByRole('button', { name: currentLabel, exact: true }).first().click();
  await page.getByRole('menuitem', { name: nextLabel, exact: true }).click();
  await page.waitForFunction(({ expectedLang, expectedDir }) =>
    document.documentElement.lang === expectedLang && document.documentElement.dir === expectedDir,
  { expectedLang: lang, expectedDir: dir });
}

async function checkDashboard(browser, role, accountEmail, accountPassword) {
  const context = await browser.newContext({
    ignoreHTTPSErrors: true,
    viewport: { width: 1440, height: 960 },
  });
  await context.addInitScript(() => localStorage.setItem('medirdv.lang', 'en'));
  const page = await context.newPage();
  page.on('pageerror', (error) => pageErrors.push(error.message));
  try {
    await page.goto(`${BASE}/login`, { waitUntil: 'domcontentloaded' });
    await page.locator('#email').fill(accountEmail);
    await page.locator('#password').fill(accountPassword);
    await page.getByRole('button', { name: 'Log in', exact: true }).click();
    await page.waitForURL((url) => new URL(url).pathname.startsWith(`/${role}`));
    await page.locator('main').waitFor({ state: 'visible' });
    const headings = page.locator('main h1, main h2');
    await headings.first().waitFor({ state: 'visible' });
    assert.ok(await headings.count(), `${role} dashboard should render a page heading`);
    console.log(`[staging-ui] ${role} dashboard rendered`);
  } finally {
    await context.close();
  }
}

let browser;
let context;
let page;
let api;
let stage = 'launching Chromium';

try {
  browser = await chromium.launch({ headless: true });
  context = await browser.newContext({
    ignoreHTTPSErrors: true,
    viewport: { width: 1440, height: 960 },
  });
  page = await context.newPage();
  page.setDefaultTimeout(20_000);
  page.on('pageerror', (error) => pageErrors.push(error.message));
  api = await request.newContext({ baseURL: BASE, ignoreHTTPSErrors: true });

  // The Compose CI override uses Caddy's local certificate; browser TLS validation is
  // disabled only for this disposable localhost test, never for a public host.
  stage = 'home-page language switch';
  await page.goto(`${BASE}/`, { waitUntil: 'domcontentloaded' });
  await switchLanguage(page, 'Langue', 'English', 'en', 'ltr');

  stage = 'English public doctor search';
  await page.goto(`${BASE}/doctors`, { waitUntil: 'domcontentloaded' });
  await page.getByRole('heading', { name: 'Find a doctor', exact: true }).waitFor();
  await page.getByPlaceholder(/Search by name, specialty or clinic/).fill('Amina');
  await page.getByText('Dr. Amina Belkacem', { exact: true }).waitFor();
  console.log('[staging-ui] English public doctor search rendered synthetic directory results');

  // Exercise patient registration in the built production SPA with disposable values.
  stage = 'synthetic patient registration and dashboard';
  await page.goto(`${BASE}/register/patient`, { waitUntil: 'domcontentloaded' });
  await page.locator('input[autocomplete="given-name"]').fill('Staging');
  await page.locator('input[autocomplete="family-name"]').fill('Synthetic');
  await page.locator('input[autocomplete="email"]').fill(email);
  await page.locator('input[autocomplete="tel"]').fill('0550999000');
  await page.locator('input[autocomplete="new-password"]').nth(0).fill(password);
  await page.locator('input[autocomplete="new-password"]').nth(1).fill(password);
  await page.getByRole('combobox').first().click();
  await page.getByRole('option', { name: /^16\s*—/ }).click();
  await page.getByRole('button', { name: 'Create patient account', exact: true }).click();
  await page.waitForURL((url) => new URL(url).pathname === '/patient');
  await page.locator('main').getByRole('heading').first().waitFor();
  console.log('[staging-ui] patient registration, authentication, and dashboard rendered');

  stage = 'French and Arabic RTL switching';
  await switchLanguage(page, 'Language', 'Français', 'fr', 'ltr');
  await switchLanguage(page, 'Langue', 'العربية', 'ar', 'rtl');
  const rtl = await page.evaluate(() => ({
    lang: document.documentElement.lang,
    dir: document.documentElement.dir,
    width: window.innerWidth,
    scrollWidth: document.documentElement.scrollWidth,
    text: document.querySelector('main')?.innerText || '',
  }));
  assert.match(rtl.text, /[\u0600-\u06FF]/, 'Arabic dashboard should render translated Arabic text');
  assert.ok(rtl.scrollWidth <= rtl.width + 4, `Arabic RTL layout overflows horizontally (${rtl.scrollWidth}px > ${rtl.width}px)`);
  await switchLanguage(page, 'اللغة', 'English', 'en', 'ltr');
  console.log('[staging-ui] French/English switching and Arabic RTL layout passed at 1440px');

  // Query the same private Compose API to choose a real synthetic available slot.
  // The browser booking and cancellation below use only this disposable account.
  stage = 'synthetic appointment slot lookup';
  const login = await api.post('/api/auth/login', { data: { email, password } });
  assert.equal(login.status(), 200, 'registered synthetic patient should be able to log in through the API');
  const { accessToken } = await login.json();
  const auth = { Authorization: `Bearer ${accessToken}` };
  const directory = await api.get('/api/doctors?verified=1&limit=50', { headers: auth });
  assert.equal(directory.status(), 200);
  const doctors = (await directory.json()).items;
  let doctorId;
  let availableSlot;
  for (const doctor of doctors) {
    const response = await api.get(`/api/doctors/${doctor.id}/slots?days=30`, { headers: auth });
    if (!response.ok()) continue;
    const schedule = await response.json();
    const day = schedule.days.find((candidate) => candidate.slots.some((slot) => slot.available));
    if (day) {
      doctorId = doctor.id;
      availableSlot = day.slots.find((slot) => slot.available);
      break;
    }
  }
  assert.ok(doctorId && availableSlot, 'synthetic directory must have an available appointment slot');

  stage = 'synthetic booking flow on a 390px viewport';
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto(`${BASE}/book/${doctorId}`, { waitUntil: 'domcontentloaded' });
  const timeButton = page.getByRole('button', { name: availableSlot.start, exact: true });
  await timeButton.waitFor({ state: 'visible' });
  await timeButton.click();
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.locator('#reason').fill(cancelReason);
  await page.getByRole('button', { name: 'Next', exact: true }).click();
  await page.getByRole('button', { name: 'Confirm booking', exact: true }).click();
  await page.getByRole('heading', { name: 'Appointment requested!', exact: true }).waitFor();
  stage = 'synthetic appointment cancellation';
  await page.getByRole('button', { name: 'Go to my appointments', exact: true }).click();
  await page.waitForURL((url) => new URL(url).pathname === '/patient/appointments');

  const reasonLine = page.getByText(cancelReason, { exact: true });
  await reasonLine.waitFor({ state: 'visible' });
  const appointmentCard = reasonLine.locator('xpath=ancestor::div[contains(concat(" ", normalize-space(@class), " "), " group ")][1]');
  await appointmentCard.getByRole('button', { name: 'Cancel', exact: true }).click();
  const dialog = page.getByRole('dialog');
  await dialog.getByText('Cancel this appointment?', { exact: true }).waitFor();
  await dialog.getByRole('button', { name: 'Cancel appointment', exact: true }).click();
  await reasonLine.waitFor({ state: 'detached' });
  const upcoming = await api.get('/api/appointments/mine?filter=upcoming', { headers: auth });
  assert.equal(upcoming.status(), 200);
  assert.equal((await upcoming.json()).items.some((appointment) => appointment.reason === cancelReason), false);
  console.log('[staging-ui] production booking and cancellation UI completed on a 390px viewport');

  stage = 'seeded doctor dashboard';
  await checkDashboard(browser, 'doctor', 'amina.belkacem@medirdv.dz', 'Doctor123!');
  stage = 'seeded admin dashboard';
  await checkDashboard(browser, 'admin', 'admin@medirdv.dz', 'Admin123!');

  stage = 'browser page-error check';
  assert.deepEqual(pageErrors, [], `browser page errors: ${pageErrors.join('; ')}`);
} catch (error) {
  const message = error instanceof Error ? error.message : 'Unknown test failure.';
  const safeMessage = message
    .replace(/[A-Z0-9._%+-]+@example\.invalid|amina\.belkacem@medirdv\.dz|admin@medirdv\.dz/gi, '[synthetic-email]')
    .replace(/Synthetic-UI-Test-Password-63!|Doctor123!|Admin123!/g, '[synthetic-password]')
    .replace(/0550999000/g, '[synthetic-phone]')
    .replace(/[\r\n]+/g, ' ')
    .slice(0, 320);
  const failure = `${stage}: ${error instanceof Error ? error.name : 'Error'}: ${safeMessage}`;
  console.error(`[staging-ui] ${failure}`);
  if (process.env.GITHUB_ACTIONS === 'true') {
    const annotation = failure.replace(/%/g, '%25').replace(/\r/g, '%0D').replace(/\n/g, '%0A');
    console.log(`::error title=Private SPA staging failure::${annotation}`);
  }
  process.exitCode = 1;
} finally {
  await api?.dispose();
  await context?.close();
  await browser?.close();
}
