import React, { useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Edit3,
  Gauge,
  Plus,
  Printer,
  ShieldCheck,
  Trash2,
  Wrench,
  X,
} from 'lucide-react';
import {
  Expense,
  MaintenanceReminder,
  TechnicalInspection,
  Vehicle,
} from '../types/fleet';
import {
  FUEL_TYPE_LABELS,
  VEHICLE_TYPE_LABELS,
  evaluateInspectionDate,
  evaluateReminder,
  formatCurrency,
  formatDateFr,
  formatKm,
  getVehicleCostPerKm,
  getVehicleName,
  inferColorHex,
} from '../utils/fleetLogic';
import { VehicleImage } from './VehicleImage';

interface VehicleDetailDrawerProps {
  vehicle: Vehicle | null;
  reminders: MaintenanceReminder[];
  inspections: TechnicalInspection[];
  expenses: Expense[];
  onClose: () => void;
  onEdit: (vehicle: Vehicle) => void;
  onDelete: (vehicleId: string) => void;
  onQuickOdometer: (vehicle: Vehicle) => void;
  onAddReminder: (vehicleId: string) => void;
  onCompleteReminder: (reminder: MaintenanceReminder) => void;
  onRecordInspection: (vehicleId: string) => void;
  onAddExpense: (vehicleId: string) => void;
  onExportResalePdf: (vehicleId: string) => void;
}

export const VehicleDetailDrawer: React.FC<VehicleDetailDrawerProps> = ({
  vehicle,
  reminders,
  inspections,
  expenses,
  onClose,
  onEdit,
  onDelete,
  onQuickOdometer,
  onAddReminder,
  onCompleteReminder,
  onRecordInspection,
  onAddExpense,
  onExportResalePdf,
}) => {
  const [confirmDelete, setConfirmDelete] = useState(false);

  if (!vehicle) return null;

  const vReminders = reminders
    .filter((r) => r.vehicleId === vehicle.id)
    .map((r) => ({ reminder: r, eval: evaluateReminder(r, vehicle) }))
    .sort((a, b) => a.eval.urgencyScore - b.eval.urgencyScore);

  const vInspections = inspections
    .filter((i) => i.vehicleId === vehicle.id)
    .sort((a, b) => b.date.localeCompare(a.date));

  const vExpenses = expenses.filter((e) => e.vehicleId === vehicle.id);
  const totalSpent = vExpenses.reduce((s, e) => s + e.amount, 0);
  const costPerKm = getVehicleCostPerKm(vehicle, expenses);
  const ctEval = evaluateInspectionDate(vehicle.nextInspectionDate);

  const handleConfirmDelete = () => {
    onDelete(vehicle.id);
    setConfirmDelete(false);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs"
      onClick={() => {
        setConfirmDelete(false);
        onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`Fiche ${getVehicleName(vehicle)}`}
        className="flex h-full w-full max-w-xl flex-col bg-white shadow-2xl dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex shrink-0 items-center justify-between border-b border-slate-100 px-5 py-3.5 dark:border-slate-800">
          <div className="min-w-0">
            <h2 className="truncate font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
              {getVehicleName(vehicle)}
            </h2>
            <p className="font-mono text-xs text-slate-500 dark:text-slate-400">
              {vehicle.plate} · {VEHICLE_TYPE_LABELS[vehicle.type]}
            </p>
          </div>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => onExportResalePdf(vehicle.id)}
              aria-label="Exporter le dossier revente PDF"
              title="Dossier revente PDF"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Printer className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => onEdit(vehicle)}
              aria-label="Modifier le véhicule"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Edit3 className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => {
                setConfirmDelete(false);
                onClose();
              }}
              aria-label="Fermer"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 pb-safe">
          <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl bg-slate-100 dark:bg-slate-800">
            <VehicleImage
              src={vehicle.imageUrl}
              alt={getVehicleName(vehicle)}
              type={vehicle.type}
              tintHex={vehicle.colorHex}
              applyTint={vehicle.applyColorTint}
            />
          </div>

          {/* Odometer & Budget */}
          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Compteur actuel</p>
              <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {formatKm(vehicle.mileage)}
              </p>
              <button
                type="button"
                onClick={() => onQuickOdometer(vehicle)}
                className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400 cursor-pointer"
              >
                <Gauge className="h-3.5 w-3.5" />
                Mettre à jour
              </button>
            </div>
            <div className="rounded-2xl border border-slate-200 p-4 dark:border-slate-800">
              <p className="text-xs text-slate-500 dark:text-slate-400">Dépenses enregistrées</p>
              <p className="mt-1 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                {formatCurrency(totalSpent, 0)}
              </p>
              <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                {costPerKm !== null ? `${formatCurrency(costPerKm, 2)} / km` : `${vExpenses.length} entrée(s)`}
              </p>
            </div>
          </div>

          {/* Technical Inspection */}
          <section className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <ShieldCheck className="h-4 w-4 text-slate-500" />
                Contrôle technique
              </h3>
              <button
                type="button"
                onClick={() => onRecordInspection(vehicle.id)}
                className="text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400 cursor-pointer"
              >
                Enregistrer un CT
              </button>
            </div>

            <div className="flex items-center justify-between gap-3 rounded-xl bg-slate-50 px-4 py-3 dark:bg-slate-800/60">
              <div>
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {vehicle.nextInspectionDate
                    ? formatDateFr(vehicle.nextInspectionDate)
                    : 'Date non renseignée'}
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">{ctEval.detail}</p>
              </div>
              <span
                className={`inline-flex items-center gap-1 text-xs font-semibold ${
                  ctEval.status === 'overdue'
                    ? 'text-red-700 dark:text-red-400'
                    : ctEval.status === 'due_soon'
                      ? 'text-amber-700 dark:text-amber-400'
                      : 'text-emerald-700 dark:text-emerald-400'
                }`}
              >
                {ctEval.status === 'overdue' ? (
                  <AlertTriangle className="h-3.5 w-3.5" />
                ) : ctEval.status === 'due_soon' ? (
                  <Clock className="h-3.5 w-3.5" />
                ) : (
                  <CheckCircle2 className="h-3.5 w-3.5" />
                )}
                {ctEval.label}
              </span>
            </div>

            {vInspections.length > 0 && (
              <div className="space-y-1.5 text-xs text-slate-600 dark:text-slate-400">
                <p>
                  Dernier CT : {formatDateFr(vInspections[0].date)} ·{' '}
                  {vInspections[0].result === 'favorable' ? 'Favorable' : 'Contre-visite'}
                  {vInspections[0].center ? ` · ${vInspections[0].center}` : ''}
                </p>
              </div>
            )}
          </section>

          {/* Maintenance Reminders */}
          <section className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <div className="flex items-center justify-between gap-2">
              <h3 className="flex items-center gap-2 text-sm font-semibold text-slate-900 dark:text-slate-100">
                <Wrench className="h-4 w-4 text-slate-500" />
                Rappels d’entretien ({vReminders.length})
              </h3>
              <button
                type="button"
                onClick={() => onAddReminder(vehicle.id)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-blue-700 hover:underline dark:text-blue-400 cursor-pointer"
              >
                <Plus className="h-3.5 w-3.5" />
                Ajouter
              </button>
            </div>

            {vReminders.length === 0 ? (
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Aucun rappel planifié pour ce véhicule.
              </p>
            ) : (
              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {vReminders.map(({ reminder, eval: ev }) => (
                  <li key={reminder.id} className="flex items-center justify-between gap-3 py-3">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-medium text-slate-900 dark:text-slate-100">
                        {reminder.title}
                      </p>
                      <p
                        className={`mt-0.5 text-xs ${
                          ev.status === 'overdue'
                            ? 'font-medium text-red-600 dark:text-red-400'
                            : ev.status === 'due_soon'
                              ? 'font-medium text-amber-600 dark:text-amber-400'
                              : 'text-slate-500 dark:text-slate-400'
                        }`}
                      >
                        {ev.label} · {ev.detail}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onCompleteReminder(reminder)}
                      className="min-h-[38px] shrink-0 rounded-xl border border-slate-200 px-3 text-xs font-semibold text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
                    >
                      Fait
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </section>

          {/* Specs */}
          <section className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
            <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
              Caractéristiques
            </h3>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-3 text-sm">
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Énergie</dt>
                <dd className="font-medium text-slate-900 dark:text-slate-100">
                  {FUEL_TYPE_LABELS[vehicle.fuel]}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Année</dt>
                <dd className="font-mono font-medium text-slate-900 tabular-nums dark:text-slate-100">
                  {vehicle.year}
                </dd>
              </div>
              <div>
                <dt className="text-xs text-slate-500 dark:text-slate-400">Cycle de révision</dt>
                <dd className="font-medium text-slate-900 tabular-nums dark:text-slate-100">
                  {formatKm(vehicle.serviceIntervalKm)} / {vehicle.serviceIntervalMonths} mois
                </dd>
              </div>
              {vehicle.color && (
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Couleur</dt>
                  <dd className="flex items-center gap-2 font-medium text-slate-900 dark:text-slate-100">
                    <span
                      className="inline-block h-3.5 w-3.5 shrink-0 rounded-full border border-slate-300 dark:border-slate-600"
                      style={{ backgroundColor: vehicle.colorHex || inferColorHex(vehicle.color) }}
                    />
                    {vehicle.color}
                  </dd>
                </div>
              )}
              {vehicle.insuranceCompany && (
                <div>
                  <dt className="text-xs text-slate-500 dark:text-slate-400">Assurance</dt>
                  <dd className="font-medium text-slate-900 dark:text-slate-100">
                    {vehicle.insuranceCompany}
                    {vehicle.insuranceRenewalDate ? ` · ${formatDateFr(vehicle.insuranceRenewalDate)}` : ''}
                  </dd>
                </div>
              )}
              {vehicle.vin && (
                <div className="col-span-2">
                  <dt className="text-xs text-slate-500 dark:text-slate-400">N° de série (VIN)</dt>
                  <dd className="font-mono text-xs font-medium tracking-wider text-slate-900 dark:text-slate-100">
                    {vehicle.vin}
                  </dd>
                </div>
              )}
            </dl>
            {vehicle.notes && (
              <p className="rounded-xl bg-slate-50 p-3 text-xs leading-relaxed text-slate-600 dark:bg-slate-800/60 dark:text-slate-300">
                {vehicle.notes}
              </p>
            )}
          </section>

          {/* Actions */}
          <div className="flex flex-wrap gap-2.5 border-t border-slate-100 pt-5 dark:border-slate-800">
            <button
              type="button"
              onClick={() => onAddExpense(vehicle.id)}
              className="min-h-[44px] flex-1 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
            >
              + Ajouter une dépense
            </button>
            <button
              type="button"
              onClick={() => onExportResalePdf(vehicle.id)}
              className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <Printer className="h-4 w-4 text-slate-500" />
              Dossier PDF
            </button>
            <button
              type="button"
              onClick={() => onEdit(vehicle)}
              className="min-h-[44px] rounded-xl border border-slate-200 px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800 cursor-pointer"
            >
              Modifier
            </button>
          </div>

          {/* Delete */}
          <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
            {!confirmDelete ? (
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                className="inline-flex min-h-[40px] items-center gap-1.5 text-xs font-medium text-red-600 hover:text-red-700 dark:text-red-400 cursor-pointer"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Supprimer ce véhicule du parc
              </button>
            ) : (
              <div className="flex items-center justify-between gap-3 rounded-xl border border-red-200 bg-red-50 p-3 dark:border-red-900/60 dark:bg-red-950/40">
                <p className="text-xs font-medium text-red-800 dark:text-red-200">
                  Supprimer définitivement ce véhicule et son historique ?
                </p>
                <div className="flex shrink-0 gap-2">
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="rounded-lg px-2.5 py-1.5 text-xs font-medium text-slate-700 hover:bg-white/60 dark:text-slate-200 cursor-pointer"
                  >
                    Non
                  </button>
                  <button
                    type="button"
                    onClick={handleConfirmDelete}
                    className="rounded-lg bg-red-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-red-700 cursor-pointer"
                  >
                    Supprimer
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
