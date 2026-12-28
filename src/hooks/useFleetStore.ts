import { useCallback, useEffect, useState } from 'react';
import { buildSeedFleetData } from '../data/seedData';
import {
  Expense,
  FleetData,
  HistoryEntry,
  InspectionResult,
  MaintenanceReminder,
  TechnicalInspection,
  Vehicle,
} from '../types/fleet';
import {
  addMonthsISO,
  formatKm,
  formatPlate,
  generateId,
  getVehicleDefaultImage,
  todayISO,
} from '../utils/fleetLogic';

const STORAGE_KEY = 'autocarnet_fleet_v1';

const LEGACY_DEMO_IDS = new Set([
  'veh_peugeot_308',
  'veh_renault_captur',
  'veh_yamaha_mt07',
]);

function loadInitialData(): FleetData {
  if (typeof window === 'undefined') return buildSeedFleetData();
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return buildSeedFleetData();
    const parsed = JSON.parse(raw) as Partial<FleetData>;
    if (!Array.isArray(parsed.vehicles)) return buildSeedFleetData();
    // Smoothly migrate untouched initial 3-vehicle demo seed to the requested 5-vehicle fleet
    if (
      parsed.vehicles.length === 3 &&
      parsed.vehicles.every((v) => v && typeof v.id === 'string' && LEGACY_DEMO_IDS.has(v.id))
    ) {
      return buildSeedFleetData();
    }
    return {
      vehicles: parsed.vehicles,
      reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
      inspections: Array.isArray(parsed.inspections) ? parsed.inspections : [],
      expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
      history: Array.isArray(parsed.history) ? parsed.history : [],
    };
  } catch {
    return buildSeedFleetData();
  }
}

export interface VehicleInput {
  brand: string;
  model: string;
  nickname?: string;
  plate: string;
  type: Vehicle['type'];
  fuel: Vehicle['fuel'];
  year: number;
  mileage: number;
  serviceIntervalKm: number;
  serviceIntervalMonths: number;
  nextInspectionDate?: string;
  insuranceCompany?: string;
  insuranceRenewalDate?: string;
  color?: string;
  colorHex?: string;
  applyColorTint?: boolean;
  vin?: string;
  notes?: string;
  imageUrl?: string;
  createInitialReminder?: boolean;
}

export interface CompleteReminderPayload {
  reminderId: string;
  date: string;
  mileage: number;
  cost?: number;
  vendor?: string;
  notes?: string;
  scheduleNext: boolean;
  nextDueDate?: string;
  nextDueMileage?: number;
}

export interface InspectionInput {
  vehicleId: string;
  date: string;
  mileage: number;
  result: InspectionResult;
  nextDueDate: string;
  center?: string;
  cost?: number;
  notes?: string;
}

export function useFleetStore() {
  const [data, setData] = useState<FleetData>(loadInitialData);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    } catch {
      // Storage quota full — silently keep in memory
    }
  }, [data]);

  const addVehicle = useCallback((input: VehicleInput): Vehicle => {
    const now = todayISO();
    const vehicle: Vehicle = {
      id: generateId('veh'),
      brand: input.brand.trim(),
      model: input.model.trim(),
      nickname: input.nickname?.trim() || undefined,
      plate: formatPlate(input.plate),
      type: input.type,
      fuel: input.fuel,
      year: input.year,
      mileage: Math.max(0, Math.round(input.mileage)),
      initialMileage: Math.max(0, Math.round(input.mileage)),
      serviceIntervalKm: Math.max(1000, Math.round(input.serviceIntervalKm || 15000)),
      serviceIntervalMonths: Math.max(1, Math.round(input.serviceIntervalMonths || 12)),
      nextInspectionDate: input.nextInspectionDate || undefined,
      insuranceCompany: input.insuranceCompany?.trim() || undefined,
      insuranceRenewalDate: input.insuranceRenewalDate || undefined,
      color: input.color?.trim() || undefined,
      colorHex: input.colorHex || undefined,
      applyColorTint: Boolean(input.applyColorTint),
      vin: input.vin?.trim().toUpperCase() || undefined,
      notes: input.notes?.trim() || undefined,
      imageUrl: input.imageUrl || getVehicleDefaultImage(input.type),
      createdAt: now,
      updatedAt: now,
    };

    const newReminders: MaintenanceReminder[] = [];
    if (input.createInitialReminder !== false) {
      newReminders.push({
        id: generateId('rem'),
        vehicleId: vehicle.id,
        title: 'Révision périodique',
        category: 'revision',
        dueMileage: vehicle.mileage + vehicle.serviceIntervalKm,
        dueDate: addMonthsISO(now, vehicle.serviceIntervalMonths),
        intervalKm: vehicle.serviceIntervalKm,
        intervalMonths: vehicle.serviceIntervalMonths,
        notes: 'Rappel créé automatiquement lors de l’ajout du véhicule.',
        createdAt: now,
      });
    }

    const entry: HistoryEntry = {
      id: generateId('his'),
      vehicleId: vehicle.id,
      date: now,
      mileage: vehicle.mileage,
      type: 'kilometrage',
      title: 'Véhicule enregistré dans le parc',
      details: `${vehicle.plate} · Relevé initial : ${formatKm(vehicle.mileage)}`,
    };

    setData((prev) => ({
      ...prev,
      vehicles: [vehicle, ...prev.vehicles],
      reminders: [...newReminders, ...prev.reminders],
      history: [entry, ...prev.history],
    }));

    return vehicle;
  }, []);

  const updateVehicle = useCallback((id: string, input: VehicleInput) => {
    const now = todayISO();
    setData((prev) => ({
      ...prev,
      vehicles: prev.vehicles.map((v) =>
        v.id === id
          ? {
              ...v,
              brand: input.brand.trim(),
              model: input.model.trim(),
              nickname: input.nickname?.trim() || undefined,
              plate: formatPlate(input.plate),
              type: input.type,
              fuel: input.fuel,
              year: input.year,
              mileage: Math.max(0, Math.round(input.mileage)),
              serviceIntervalKm: Math.max(1000, Math.round(input.serviceIntervalKm || 15000)),
              serviceIntervalMonths: Math.max(1, Math.round(input.serviceIntervalMonths || 12)),
              nextInspectionDate: input.nextInspectionDate || undefined,
              insuranceCompany: input.insuranceCompany?.trim() || undefined,
              insuranceRenewalDate: input.insuranceRenewalDate || undefined,
              color: input.color?.trim() || undefined,
              colorHex: input.colorHex || undefined,
              applyColorTint: Boolean(input.applyColorTint),
              vin: input.vin?.trim().toUpperCase() || undefined,
              notes: input.notes?.trim() || undefined,
              imageUrl: input.imageUrl || getVehicleDefaultImage(input.type),
              updatedAt: now,
            }
          : v
      ),
    }));
  }, []);

  const deleteVehicle = useCallback((id: string) => {
    setData((prev) => ({
      vehicles: prev.vehicles.filter((v) => v.id !== id),
      reminders: prev.reminders.filter((r) => r.vehicleId !== id),
      inspections: prev.inspections.filter((i) => i.vehicleId !== id),
      expenses: prev.expenses.filter((e) => e.vehicleId !== id),
      history: prev.history.filter((h) => h.vehicleId !== id),
    }));
  }, []);

  const updateMileage = useCallback((vehicleId: string, newMileage: number, logEntry = true) => {
    const clean = Math.max(0, Math.round(newMileage));
    const today = todayISO();
    setData((prev) => {
      const target = prev.vehicles.find((v) => v.id === vehicleId);
      if (!target) return prev;
      const diff = clean - target.mileage;
      const newHistory =
        logEntry && diff !== 0
          ? [
              {
                id: generateId('his'),
                vehicleId,
                date: today,
                mileage: clean,
                type: 'kilometrage' as const,
                title: 'Mise à jour du kilométrage',
                details:
                  diff > 0
                    ? `${formatKm(target.mileage)} → ${formatKm(clean)} (+${formatKm(diff)})`
                    : `${formatKm(target.mileage)} → ${formatKm(clean)}`,
              },
              ...prev.history,
            ]
          : prev.history;
      return {
        ...prev,
        vehicles: prev.vehicles.map((v) =>
          v.id === vehicleId ? { ...v, mileage: clean, updatedAt: today } : v
        ),
        history: newHistory,
      };
    });
  }, []);

  const addReminder = useCallback(
    (input: Omit<MaintenanceReminder, 'id' | 'createdAt'>) => {
      const reminder: MaintenanceReminder = {
        ...input,
        id: generateId('rem'),
        title: input.title.trim(),
        createdAt: todayISO(),
      };
      setData((prev) => ({
        ...prev,
        reminders: [reminder, ...prev.reminders],
      }));
    },
    []
  );

  const deleteReminder = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      reminders: prev.reminders.filter((r) => r.id !== id),
    }));
  }, []);

  const completeReminder = useCallback((payload: CompleteReminderPayload) => {
    setData((prev) => {
      const reminder = prev.reminders.find((r) => r.id === payload.reminderId);
      if (!reminder) return prev;
      const vehicle = prev.vehicles.find((v) => v.id === reminder.vehicleId);
      if (!vehicle) return prev;

      const updatedVehicles = prev.vehicles.map((v) =>
        v.id === vehicle.id && payload.mileage > v.mileage
          ? { ...v, mileage: Math.round(payload.mileage), updatedAt: payload.date }
          : v
      );

      let updatedReminders: MaintenanceReminder[];
      if (payload.scheduleNext) {
        updatedReminders = prev.reminders.map((r) =>
          r.id === reminder.id
            ? {
                ...r,
                lastDoneDate: payload.date,
                lastDoneMileage: Math.round(payload.mileage),
                dueDate: payload.nextDueDate || undefined,
                dueMileage:
                  typeof payload.nextDueMileage === 'number'
                    ? Math.round(payload.nextDueMileage)
                    : undefined,
              }
            : r
        );
      } else {
        updatedReminders = prev.reminders.filter((r) => r.id !== reminder.id);
      }

      const newExpenses: Expense[] =
        typeof payload.cost === 'number' && payload.cost > 0
          ? [
              {
                id: generateId('exp'),
                vehicleId: vehicle.id,
                date: payload.date,
                amount: Math.round(payload.cost * 100) / 100,
                category: reminder.category === 'pneus' ? 'pneus' : 'entretien',
                label: reminder.title,
                mileage: Math.round(payload.mileage),
                vendor: payload.vendor?.trim() || undefined,
                notes: payload.notes?.trim() || undefined,
              },
              ...prev.expenses,
            ]
          : prev.expenses;

      const newHistory: HistoryEntry[] = [
        {
          id: generateId('his'),
          vehicleId: vehicle.id,
          date: payload.date,
          mileage: Math.round(payload.mileage),
          type: 'entretien',
          title: `${reminder.title} effectué`,
          details: payload.notes?.trim() || undefined,
          cost:
            typeof payload.cost === 'number' && payload.cost > 0
              ? Math.round(payload.cost * 100) / 100
              : undefined,
          vendor: payload.vendor?.trim() || undefined,
        },
        ...prev.history,
      ];

      return {
        ...prev,
        vehicles: updatedVehicles,
        reminders: updatedReminders,
        expenses: newExpenses,
        history: newHistory,
      };
    });
  }, []);

  const recordInspection = useCallback((input: InspectionInput) => {
    const inspection: TechnicalInspection = {
      id: generateId('ct'),
      vehicleId: input.vehicleId,
      date: input.date,
      mileage: Math.round(input.mileage),
      result: input.result,
      nextDueDate: input.nextDueDate,
      center: input.center?.trim() || undefined,
      cost:
        typeof input.cost === 'number' && input.cost > 0
          ? Math.round(input.cost * 100) / 100
          : undefined,
      notes: input.notes?.trim() || undefined,
    };

    setData((prev) => {
      const updatedVehicles = prev.vehicles.map((v) =>
        v.id === input.vehicleId
          ? {
              ...v,
              nextInspectionDate: input.nextDueDate,
              mileage: Math.max(v.mileage, Math.round(input.mileage)),
              updatedAt: input.date,
            }
          : v
      );

      const newExpenses: Expense[] =
        typeof inspection.cost === 'number' && inspection.cost > 0
          ? [
              {
                id: generateId('exp'),
                vehicleId: input.vehicleId,
                date: input.date,
                amount: inspection.cost,
                category: 'controle_technique',
                label:
                  input.result === 'favorable'
                    ? 'Contrôle technique (favorable)'
                    : 'Contrôle technique (contre-visite)',
                mileage: inspection.mileage,
                vendor: inspection.center,
                notes: inspection.notes,
              },
              ...prev.expenses,
            ]
          : prev.expenses;

      const newHistory: HistoryEntry[] = [
        {
          id: generateId('his'),
          vehicleId: input.vehicleId,
          date: input.date,
          mileage: inspection.mileage,
          type: 'controle_technique',
          title:
            input.result === 'favorable'
              ? 'Contrôle technique favorable'
              : 'Contrôle technique — contre-visite',
          details: input.notes?.trim() || `Prochain CT : ${input.nextDueDate}`,
          cost: inspection.cost,
          vendor: inspection.center,
        },
        ...prev.history,
      ];

      return {
        ...prev,
        vehicles: updatedVehicles,
        inspections: [inspection, ...prev.inspections],
        expenses: newExpenses,
        history: newHistory,
      };
    });
  }, []);

  const addExpense = useCallback((input: Omit<Expense, 'id'>) => {
    const expense: Expense = {
      ...input,
      id: generateId('exp'),
      amount: Math.round(input.amount * 100) / 100,
      label: input.label.trim(),
    };

    setData((prev) => {
      const updatedVehicles =
        typeof expense.mileage === 'number'
          ? prev.vehicles.map((v) =>
              v.id === expense.vehicleId && expense.mileage! > v.mileage
                ? { ...v, mileage: Math.round(expense.mileage!), updatedAt: expense.date }
                : v
            )
          : prev.vehicles;

      const entry: HistoryEntry = {
        id: generateId('his'),
        vehicleId: expense.vehicleId,
        date: expense.date,
        mileage: expense.mileage,
        type:
          expense.category === 'entretien' || expense.category === 'pneus' || expense.category === 'reparation'
            ? 'entretien'
            : expense.category === 'controle_technique'
              ? 'controle_technique'
              : 'depense',
        title: expense.label,
        details:
          typeof expense.liters === 'number' && expense.liters > 0
            ? `${expense.liters} L${expense.vendor ? ` chez ${expense.vendor}` : ''}`
            : expense.notes,
        cost: expense.amount,
        vendor: expense.vendor,
      };

      return {
        ...prev,
        vehicles: updatedVehicles,
        expenses: [expense, ...prev.expenses],
        history: [entry, ...prev.history],
      };
    });
  }, []);

  const deleteExpense = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      expenses: prev.expenses.filter((e) => e.id !== id),
    }));
  }, []);

  const deleteHistoryEntry = useCallback((id: string) => {
    setData((prev) => ({
      ...prev,
      history: prev.history.filter((h) => h.id !== id),
    }));
  }, []);

  const importData = useCallback((jsonText: string): boolean => {
    try {
      const parsed = JSON.parse(jsonText) as Partial<FleetData>;
      if (!Array.isArray(parsed.vehicles)) return false;
      setData({
        vehicles: parsed.vehicles,
        reminders: Array.isArray(parsed.reminders) ? parsed.reminders : [],
        inspections: Array.isArray(parsed.inspections) ? parsed.inspections : [],
        expenses: Array.isArray(parsed.expenses) ? parsed.expenses : [],
        history: Array.isArray(parsed.history) ? parsed.history : [],
      });
      return true;
    } catch {
      return false;
    }
  }, []);

  const resetToDemo = useCallback(() => {
    setData(buildSeedFleetData());
  }, []);

  const clearAll = useCallback(() => {
    setData({
      vehicles: [],
      reminders: [],
      inspections: [],
      expenses: [],
      history: [],
    });
  }, []);

  return {
    data,
    addVehicle,
    updateVehicle,
    deleteVehicle,
    updateMileage,
    addReminder,
    deleteReminder,
    completeReminder,
    recordInspection,
    addExpense,
    deleteExpense,
    deleteHistoryEntry,
    importData,
    resetToDemo,
    clearAll,
  };
}
