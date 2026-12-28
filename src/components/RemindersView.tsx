import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Clock,
  Plus,
  ShieldCheck,
  Trash2,
  Wrench,
} from 'lucide-react';
import {
  MaintenanceReminder,
  TechnicalInspection,
  Vehicle,
} from '../types/fleet';
import {
  REMINDER_CATEGORY_LABELS,
  evaluateInspectionDate,
  evaluateReminder,
  formatDateFr,
  formatKm,
  getLatestInspection,
  getVehicleName,
} from '../utils/fleetLogic';

interface RemindersViewProps {
  vehicles: Vehicle[];
  reminders: MaintenanceReminder[];
  inspections: TechnicalInspection[];
  onAddReminder: (vehicleId?: string) => void;
  onCompleteReminder: (reminder: MaintenanceReminder) => void;
  onDeleteReminder: (id: string) => void;
  onRecordInspection: (vehicleId?: string) => void;
}

type ReminderFilter = 'all' | 'ct' | 'entretien';

export const RemindersView: React.FC<RemindersViewProps> = ({
  vehicles,
  reminders,
  inspections,
  onAddReminder,
  onCompleteReminder,
  onDeleteReminder,
  onRecordInspection,
}) => {
  const [filter, setFilter] = useState<ReminderFilter>('all');
  const [vehicleFilter, setVehicleFilter] = useState<string>('all');

  const vehicleMap = useMemo(() => {
    const map = new Map<string, Vehicle>();
    vehicles.forEach((v) => map.set(v.id, v));
    return map;
  }, [vehicles]);

  const ctRows = useMemo(() => {
    return vehicles
      .filter((v) => vehicleFilter === 'all' || v.id === vehicleFilter)
      .map((v) => ({
        vehicle: v,
        eval: evaluateInspectionDate(v.nextInspectionDate),
        latest: getLatestInspection(v.id, inspections),
      }))
      .sort((a, b) => a.eval.urgencyScore - b.eval.urgencyScore);
  }, [vehicles, inspections, vehicleFilter]);

  const reminderRows = useMemo(() => {
    return reminders
      .filter((r) => vehicleFilter === 'all' || r.vehicleId === vehicleFilter)
      .map((r) => {
        const vehicle = vehicleMap.get(r.vehicleId);
        if (!vehicle) return null;
        return {
          reminder: r,
          vehicle,
          eval: evaluateReminder(r, vehicle),
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null)
      .sort((a, b) => a.eval.urgencyScore - b.eval.urgencyScore);
  }, [reminders, vehicleMap, vehicleFilter]);

  const overdueCount =
    ctRows.filter((c) => c.eval.status === 'overdue').length +
    reminderRows.filter((r) => r.eval.status === 'overdue').length;

  const soonCount =
    ctRows.filter((c) => c.eval.status === 'due_soon').length +
    reminderRows.filter((r) => r.eval.status === 'due_soon').length;

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Rappels et contrôles techniques
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            {overdueCount > 0
              ? `${overdueCount} échéance(s) en retard · ${soonCount} à venir prochainement`
              : soonCount > 0
                ? `${soonCount} échéance(s) proche(s) · aucun retard`
                : 'Tous vos véhicules sont à jour sur leurs échéances.'}
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            disabled={vehicles.length === 0}
            onClick={() => onRecordInspection(vehicleFilter !== 'all' ? vehicleFilter : undefined)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 disabled:opacity-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <ShieldCheck className="h-4 w-4 text-slate-500" />
            Enregistrer un CT
          </button>
          <button
            type="button"
            disabled={vehicles.length === 0}
            onClick={() => onAddReminder(vehicleFilter !== 'all' ? vehicleFilter : undefined)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Nouveau rappel
          </button>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-center gap-1 rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800/80">
          {(
            [
              { id: 'all', label: 'Toutes les échéances' },
              { id: 'ct', label: 'Contrôles techniques' },
              { id: 'entretien', label: 'Entretiens' },
            ] as { id: ReminderFilter; label: string }[]
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => setFilter(t.id)}
              className={`min-h-[38px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === t.id
                  ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                  : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {vehicles.length > 1 && (
          <select
            value={vehicleFilter}
            onChange={(e) => setVehicleFilter(e.target.value)}
            aria-label="Filtrer par véhicule"
            className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Tous les véhicules</option>
            {vehicles.map((v) => (
              <option key={v.id} value={v.id}>
                {getVehicleName(v)} ({v.plate})
              </option>
            ))}
          </select>
        )}
      </div>

      {vehicles.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center text-sm text-slate-500 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-400">
          Ajoutez d’abord un véhicule dans l’onglet Parc pour planifier vos rappels et contrôles techniques.
        </div>
      ) : (
        <div className="space-y-6">
          {/* Technical Inspections Section */}
          {(filter === 'all' || filter === 'ct') && (
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
                <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                  <ShieldCheck className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  Contrôles techniques
                </h2>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {ctRows.length} véhicule(s)
                </span>
              </div>

              <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                {ctRows.map(({ vehicle, eval: ev, latest }) => {
                  const StatusIcon =
                    ev.status === 'overdue'
                      ? AlertTriangle
                      : ev.status === 'due_soon'
                        ? Clock
                        : CheckCircle2;
                  const statusClass =
                    ev.status === 'overdue'
                      ? 'text-red-700 dark:text-red-400'
                      : ev.status === 'due_soon'
                        ? 'text-amber-700 dark:text-amber-400'
                        : 'text-emerald-700 dark:text-emerald-400';

                  return (
                    <li
                      key={vehicle.id}
                      className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                    >
                      <div className="min-w-0">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                            {getVehicleName(vehicle)}
                          </span>
                          <span className="font-mono text-xs text-slate-500 dark:text-slate-400">
                            {vehicle.plate}
                          </span>
                        </div>
                        <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 dark:text-slate-300">
                          <span className={`inline-flex items-center gap-1 font-semibold ${statusClass}`}>
                            <StatusIcon className="h-3.5 w-3.5" />
                            {ev.label}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{ev.detail}</span>
                          {latest && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-slate-500 dark:text-slate-400">
                                Dernier : {formatDateFr(latest.date)} ({latest.result === 'favorable' ? 'favorable' : 'contre-visite'})
                              </span>
                            </>
                          )}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRecordInspection(vehicle.id)}
                        className="min-h-[42px] shrink-0 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-800 hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 whitespace-nowrap cursor-pointer"
                      >
                        Valider un CT
                      </button>
                    </li>
                  );
                })}
              </ul>
            </section>
          )}

          {/* Maintenance Reminders Section */}
          {(filter === 'all' || filter === 'entretien') && (
            <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
              <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
                <h2 className="flex items-center gap-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                  <Wrench className="h-4 w-4 text-blue-600 dark:text-blue-400" />
                  Rappels d’entretien
                </h2>
                <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
                  {reminderRows.length} rappel(s)
                </span>
              </div>

              {reminderRows.length === 0 ? (
                <div className="px-5 py-10 text-center text-sm text-slate-500 dark:text-slate-400">
                  Aucun rappel d’entretien pour ce filtre.
                </div>
              ) : (
                <ul className="divide-y divide-slate-100 dark:divide-slate-800">
                  {reminderRows.map(({ reminder, vehicle, eval: ev }) => {
                    const StatusIcon =
                      ev.status === 'overdue'
                        ? AlertTriangle
                        : ev.status === 'due_soon'
                          ? Clock
                          : CheckCircle2;
                    const statusClass =
                      ev.status === 'overdue'
                        ? 'text-red-700 dark:text-red-400'
                        : ev.status === 'due_soon'
                          ? 'text-amber-700 dark:text-amber-400'
                          : 'text-emerald-700 dark:text-emerald-400';

                    return (
                      <li
                        key={reminder.id}
                        className="flex flex-col gap-3 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                              {reminder.title}
                            </span>
                            <span className="text-xs text-slate-500 dark:text-slate-400">
                              · {REMINDER_CATEGORY_LABELS[reminder.category]}
                            </span>
                          </div>
                          <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
                            {getVehicleName(vehicle)} ({vehicle.plate}) · Compteur {formatKm(vehicle.mileage)}
                          </p>
                          <p className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-slate-600 dark:text-slate-300">
                            <span className={`inline-flex items-center gap-1 font-semibold ${statusClass}`}>
                              <StatusIcon className="h-3.5 w-3.5" />
                              {ev.label}
                            </span>
                            <span aria-hidden="true">·</span>
                            <span className="tabular-nums">{ev.detail}</span>
                            {reminder.dueMileage !== undefined && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="font-mono tabular-nums text-slate-500 dark:text-slate-400">
                                  seuil {formatKm(reminder.dueMileage)}
                                </span>
                              </>
                            )}
                            {reminder.dueDate && (
                              <>
                                <span aria-hidden="true">·</span>
                                <span className="text-slate-500 dark:text-slate-400">
                                  date {formatDateFr(reminder.dueDate)}
                                </span>
                              </>
                            )}
                          </p>
                        </div>

                        <div className="flex shrink-0 items-center gap-2">
                          <button
                            type="button"
                            onClick={() => onCompleteReminder(reminder)}
                            className="min-h-[42px] rounded-xl bg-slate-900 px-3.5 text-xs font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap cursor-pointer"
                          >
                            Marquer fait
                          </button>
                          <button
                            type="button"
                            onClick={() => onDeleteReminder(reminder.id)}
                            aria-label={`Supprimer ${reminder.title}`}
                            className="flex h-[42px] w-[42px] items-center justify-center rounded-xl border border-slate-200 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:hover:border-red-900 dark:hover:bg-red-950/50 dark:hover:text-red-400 cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </section>
          )}
        </div>
      )}
    </div>
  );
};
