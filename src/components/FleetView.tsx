import React, { useMemo, useState } from 'react';
import {
  AlertTriangle,
  CalendarClock,
  CheckCircle2,
  ChevronRight,
  Clock,
  Gauge,
  Plus,
  Search,
  Wallet,
} from 'lucide-react';
import { Expense, MaintenanceReminder, Vehicle, VehicleType } from '../types/fleet';
import {
  FUEL_TYPE_LABELS,
  VEHICLE_TYPE_LABELS,
  formatCurrency,
  formatKm,
  getVehicleCostPerKm,
  getVehicleName,
  getVehicleOverallStatus,
  inferColorHex,
} from '../utils/fleetLogic';
import { PWAInstallButton } from './PWAInstallButton';
import { VehicleImage } from './VehicleImage';

interface FleetViewProps {
  vehicles: Vehicle[];
  reminders: MaintenanceReminder[];
  expenses: Expense[];
  onAddVehicle: () => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
  onQuickOdometer: (vehicle: Vehicle) => void;
  onQuickExpense: (vehicleId?: string) => void;
  onGoToReminders: () => void;
}

export const FleetView: React.FC<FleetViewProps> = ({
  vehicles,
  reminders,
  expenses,
  onAddVehicle,
  onSelectVehicle,
  onQuickOdometer,
  onQuickExpense,
  onGoToReminders,
}) => {
  const [search, setSearch] = useState('');
  const [filterType, setFilterType] = useState<'all' | VehicleType>('all');

  const summary = useMemo(() => {
    const totalKm = vehicles.reduce((acc, v) => acc + v.mileage, 0);
    let overdueTotal = 0;
    let soonTotal = 0;
    for (const v of vehicles) {
      const s = getVehicleOverallStatus(v, reminders);
      overdueTotal += s.overdueCount;
      soonTotal += s.soonCount;
    }
    const cutoff = new Date();
    cutoff.setDate(cutoff.getDate() - 30);
    const cutoffISO = cutoff.toISOString().slice(0, 10);
    const recentSpend = expenses
      .filter((e) => e.date >= cutoffISO)
      .reduce((acc, e) => acc + e.amount, 0);

    return {
      totalKm,
      overdueTotal,
      soonTotal,
      recentSpend,
    };
  }, [vehicles, reminders, expenses]);

  const availableTypes = useMemo(() => {
    const set = new Set<VehicleType>();
    vehicles.forEach((v) => set.add(v.type));
    return Array.from(set);
  }, [vehicles]);

  const filteredVehicles = useMemo(() => {
    const q = search.trim().toLowerCase();
    return vehicles
      .filter((v) => {
        if (filterType !== 'all' && v.type !== filterType) return false;
        if (!q) return true;
        return (
          v.brand.toLowerCase().includes(q) ||
          v.model.toLowerCase().includes(q) ||
          v.plate.toLowerCase().includes(q) ||
          (v.nickname || '').toLowerCase().includes(q)
        );
      })
      .sort((a, b) => {
        const sa = getVehicleOverallStatus(a, reminders);
        const sb = getVehicleOverallStatus(b, reminders);
        const rank = { overdue: 0, due_soon: 1, ok: 2 };
        if (rank[sa.status] !== rank[sb.status]) return rank[sa.status] - rank[sb.status];
        return b.mileage - a.mileage;
      });
  }, [vehicles, reminders, search, filterType]);

  return (
    <div className="space-y-6 pb-8">
      {/* Page Title Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Mon parc automobile
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Suivez le kilométrage, les contrôles techniques et vos échéances d’entretien.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <PWAInstallButton />
          <button
            type="button"
            onClick={() => onQuickExpense()}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2 text-sm font-medium text-slate-800 transition-colors hover:bg-slate-50 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Wallet className="h-4 w-4 text-slate-500 dark:text-slate-400" />
            Ajouter une dépense
          </button>
          <button
            type="button"
            onClick={onAddVehicle}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Nouveau véhicule
          </button>
        </div>
      </div>

      {/* Summary KPI Strip */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Véhicules suivis</p>
          <p className="mt-2 font-display text-2xl font-semibold text-slate-900 tabular-nums sm:text-3xl dark:text-slate-100">
            {vehicles.length}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {availableTypes.length > 0
              ? availableTypes.map((t) => VEHICLE_TYPE_LABELS[t].split(' /')[0]).join(' · ')
              : 'Aucun enregistré'}
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Kilométrage cumulé</p>
          <p className="mt-2 font-mono text-xl font-semibold text-slate-900 tabular-nums sm:text-2xl dark:text-slate-100">
            {new Intl.NumberFormat('fr-FR').format(summary.totalKm)}
            <span className="ml-1 font-sans text-sm font-normal text-slate-500 dark:text-slate-400">
              km
            </span>
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Compteurs à jour localement
          </p>
        </div>

        <button
          type="button"
          onClick={onGoToReminders}
          className="rounded-2xl border border-slate-200 bg-white p-4 text-left transition-colors hover:border-slate-300 hover:bg-slate-50/70 sm:p-5 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700 cursor-pointer"
        >
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Échéances actives</p>
          <div className="mt-2 flex items-baseline gap-2">
            <span
              className={`font-display text-2xl font-semibold tabular-nums sm:text-3xl ${
                summary.overdueTotal > 0
                  ? 'text-red-600 dark:text-red-400'
                  : summary.soonTotal > 0
                    ? 'text-amber-600 dark:text-amber-400'
                    : 'text-emerald-600 dark:text-emerald-400'
              }`}
            >
              {summary.overdueTotal + summary.soonTotal}
            </span>
            <span className="text-xs text-slate-500 dark:text-slate-400">
              {summary.overdueTotal > 0
                ? `${summary.overdueTotal} en retard`
                : summary.soonTotal > 0
                  ? 'à prévoir bientôt'
                  : 'tout est à jour'}
            </span>
          </div>
          <p className="mt-1 text-xs font-medium text-blue-700 dark:text-blue-400">
            Voir les rappels et CT
          </p>
        </button>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Dépenses (30 j)</p>
          <p className="mt-2 font-mono text-xl font-semibold text-slate-900 tabular-nums sm:text-2xl dark:text-slate-100">
            {formatCurrency(summary.recentSpend, 0)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            Carburant, entretien & frais
          </p>
        </div>
      </div>

      {/* Search & Category Filter Toolbar */}
      {vehicles.length > 0 && (
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="relative flex-1 sm:max-w-sm">
            <Search className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Rechercher par marque, modèle ou plaque..."
              className="h-11 w-full rounded-xl border border-slate-200 bg-white pr-4 pl-10 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/15 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
            />
          </div>

          {availableTypes.length > 1 && (
            <div className="flex items-center gap-1 overflow-x-auto rounded-xl bg-slate-200/70 p-1 dark:bg-slate-800/80">
              <button
                type="button"
                onClick={() => setFilterType('all')}
                className={`min-h-[36px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  filterType === 'all'
                    ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                }`}
              >
                Tous ({vehicles.length})
              </button>
              {availableTypes.map((t) => (
                <button
                  key={t}
                  type="button"
                  onClick={() => setFilterType(t)}
                  className={`min-h-[36px] rounded-lg px-3 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    filterType === t
                      ? 'bg-white text-slate-900 shadow-xs dark:bg-slate-950 dark:text-slate-100'
                      : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                  }`}
                >
                  {VEHICLE_TYPE_LABELS[t].split(' /')[0]}
                </button>
              ))}
            </div>
          )}
        </div>
      )}

      {/* Empty State */}
      {vehicles.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-16 text-center dark:border-slate-700 dark:bg-slate-900">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
            <Gauge className="h-7 w-7" />
          </div>
          <h2 className="mt-4 text-lg font-semibold text-slate-900 dark:text-slate-100">
            Votre parc automobile est vide
          </h2>
          <p className="mt-1.5 max-w-md text-sm text-slate-500 dark:text-slate-400">
            Enregistrez votre premier véhicule pour suivre son kilométrage, ses rappels de révision, son contrôle technique et ses dépenses.
          </p>
          <button
            type="button"
            onClick={onAddVehicle}
            className="mt-6 inline-flex min-h-[48px] items-center gap-2 rounded-xl bg-slate-900 px-6 text-sm font-semibold text-white hover:bg-slate-800 dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Ajouter mon premier véhicule
          </button>
        </div>
      ) : filteredVehicles.length === 0 ? (
        <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center dark:border-slate-800 dark:bg-slate-900">
          <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
            Aucun véhicule ne correspond à votre recherche.
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setFilterType('all');
            }}
            className="mt-3 text-sm font-medium text-blue-600 hover:underline dark:text-blue-400 cursor-pointer"
          >
            Réinitialiser les filtres
          </button>
        </div>
      ) : (
        /* Vehicle Card Grid */
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredVehicles.map((vehicle) => {
            const overview = getVehicleOverallStatus(vehicle, reminders);
            const costPerKm = getVehicleCostPerKm(vehicle, expenses);
            const StatusIcon =
              overview.status === 'overdue'
                ? AlertTriangle
                : overview.status === 'due_soon'
                  ? Clock
                  : CheckCircle2;
            const statusTextClass =
              overview.status === 'overdue'
                ? 'text-red-700 dark:text-red-400'
                : overview.status === 'due_soon'
                  ? 'text-amber-700 dark:text-amber-400'
                  : 'text-emerald-700 dark:text-emerald-400';
            const barClass =
              overview.serviceProgress >= 95
                ? 'bg-red-500'
                : overview.serviceProgress >= 80
                  ? 'bg-amber-500'
                  : 'bg-blue-600 dark:bg-blue-500';

            return (
              <article
                key={vehicle.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-colors hover:border-slate-300 dark:border-slate-800 dark:bg-slate-900 dark:hover:border-slate-700"
              >
                {/* Media */}
                <button
                  type="button"
                  onClick={() => onSelectVehicle(vehicle)}
                  className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 text-left dark:bg-slate-800 cursor-pointer"
                >
                  <VehicleImage
                    src={vehicle.imageUrl}
                    alt={`${getVehicleName(vehicle)}`}
                    type={vehicle.type}
                    tintHex={vehicle.colorHex}
                    applyTint={vehicle.applyColorTint}
                    className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
                  />
                  <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/75 via-slate-950/30 to-transparent" />
                  <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
                    <span className="font-mono text-xs font-semibold tracking-wider text-white/95">
                      {vehicle.plate}
                    </span>
                    <span className="text-xs font-medium text-white/85">
                      {VEHICLE_TYPE_LABELS[vehicle.type].split(' /')[0]} · {FUEL_TYPE_LABELS[vehicle.fuel]}
                    </span>
                  </div>
                </button>

                {/* Content */}
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className="min-w-0 flex-1 text-left cursor-pointer"
                    >
                      <h2 className="truncate font-display text-lg font-semibold text-slate-900 dark:text-slate-100">
                        {getVehicleName(vehicle)}
                      </h2>
                      <p className="mt-0.5 flex items-center gap-1.5 truncate text-xs text-slate-500 dark:text-slate-400">
                        {vehicle.color && (
                          <>
                            <span
                              className="inline-block h-2.5 w-2.5 shrink-0 rounded-full border border-slate-300 dark:border-slate-600"
                              style={{ backgroundColor: vehicle.colorHex || inferColorHex(vehicle.color) }}
                            />
                            <span className="truncate">{vehicle.color}</span>
                            <span aria-hidden="true">·</span>
                          </>
                        )}
                        <span className="shrink-0">{vehicle.year}</span>
                        {costPerKm !== null && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="shrink-0 tabular-nums">{formatCurrency(costPerKm, 2)}/km</span>
                          </>
                        )}
                      </p>
                    </button>
                    <span className={`inline-flex shrink-0 items-center gap-1.5 text-xs font-semibold ${statusTextClass}`}>
                      <StatusIcon className="h-3.5 w-3.5" />
                      {overview.label}
                    </span>
                  </div>

                  {/* Prominent Odometer Indicator */}
                  <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-4 dark:border-slate-800">
                    <div>
                      <p className="text-xs text-slate-500 dark:text-slate-400">Compteur actuel</p>
                      <p className="mt-0.5 font-mono text-xl font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {formatKm(vehicle.mileage)}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => onQuickOdometer(vehicle)}
                      className="inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-800 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.98] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:bg-blue-950/60 dark:hover:text-blue-300 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Gauge className="h-3.5 w-3.5" />
                      Mettre à jour
                    </button>
                  </div>

                  {/* Service Cycle Progress */}
                  <div className="mt-3">
                    <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-100 dark:bg-slate-800">
                      <div
                        className={`h-full rounded-full transition-all duration-300 ${barClass}`}
                        style={{ width: `${overview.serviceProgress}%` }}
                      />
                    </div>
                    <p className="mt-2 flex items-center gap-1.5 truncate text-xs text-slate-600 dark:text-slate-300">
                      <CalendarClock className="h-3.5 w-3.5 shrink-0 text-slate-400" />
                      <span className="truncate">{overview.nextItemText}</span>
                    </p>
                  </div>

                  {/* Card Footer Action */}
                  <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3 dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => onQuickExpense(vehicle.id)}
                      className="min-h-[40px] text-xs font-medium text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100 cursor-pointer"
                    >
                      + Dépense
                    </button>
                    <button
                      type="button"
                      onClick={() => onSelectVehicle(vehicle)}
                      className="inline-flex min-h-[40px] items-center gap-1 text-xs font-semibold text-blue-700 hover:text-blue-800 dark:text-blue-400 dark:hover:text-blue-300 cursor-pointer"
                    >
                      Fiche complète
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Quick Add Vehicle Card inside grid */}
          <button
            type="button"
            onClick={onAddVehicle}
            className="flex min-h-[260px] flex-col items-center justify-center rounded-2xl border border-dashed border-slate-300 bg-white/60 p-6 text-center transition-colors hover:border-blue-400 hover:bg-blue-50/40 dark:border-slate-700 dark:bg-slate-900/40 dark:hover:border-blue-500/60 dark:hover:bg-blue-950/20 cursor-pointer"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-slate-100 text-slate-700 dark:bg-slate-800 dark:text-slate-200">
              <Plus className="h-6 w-6" />
            </span>
            <span className="mt-3 text-sm font-semibold text-slate-900 dark:text-slate-100">
              Ajouter un véhicule
            </span>
            <span className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              Berline, break, moto, utilitaire ou hybride
            </span>
          </button>
        </div>
      )}
    </div>
  );
};
