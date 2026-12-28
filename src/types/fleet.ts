export type VehicleType = 'berline' | 'break' | 'citadine' | 'suv' | 'utilitaire' | 'moto';

export type FuelType = 'essence' | 'diesel' | 'hybride' | 'electrique' | 'gpl';

export type UrgencyStatus = 'ok' | 'due_soon' | 'overdue';

export type ReminderCategory =
  | 'vidange'
  | 'revision'
  | 'freins'
  | 'pneus'
  | 'courroie'
  | 'filtres'
  | 'batterie'
  | 'autre';

export type ExpenseCategory =
  | 'entretien'
  | 'controle_technique'
  | 'carburant'
  | 'assurance'
  | 'pneus'
  | 'reparation'
  | 'peage_parking'
  | 'autre';

export type InspectionResult = 'favorable' | 'contre_visite';

export interface Vehicle {
  id: string;
  brand: string;
  model: string;
  nickname?: string;
  plate: string;
  type: VehicleType;
  fuel: FuelType;
  year: number;
  mileage: number;
  initialMileage?: number;
  serviceIntervalKm: number;
  serviceIntervalMonths: number;
  nextInspectionDate?: string; // YYYY-MM-DD
  insuranceCompany?: string;
  insuranceRenewalDate?: string;
  color?: string;
  colorHex?: string;
  applyColorTint?: boolean;
  vin?: string;
  notes?: string;
  imageUrl?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MaintenanceReminder {
  id: string;
  vehicleId: string;
  title: string;
  category: ReminderCategory;
  dueDate?: string; // YYYY-MM-DD
  dueMileage?: number;
  intervalKm?: number;
  intervalMonths?: number;
  lastDoneDate?: string;
  lastDoneMileage?: number;
  notes?: string;
  createdAt: string;
}

export interface TechnicalInspection {
  id: string;
  vehicleId: string;
  date: string; // YYYY-MM-DD
  nextDueDate: string; // YYYY-MM-DD
  mileage: number;
  result: InspectionResult;
  center?: string;
  cost?: number;
  notes?: string;
}

export interface Expense {
  id: string;
  vehicleId: string;
  date: string; // YYYY-MM-DD
  amount: number;
  category: ExpenseCategory;
  label: string;
  mileage?: number;
  liters?: number;
  vendor?: string;
  notes?: string;
}

export interface HistoryEntry {
  id: string;
  vehicleId: string;
  date: string; // YYYY-MM-DD
  mileage?: number;
  type: 'entretien' | 'controle_technique' | 'depense' | 'kilometrage';
  title: string;
  details?: string;
  cost?: number;
  vendor?: string;
}

export interface FleetData {
  vehicles: Vehicle[];
  reminders: MaintenanceReminder[];
  inspections: TechnicalInspection[];
  expenses: Expense[];
  history: HistoryEntry[];
}

export type AppTab = 'parc' | 'rappels' | 'depenses' | 'historique';
