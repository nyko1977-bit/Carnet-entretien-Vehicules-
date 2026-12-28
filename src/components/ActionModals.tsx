import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { CompleteReminderPayload, InspectionInput } from '../hooks/useFleetStore';
import {
  Expense,
  ExpenseCategory,
  InspectionResult,
  MaintenanceReminder,
  ReminderCategory,
  Vehicle,
} from '../types/fleet';
import {
  EXPENSE_CATEGORY_LABELS,
  REMINDER_CATEGORY_LABELS,
  addMonthsISO,
  getVehicleName,
  todayISO,
} from '../utils/fleetLogic';

const ModalShell: React.FC<{
  title: string;
  subtitle?: string;
  onClose: () => void;
  children: React.ReactNode;
}> = ({ title, subtitle, onClose, children }) => (
  <div
    className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs sm:items-center sm:p-4"
    onClick={onClose}
  >
    <div
      role="dialog"
      aria-modal="true"
      className="flex max-h-[90vh] w-full max-w-lg flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="shrink-0 border-b border-slate-100 px-5 pt-3 pb-4 sm:px-6 sm:pt-5 dark:border-slate-800">
        <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden dark:bg-slate-700" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-slate-100">{title}</h2>
            {subtitle && (
              <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">{subtitle}</p>
            )}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-9 w-9 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
      </div>
      <div className="overflow-y-auto px-5 py-5 pb-safe sm:px-6">{children}</div>
    </div>
  </div>
);

/* 1. Add Reminder Modal */
export const AddReminderModal: React.FC<{
  open: boolean;
  vehicles: Vehicle[];
  defaultVehicleId?: string;
  onClose: () => void;
  onSave: (input: Omit<MaintenanceReminder, 'id' | 'createdAt'>) => void;
}> = ({ open, vehicles, defaultVehicleId, onClose, onSave }) => {
  const [vehicleId, setVehicleId] = useState('');
  const [title, setTitle] = useState('');
  const [category, setCategory] = useState<ReminderCategory>('vidange');
  const [dueDate, setDueDate] = useState('');
  const [dueMileage, setDueMileage] = useState('');
  const [intervalKm, setIntervalKm] = useState('15000');
  const [intervalMonths, setIntervalMonths] = useState('12');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const vid = defaultVehicleId || vehicles[0]?.id || '';
    const v = vehicles.find((x) => x.id === vid);
    setVehicleId(vid);
    setTitle('');
    setCategory('vidange');
    setDueDate(addMonthsISO(todayISO(), v?.serviceIntervalMonths || 12));
    setDueMileage(v ? String(v.mileage + v.serviceIntervalKm) : '');
    setIntervalKm(String(v?.serviceIntervalKm || 15000));
    setIntervalMonths(String(v?.serviceIntervalMonths || 12));
    setNotes('');
    setError('');
  }, [open, defaultVehicleId, vehicles]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleId || !title.trim()) {
      setError('Sélectionnez un véhicule et saisissez un intitulé.');
      return;
    }
    if (!dueDate && !dueMileage) {
      setError('Indiquez au moins une date ou un kilométrage d’échéance.');
      return;
    }
    onSave({
      vehicleId,
      title: title.trim(),
      category,
      dueDate: dueDate || undefined,
      dueMileage: dueMileage ? Math.round(Number(dueMileage)) : undefined,
      intervalKm: intervalKm ? Math.round(Number(intervalKm)) : undefined,
      intervalMonths: intervalMonths ? Math.round(Number(intervalMonths)) : undefined,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <ModalShell title="Nouveau rappel d’entretien" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Véhicule
          </label>
          <select
            value={vehicleId}
            onChange={(e) => setVehicleId(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {getVehicleName(v)} ({v.plate})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Intitulé *
            </label>
            <input
              type="text"
              placeholder="ex. Vidange moteur"
              value={title}
              onChange={(e) => {
                setTitle(e.target.value);
                setError('');
              }}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Catégorie
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ReminderCategory)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {(Object.keys(REMINDER_CATEGORY_LABELS) as ReminderCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {REMINDER_CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Échéance (date)
            </label>
            <input
              type="date"
              value={dueDate}
              onChange={(e) => setDueDate(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Échéance (km)
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={dueMileage}
              onChange={(e) => setDueMileage(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Répéter tous les (km)
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={intervalKm}
              onChange={(e) => setIntervalKm(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-slate-600 dark:text-slate-400">
              Répéter tous les (mois)
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={intervalMonths}
              onChange={(e) => setIntervalMonths(e.target.value)}
              className="mt-1 h-10 w-full rounded-xl border border-slate-200 bg-slate-50 px-3 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Notes (optionnel)
          </label>
          <input
            type="text"
            placeholder="Référence pièce, huile…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] flex-1 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="min-h-[46px] flex-1 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Créer le rappel
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

/* 2. Complete Reminder Modal */
export const CompleteReminderModal: React.FC<{
  reminder: MaintenanceReminder | null;
  vehicle: Vehicle | null;
  onClose: () => void;
  onConfirm: (payload: CompleteReminderPayload) => void;
}> = ({ reminder, vehicle, onClose, onConfirm }) => {
  const [date, setDate] = useState(todayISO());
  const [mileage, setMileage] = useState('');
  const [cost, setCost] = useState('');
  const [vendor, setVendor] = useState('');
  const [notes, setNotes] = useState('');
  const [scheduleNext, setScheduleNext] = useState(true);

  useEffect(() => {
    if (!reminder || !vehicle) return;
    setDate(todayISO());
    setMileage(String(vehicle.mileage));
    setCost('');
    setVendor('');
    setNotes('');
    setScheduleNext(Boolean(reminder.intervalKm || reminder.intervalMonths));
  }, [reminder, vehicle]);

  if (!reminder || !vehicle) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const km = Math.round(Number(mileage) || vehicle.mileage);
    const nextDueDate =
      scheduleNext && reminder.intervalMonths
        ? addMonthsISO(date, reminder.intervalMonths)
        : undefined;
    const nextDueMileage =
      scheduleNext && reminder.intervalKm ? km + reminder.intervalKm : undefined;

    onConfirm({
      reminderId: reminder.id,
      date,
      mileage: km,
      cost: cost ? Number(cost) : undefined,
      vendor: vendor.trim() || undefined,
      notes: notes.trim() || undefined,
      scheduleNext,
      nextDueDate,
      nextDueMileage,
    });
    onClose();
  };

  return (
    <ModalShell
      title="Valider l’entretien"
      subtitle={`${reminder.title} · ${getVehicleName(vehicle)}`}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Date d’intervention
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Kilométrage (km)
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Coût (€, optionnel)
            </label>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              placeholder="ex. 195"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Garage / centre
            </label>
            <input
              type="text"
              placeholder="ex. Norauto"
              value={vendor}
              onChange={(e) => setVendor(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Observations
          </label>
          <input
            type="text"
            placeholder="Détails de la facture, pièces changées…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        {(reminder.intervalKm || reminder.intervalMonths) && (
          <label className="flex items-start gap-2.5 rounded-xl bg-slate-50 p-3 text-xs text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 cursor-pointer">
            <input
              type="checkbox"
              checked={scheduleNext}
              onChange={(e) => setScheduleNext(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600"
            />
            <span>
              Reprogrammer automatiquement la prochaine échéance (
              {[
                reminder.intervalKm ? `+${reminder.intervalKm.toLocaleString('fr-FR')} km` : null,
                reminder.intervalMonths ? `+${reminder.intervalMonths} mois` : null,
              ]
                .filter(Boolean)
                .join(' / ')}
              )
            </span>
          </label>
        )}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] flex-1 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="min-h-[46px] flex-1 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Valider et archiver
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

/* 3. Record Technical Inspection Modal */
export const InspectionModal: React.FC<{
  open: boolean;
  vehicles: Vehicle[];
  defaultVehicleId?: string;
  onClose: () => void;
  onSave: (input: InspectionInput) => void;
}> = ({ open, vehicles, defaultVehicleId, onClose, onSave }) => {
  const [vehicleId, setVehicleId] = useState('');
  const [date, setDate] = useState(todayISO());
  const [mileage, setMileage] = useState('');
  const [result, setResult] = useState<InspectionResult>('favorable');
  const [nextDueDate, setNextDueDate] = useState('');
  const [center, setCenter] = useState('');
  const [cost, setCost] = useState('79');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (!open) return;
    const vid = defaultVehicleId || vehicles[0]?.id || '';
    const v = vehicles.find((x) => x.id === vid);
    const today = todayISO();
    setVehicleId(vid);
    setDate(today);
    setMileage(v ? String(v.mileage) : '');
    setResult('favorable');
    setNextDueDate(addMonthsISO(today, v?.type === 'moto' ? 36 : 24));
    setCenter('');
    setCost(v?.type === 'moto' ? '55' : '79');
    setNotes('');
  }, [open, defaultVehicleId, vehicles]);

  if (!open) return null;

  const handleResultChange = (nextResult: InspectionResult) => {
    setResult(nextResult);
    const v = vehicles.find((x) => x.id === vehicleId);
    setNextDueDate(
      nextResult === 'favorable'
        ? addMonthsISO(date, v?.type === 'moto' ? 36 : 24)
        : addMonthsISO(date, 2)
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!vehicleId || !nextDueDate) return;
    onSave({
      vehicleId,
      date,
      mileage: Math.round(Number(mileage) || 0),
      result,
      nextDueDate,
      center: center.trim() || undefined,
      cost: cost ? Number(cost) : undefined,
      notes: notes.trim() || undefined,
    });
    onClose();
  };

  return (
    <ModalShell title="Enregistrer un contrôle technique" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Véhicule
          </label>
          <select
            value={vehicleId}
            onChange={(e) => {
              setVehicleId(e.target.value);
              const v = vehicles.find((x) => x.id === e.target.value);
              if (v) setMileage(String(v.mileage));
            }}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {getVehicleName(v)} ({v.plate})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-3">
          {(['favorable', 'contre_visite'] as InspectionResult[]).map((r) => (
            <button
              key={r}
              type="button"
              onClick={() => handleResultChange(r)}
              className={`min-h-[44px] rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                result === r
                  ? r === 'favorable'
                    ? 'border-emerald-600 bg-emerald-50 text-emerald-800 dark:border-emerald-500 dark:bg-emerald-950/60 dark:text-emerald-300'
                    : 'border-amber-600 bg-amber-50 text-amber-800 dark:border-amber-500 dark:bg-amber-950/60 dark:text-amber-300'
                  : 'border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300'
              }`}
            >
              {r === 'favorable' ? 'Résultat favorable' : 'Contre-visite (+2 mois)'}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Date du passage
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Kilométrage (km)
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Prochaine échéance *
            </label>
            <input
              type="date"
              required
              value={nextDueDate}
              onChange={(e) => setNextDueDate(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Tarif (€)
            </label>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              value={cost}
              onChange={(e) => setCost(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Centre de contrôle
          </label>
          <input
            type="text"
            placeholder="ex. Dekra, Autovision, Securitest"
            value={center}
            onChange={(e) => setCenter(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Défaillances / remarques
          </label>
          <input
            type="text"
            placeholder="RAS ou observations mineures…"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] flex-1 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="min-h-[46px] flex-1 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Enregistrer le CT
          </button>
        </div>
      </form>
    </ModalShell>
  );
};

/* 4. Add Expense Modal */
export const AddExpenseModal: React.FC<{
  open: boolean;
  vehicles: Vehicle[];
  defaultVehicleId?: string;
  onClose: () => void;
  onSave: (input: Omit<Expense, 'id'>) => void;
}> = ({ open, vehicles, defaultVehicleId, onClose, onSave }) => {
  const [vehicleId, setVehicleId] = useState('');
  const [category, setCategory] = useState<ExpenseCategory>('carburant');
  const [label, setLabel] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState(todayISO());
  const [mileage, setMileage] = useState('');
  const [liters, setLiters] = useState('');
  const [vendor, setVendor] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const vid = defaultVehicleId || vehicles[0]?.id || '';
    const v = vehicles.find((x) => x.id === vid);
    setVehicleId(vid);
    setCategory('carburant');
    setLabel('');
    setAmount('');
    setDate(todayISO());
    setMileage(v ? String(v.mileage) : '');
    setLiters('');
    setVendor('');
    setError('');
  }, [open, defaultVehicleId, vehicles]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const numAmount = Number(amount);
    if (!vehicleId || !Number.isFinite(numAmount) || numAmount <= 0) {
      setError('Veuillez indiquer un véhicule et un montant supérieur à 0 €.');
      return;
    }
    const finalLabel = label.trim() || EXPENSE_CATEGORY_LABELS[category];
    onSave({
      vehicleId,
      category,
      label: finalLabel,
      amount: numAmount,
      date,
      mileage: mileage ? Math.round(Number(mileage)) : undefined,
      liters: category === 'carburant' && liters ? Number(liters) : undefined,
      vendor: vendor.trim() || undefined,
    });
    onClose();
  };

  return (
    <ModalShell title="Ajouter une dépense" onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Véhicule
          </label>
          <select
            value={vehicleId}
            onChange={(e) => {
              setVehicleId(e.target.value);
              const v = vehicles.find((x) => x.id === e.target.value);
              if (v) setMileage(String(v.mileage));
            }}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          >
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {getVehicleName(v)} ({v.plate})
              </option>
            ))}
          </select>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Catégorie
            </label>
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value as ExpenseCategory)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            >
              {(Object.keys(EXPENSE_CATEGORY_LABELS) as ExpenseCategory[]).map((cat) => (
                <option key={cat} value={cat}>
                  {EXPENSE_CATEGORY_LABELS[cat]}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Montant (€) *
            </label>
            <input
              type="number"
              inputMode="decimal"
              min={0}
              step="0.01"
              placeholder="ex. 68.50"
              value={amount}
              onChange={(e) => {
                setAmount(e.target.value);
                setError('');
              }}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              autoFocus
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
            Libellé
          </label>
          <input
            type="text"
            placeholder={`ex. ${category === 'carburant' ? 'Plein SP95-E10' : 'Vidange & filtres'}`}
            value={label}
            onChange={(e) => setLabel(e.target.value)}
            className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Date
            </label>
            <input
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Kilométrage (km)
            </label>
            <input
              type="number"
              inputMode="numeric"
              min={0}
              value={mileage}
              onChange={(e) => setMileage(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {category === 'carburant' && (
            <div>
              <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                Volume (litres)
              </label>
              <input
                type="number"
                inputMode="decimal"
                min={0}
                step="0.1"
                placeholder="ex. 42.5"
                value={liters}
                onChange={(e) => setLiters(e.target.value)}
                className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
              />
            </div>
          )}
          <div className={category === 'carburant' ? '' : 'col-span-2'}>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300">
              Prestataire / station
            </label>
            <input
              type="text"
              placeholder="ex. TotalEnergies, Garage…"
              value={vendor}
              onChange={(e) => setVendor(e.target.value)}
              className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
            />
          </div>
        </div>

        {error && <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>}

        <div className="flex gap-3 pt-2">
          <button
            type="button"
            onClick={onClose}
            className="min-h-[46px] flex-1 rounded-xl border border-slate-200 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 cursor-pointer"
          >
            Annuler
          </button>
          <button
            type="submit"
            className="min-h-[46px] flex-1 rounded-xl bg-slate-900 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            Enregistrer
          </button>
        </div>
      </form>
    </ModalShell>
  );
};
