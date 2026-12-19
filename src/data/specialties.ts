// Medical specialties — single source shared by search filters, registration
// and doctor settings. Keys are stable API values; labels are translated.
export interface Specialty {
  id: string;
  icon: string; // lucide icon name resolved by the SpecialtyIcon component
}

export const SPECIALTIES: Specialty[] = [
  { id: 'General Practitioner', icon: 'stethoscope' },
  { id: 'Cardiologist', icon: 'heart-pulse' },
  { id: 'Dermatologist', icon: 'sparkles' },
  { id: 'Pediatrician', icon: 'baby' },
  { id: 'Gynecologist', icon: 'flower-2' },
  { id: 'Orthopedist', icon: 'bone' },
  { id: 'Neurologist', icon: 'brain' },
  { id: 'Ophthalmologist', icon: 'eye' },
  { id: 'ENT Specialist', icon: 'ear' },
  { id: 'Dentist', icon: 'smile' },
  { id: 'Urologist', icon: 'activity' },
  { id: 'Gastroenterologist', icon: 'pill' },
  { id: 'Pulmonologist', icon: 'wind' },
  { id: 'Endocrinologist', icon: 'droplets' },
  { id: 'Psychiatrist', icon: 'messages-square' },
  { id: 'Rheumatologist', icon: 'accessibility' },
  { id: 'Oncologist', icon: 'ribbon' },
  { id: 'Allergist', icon: 'syringe' },
];

export const SPECIALTY_IDS = SPECIALTIES.map((s) => s.id);
