# Research and open-source resources

Research was done before implementation. The repository patterns below informed architecture and product decisions; their application code was **not copied** into Medirdv. UI primitives were written for this project rather than vendoring third-party dashboard kits.

## Booking and architecture research

- [srivishnu1644/healthcare-appointment-platform](https://github.com/srivishnu1644/healthcare-appointment-platform) — inspected booking transaction/slot-conflict handling, guarded status transitions and refresh-token rotation patterns.
- [knaumovich/doctor-appointment-booking-scheduler](https://github.com/knaumovich/doctor-appointment-booking-scheduler) — inspected the idea of deriving availability from working hours minus time off, booked slots and past times, with the same rules shared between UI and server.
- [Leosabinghimire/Doctor-Appointment-Booking-System](https://github.com/Leosabinghimire/Doctor-Appointment-Booking-System) — reviewed server-side validation, hashed credentials and database uniqueness as booking guardrails.

These repositories were references only. No source files from them were incorporated. Their current license terms should be checked upstream before any future code reuse.

## Algerian location data used

- [yasserstudio/geoalgeria](https://github.com/yasserstudio/geoalgeria) — MIT-licensed Algerian wilaya/commune data. The published `geoalgeria@3.0.0` dataset was adapted into `src/data/algeria.ts` (69 wilayas and 1,541 communes). The source and license are noted in the data file header.

## Libraries and UI references

- [React](https://github.com/facebook/react), [Vite](https://github.com/vitejs/vite), [Tailwind CSS](https://github.com/tailwindlabs/tailwindcss) and [React Router](https://github.com/remix-run/react-router) — application foundation.
- [Framer Motion](https://github.com/framer/motion) — motion primitives; distributed under MIT. Used for restrained page, list, dialog and chart interactions.
- [Radix UI](https://github.com/radix-ui/primitives) — accessible interaction primitives; MIT. Composed into Medirdv-branded controls.
- [Lucide](https://github.com/lucide-icons/lucide) — MIT icon set.
- [Recharts](https://github.com/recharts/recharts) — MIT chart library.
- [shadcn/ui](https://github.com/shadcn-ui/ui) — style/composition inspiration; components here are project-owned and use Radix rather than copied from a generated shadcn project.
- [Magic UI](https://github.com/magicuidesign/magicui) — reviewed as motion inspiration; no code copied.
- [Aceternity UI](https://ui.aceternity.com/) — reviewed; its free-tier terms restrict source redistribution, so no Aceternity source was vendored.
- [React Bits](https://github.com/DavidHDev/react-bits) — considered as an interaction reference; no code copied.

Consult each upstream repository's current license before adopting or distributing additional code. The source files in this repository retain their own project license status; the geoalgeria-derived data is separately attributed.
