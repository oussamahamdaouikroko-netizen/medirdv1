import { lazy, Suspense } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { PublicLayout } from '@/components/layouts/PublicLayout';
import { DashboardLayout } from '@/components/layouts/DashboardLayout';
import { RequireRole, RouteFallback } from '@/components/ProtectedRoute';
import NotFound from '@/pages/NotFound';

const Home = lazy(() => import('@/pages/public/Home'));
const About = lazy(() => import('@/pages/public/About'));
const FindDoctors = lazy(() => import('@/pages/public/FindDoctors'));
const DoctorProfile = lazy(() => import('@/pages/public/DoctorProfile'));
const Booking = lazy(() => import('@/pages/public/Booking'));
const Login = lazy(() => import('@/pages/public/Login'));
const Contact = lazy(() => import('@/pages/public/Contact'));
const FAQ = lazy(() => import('@/pages/public/FAQ'));
const { RegisterPatient, RegisterDoctor } = {
  RegisterPatient: lazy(() => import('@/pages/public/Register').then((m) => ({ default: m.RegisterPatient }))),
  RegisterDoctor: lazy(() => import('@/pages/public/Register').then((m) => ({ default: m.RegisterDoctor }))),
};

const PatientOverview = lazy(() => import('@/pages/patient/OverviewAndAppointments').then((m) => ({ default: m.PatientOverview })));
const PatientAppointments = lazy(() => import('@/pages/patient/OverviewAndAppointments').then((m) => ({ default: m.PatientAppointments })));
const PatientHistory = lazy(() => import('@/pages/patient/OverviewAndAppointments').then((m) => ({ default: m.PatientHistory })));
const PatientFavorites = lazy(() => import('@/pages/patient/OverviewAndAppointments').then((m) => ({ default: m.PatientFavorites })));
const PatientBook = lazy(() => import('@/pages/patient/Book').then((m) => ({ default: m.PatientBook })));
const PatientProfile = lazy(() => import('@/pages/patient/ProfileSettings').then((m) => ({ default: m.PatientProfile })));
const PatientNotifications = lazy(() => import('@/pages/patient/ProfileSettings').then((m) => ({ default: m.NotificationsPage })));
const PatientSettings = lazy(() => import('@/pages/patient/ProfileSettings').then((m) => ({ default: m.SettingsPage })));

const DoctorOverview = lazy(() => import('@/pages/doctor/OverviewAndToday').then((m) => ({ default: m.DoctorOverview })));
const DoctorToday = lazy(() => import('@/pages/doctor/OverviewAndToday').then((m) => ({ default: m.DoctorToday })));
const DoctorCalendar = lazy(() => import('@/pages/doctor/Schedule').then((m) => ({ default: m.DoctorCalendar })));
const DoctorAppointments = lazy(() => import('@/pages/doctor/Schedule').then((m) => ({ default: m.DoctorAppointments })));
const DoctorPatients = lazy(() => import('@/pages/doctor/Schedule').then((m) => ({ default: m.DoctorPatients })));
const DoctorPatientProfile = lazy(() => import('@/pages/doctor/Schedule').then((m) => ({ default: m.DoctorPatientProfile })));
const DoctorAvailability = lazy(() => import('@/pages/doctor/Practice').then((m) => ({ default: m.DoctorAvailability })));
const DoctorRevenue = lazy(() => import('@/pages/doctor/Practice').then((m) => ({ default: m.DoctorRevenue })));
const DoctorSettings = lazy(() => import('@/pages/doctor/AccountSettings').then((m) => ({ default: m.DoctorSettings })));
const DoctorNotifications = lazy(() => import('@/pages/patient/ProfileSettings').then((m) => ({ default: m.NotificationsPage })));

const AdminOverview = lazy(() => import('@/pages/admin/OverviewAndReports').then((m) => ({ default: m.AdminOverview })));
const AdminReports = lazy(() => import('@/pages/admin/OverviewAndReports').then((m) => ({ default: m.AdminReports })));
const AdminDoctors = lazy(() => import('@/pages/admin/Management').then((m) => ({ default: m.AdminDoctors })));
const AdminPatients = lazy(() => import('@/pages/admin/Management').then((m) => ({ default: m.AdminPatients })));
const AdminAppointments = lazy(() => import('@/pages/admin/Management').then((m) => ({ default: m.AdminAppointments })));
const AdminVerification = lazy(() => import('@/pages/admin/Management').then((m) => ({ default: m.AdminVerification })));
const AdminSettings = lazy(() => import('@/pages/admin/Settings').then((m) => ({ default: m.AdminSettings })));

function RouteTree() {
  return (
    <Suspense fallback={<RouteFallback />}>
      <Routes>
        <Route element={<PublicLayout />}>
          <Route index element={<Home />} />
          <Route path="about" element={<About />} />
          <Route path="doctors" element={<FindDoctors />} />
          <Route path="doctors/:id" element={<DoctorProfile />} />
          <Route path="book/:doctorId" element={<Booking />} />
          <Route path="login" element={<Login />} />
          <Route path="register/patient" element={<RegisterPatient />} />
          <Route path="register/doctor" element={<RegisterDoctor />} />
          <Route path="contact" element={<Contact />} />
          <Route path="faq" element={<FAQ />} />
          <Route path="*" element={<NotFound />} />
        </Route>

        <Route path="/patient" element={<RequireRole role="patient"><DashboardLayout role="patient" /></RequireRole>}>
          <Route index element={<PatientOverview />} />
          <Route path="appointments" element={<PatientAppointments />} />
          <Route path="book" element={<PatientBook />} />
          <Route path="history" element={<PatientHistory />} />
          <Route path="favorites" element={<PatientFavorites />} />
          <Route path="profile" element={<PatientProfile />} />
          <Route path="notifications" element={<PatientNotifications />} />
          <Route path="settings" element={<PatientSettings />} />
        </Route>

        <Route path="/doctor" element={<RequireRole role="doctor"><DashboardLayout role="doctor" /></RequireRole>}>
          <Route index element={<DoctorOverview />} />
          <Route path="today" element={<DoctorToday />} />
          <Route path="calendar" element={<DoctorCalendar />} />
          <Route path="appointments" element={<DoctorAppointments />} />
          <Route path="patients" element={<DoctorPatients />} />
          <Route path="patients/:id" element={<DoctorPatientProfile />} />
          <Route path="availability" element={<DoctorAvailability />} />
          <Route path="revenue" element={<DoctorRevenue />} />
          <Route path="settings" element={<DoctorSettings />} />
          <Route path="notifications" element={<DoctorNotifications />} />
        </Route>

        <Route path="/admin" element={<RequireRole role="admin"><DashboardLayout role="admin" /></RequireRole>}>
          <Route index element={<AdminOverview />} />
          <Route path="doctors" element={<AdminDoctors />} />
          <Route path="patients" element={<AdminPatients />} />
          <Route path="appointments" element={<AdminAppointments />} />
          <Route path="verification" element={<AdminVerification />} />
          <Route path="reports" element={<AdminReports />} />
          <Route path="settings" element={<AdminSettings />} />
        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </Suspense>
  );
}

export default function App() {
  return <BrowserRouter><RouteTree /></BrowserRouter>;
}
