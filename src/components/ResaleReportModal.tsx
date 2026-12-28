import React, { useEffect, useMemo, useState } from 'react';
import { Printer, X } from 'lucide-react';
import {
  Expense,
  HistoryEntry,
  TechnicalInspection,
  Vehicle,
} from '../types/fleet';
import {
  EXPENSE_CATEGORY_LABELS,
  FUEL_TYPE_LABELS,
  VEHICLE_TYPE_LABELS,
  evaluateInspectionDate,
  formatCurrency,
  formatDateFr,
  formatKm,
  getVehicleCostPerKm,
  getVehicleName,
  todayISO,
} from '../utils/fleetLogic';
import { VehicleImage } from './VehicleImage';

interface ResaleReportModalProps {
  open: boolean;
  vehicle: Vehicle | null;
  vehicles: Vehicle[];
  inspections: TechnicalInspection[];
  expenses: Expense[];
  history: HistoryEntry[];
  onSelectVehicleId?: (vehicleId: string) => void;
  onClose: () => void;
}

export const ResaleReportModal: React.FC<ResaleReportModalProps> = ({
  open,
  vehicle,
  vehicles,
  inspections,
  expenses,
  history,
  onSelectVehicleId,
  onClose,
}) => {
  const [includeFuel, setIncludeFuel] = useState(false);
  const [includeCosts, setIncludeCosts] = useState(true);
  const [includeSignatures, setIncludeSignatures] = useState(true);

  useEffect(() => {
    if (!open) return;
    document.body.classList.add('printing-resale-report');
    return () => {
      document.body.classList.remove('printing-resale-report');
    };
  }, [open]);

  const vInspections = useMemo(() => {
    if (!vehicle) return [];
    return inspections
      .filter((i) => i.vehicleId === vehicle.id)
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [vehicle, inspections]);

  const vExpenses = useMemo(() => {
    if (!vehicle) return [];
    return expenses
      .filter((e) => e.vehicleId === vehicle.id && (includeFuel || e.category !== 'carburant'))
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [vehicle, expenses, includeFuel]);

  const vHistory = useMemo(() => {
    if (!vehicle) return [];
    return history
      .filter((h) => {
        if (h.vehicleId !== vehicle.id) return false;
        if (!includeFuel && h.type === 'depense' && /plein|carburant|sp95|sp98|gazole/i.test(h.title)) {
          return false;
        }
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [vehicle, history, includeFuel]);

  const expenseBreakdown = useMemo(() => {
    const map = new Map<string, number>();
    for (const e of vExpenses) {
      map.set(e.category, (map.get(e.category) || 0) + e.amount);
    }
    return Array.from(map.entries())
      .map(([cat, total]) => ({
        category: cat,
        label: EXPENSE_CATEGORY_LABELS[cat as keyof typeof EXPENSE_CATEGORY_LABELS] || cat,
        total,
      }))
      .sort((a, b) => b.total - a.total);
  }, [vExpenses]);

  const totalSpent = useMemo(
    () => vExpenses.reduce((sum, e) => sum + e.amount, 0),
    [vExpenses]
  );

  if (!open) return null;

  if (!vehicle) {
    return (
      <div
        className="resale-print-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-xs"
        onClick={onClose}
      >
        <div
          className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 text-center shadow-2xl dark:border-slate-800 dark:bg-slate-900"
          onClick={(e) => e.stopPropagation()}
        >
          <p className="text-sm font-medium text-slate-800 dark:text-slate-100">
            Aucun véhicule sélectionné pour le dossier PDF.
          </p>
          <button
            type="button"
            onClick={onClose}
            className="mt-4 min-h-[44px] rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white dark:bg-blue-600 cursor-pointer"
          >
            Fermer
          </button>
        </div>
      </div>
    );
  }

  const ctEval = evaluateInspectionDate(vehicle.nextInspectionDate);
  const costPerKm = getVehicleCostPerKm(vehicle, expenses);
  const generatedDate = formatDateFr(todayISO());

  return (
    <div
      className="resale-print-overlay fixed inset-0 z-50 flex flex-col bg-slate-950/75 backdrop-blur-xs overflow-y-auto"
      onClick={onClose}
    >
      {/* Top Toolbar (Hidden when printing) */}
      <div
        className="no-print sticky top-0 z-10 border-b border-slate-700/60 bg-slate-900/95 px-4 py-3 text-white backdrop-blur-md"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto flex max-w-4xl flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-base font-semibold">
                Dossier revente PDF · {getVehicleName(vehicle)}
              </h2>
              <p className="text-xs text-slate-400">
                Aperçu A4 prêt à imprimer ou enregistrer au format PDF
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer l’aperçu"
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800 sm:hidden cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {onSelectVehicleId && vehicles.length > 1 && (
              <select
                value={vehicle.id}
                onChange={(e) => onSelectVehicleId(e.target.value)}
                aria-label="Choisir le véhicule"
                className="h-10 rounded-xl border border-slate-700 bg-slate-800 px-3 text-xs text-slate-100 focus:border-blue-500 focus:outline-none"
              >
                {vehicles.map((v) => (
                  <option key={v.id} value={v.id}>
                    {getVehicleName(v)} ({v.plate})
                  </option>
                ))}
              </select>
            )}
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-blue-600 px-4 text-xs font-semibold text-white transition-colors hover:bg-blue-500 active:scale-[0.98] whitespace-nowrap cursor-pointer"
            >
              <Printer className="h-4 w-4" />
              Imprimer / Enregistrer PDF
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer"
              className="hidden h-10 w-10 items-center justify-center rounded-xl text-slate-300 hover:bg-slate-800 sm:flex cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Report Content Options */}
        <div className="mx-auto mt-3 flex max-w-4xl flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-800 pt-2.5 text-xs text-slate-300">
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeCosts}
              onChange={(e) => setIncludeCosts(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-blue-500"
            />
            Inclure les montants et totaux
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeFuel}
              onChange={(e) => setIncludeFuel(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-blue-500"
            />
            Inclure les pleins de carburant
          </label>
          <label className="inline-flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={includeSignatures}
              onChange={(e) => setIncludeSignatures(e.target.checked)}
              className="h-4 w-4 rounded border-slate-600 bg-slate-800 text-blue-500"
            />
            Inclure bloc signatures vendeur / acheteur
          </label>
        </div>
      </div>

      {/* Printable A4 Sheet (Always Crisp Light Paper Mode) */}
      <div
        className="mx-auto w-full max-w-4xl px-3 py-6 sm:px-6 sm:py-8"
        onClick={(e) => e.stopPropagation()}
      >
        <article className="resale-print-sheet rounded-2xl bg-white p-6 text-slate-900 shadow-2xl sm:p-10">
          {/* Document Header */}
          <header className="flex flex-col gap-4 border-b border-slate-300 pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="font-display text-xl font-bold tracking-tight text-slate-900">
                Autocarnet
              </p>
              <h1 className="mt-1 font-display text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                Dossier d’entretien & de suivi
              </h1>
              <p className="mt-1 text-xs text-slate-500">
                Document récapitulatif destiné à la revente du véhicule · Édité le {generatedDate}
              </p>
            </div>
            <div className="text-left sm:text-right">
              <p className="font-mono text-lg font-bold tracking-wider text-slate-900">
                {vehicle.plate}
              </p>
              <p className="text-xs text-slate-600">
                {VEHICLE_TYPE_LABELS[vehicle.type]} · {FUEL_TYPE_LABELS[vehicle.fuel]} · {vehicle.year}
              </p>
            </div>
          </header>

          {/* Vehicle Identity Card */}
          <section className="print-avoid-break mt-6 grid grid-cols-1 gap-6 sm:grid-cols-5">
            <div className="aspect-[16/9] overflow-hidden rounded-xl border border-slate-200 bg-slate-100 sm:col-span-2 sm:aspect-auto">
              <VehicleImage
                src={vehicle.imageUrl}
                alt={getVehicleName(vehicle)}
                type={vehicle.type}
                tintHex={vehicle.colorHex}
                applyTint={vehicle.applyColorTint}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="sm:col-span-3">
              <h2 className="font-display text-xl font-semibold text-slate-900">
                {getVehicleName(vehicle)}
              </h2>
              {vehicle.nickname && (
                <p className="text-xs text-slate-500">{vehicle.nickname}</p>
              )}

              <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 text-xs">
                <div>
                  <dt className="text-slate-500">Kilométrage relevé</dt>
                  <dd className="mt-0.5 font-mono text-sm font-semibold text-slate-900 tabular-nums">
                    {formatKm(vehicle.mileage)}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Prochain contrôle technique</dt>
                  <dd className="mt-0.5 text-sm font-semibold text-slate-900">
                    {vehicle.nextInspectionDate ? formatDateFr(vehicle.nextInspectionDate) : 'Non renseigné'}
                  </dd>
                  <p className="text-[11px] text-slate-500">{ctEval.label} · {ctEval.detail}</p>
                </div>
                <div>
                  <dt className="text-slate-500">Couleur</dt>
                  <dd className="mt-0.5 font-medium text-slate-800">
                    {vehicle.color || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Cycle de révision</dt>
                  <dd className="mt-0.5 font-medium text-slate-800 tabular-nums">
                    {formatKm(vehicle.serviceIntervalKm)} / {vehicle.serviceIntervalMonths} mois
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Numéro de série (VIN)</dt>
                  <dd className="mt-0.5 font-mono font-medium tracking-wide text-slate-800">
                    {vehicle.vin || '—'}
                  </dd>
                </div>
                <div>
                  <dt className="text-slate-500">Assurance</dt>
                  <dd className="mt-0.5 font-medium text-slate-800">
                    {vehicle.insuranceCompany || '—'}
                    {vehicle.insuranceRenewalDate ? ` · ${formatDateFr(vehicle.insuranceRenewalDate)}` : ''}
                  </dd>
                </div>
              </dl>
            </div>
          </section>

          {/* Summary Strip */}
          <section className="print-avoid-break mt-6 grid grid-cols-2 gap-3 border-y border-slate-200 py-4 sm:grid-cols-4">
            <div>
              <p className="text-[11px] text-slate-500">Interventions consignées</p>
              <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                {vHistory.length}
              </p>
            </div>
            <div>
              <p className="text-[11px] text-slate-500">Contrôles techniques</p>
              <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                {vInspections.length}
              </p>
            </div>
            {includeCosts ? (
              <>
                <div>
                  <p className="text-[11px] text-slate-500">
                    Total suivi {includeFuel ? '(tout compris)' : '(hors carburant)'}
                  </p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                    {formatCurrency(totalSpent, 2)}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] text-slate-500">Coût moyen estimé</p>
                  <p className="mt-0.5 font-mono text-base font-semibold text-slate-900 tabular-nums">
                    {costPerKm !== null ? `${formatCurrency(costPerKm, 2)} / km` : '—'}
                  </p>
                </div>
              </>
            ) : (
              <div className="col-span-2">
                <p className="text-[11px] text-slate-500">Montants financiers</p>
                <p className="mt-0.5 text-sm font-medium text-slate-700">
                  Masqués dans cette édition
                </p>
              </div>
            )}
          </section>

          {/* Technical Inspections Table */}
          <section className="print-avoid-break mt-6">
            <h3 className="font-display text-sm font-semibold text-slate-900">
              Historique des contrôles techniques
            </h3>
            {vInspections.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Aucun contrôle technique archivé pour ce véhicule.
              </p>
            ) : (
              <table className="mt-2 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-600">
                    <th className="py-2 pr-3 font-medium">Date</th>
                    <th className="py-2 pr-3 font-medium">Kilométrage</th>
                    <th className="py-2 pr-3 font-medium">Résultat</th>
                    <th className="py-2 pr-3 font-medium">Centre & observations</th>
                    <th className="py-2 pr-3 font-medium">Prochain CT</th>
                    {includeCosts && <th className="py-2 text-right font-medium">Tarif</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {vInspections.map((ct) => (
                    <tr key={ct.id} className="print-avoid-break">
                      <td className="py-2.5 pr-3 whitespace-nowrap text-slate-800">
                        {formatDateFr(ct.date)}
                      </td>
                      <td className="py-2.5 pr-3 font-mono whitespace-nowrap tabular-nums text-slate-800">
                        {formatKm(ct.mileage)}
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap font-semibold text-slate-900">
                        {ct.result === 'favorable' ? 'Favorable' : 'Contre-visite'}
                      </td>
                      <td className="py-2.5 pr-3 text-slate-700">
                        {ct.center || '—'}
                        {ct.notes ? ` · ${ct.notes}` : ''}
                      </td>
                      <td className="py-2.5 pr-3 whitespace-nowrap text-slate-800">
                        {formatDateFr(ct.nextDueDate)}
                      </td>
                      {includeCosts && (
                        <td className="py-2.5 text-right font-mono whitespace-nowrap tabular-nums text-slate-900">
                          {ct.cost !== undefined ? formatCurrency(ct.cost, 2) : '—'}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          {/* Chronological Maintenance & Service Booklet */}
          <section className="mt-6">
            <h3 className="font-display text-sm font-semibold text-slate-900">
              Journal des entretiens et interventions
            </h3>
            {vHistory.length === 0 ? (
              <p className="mt-2 text-xs text-slate-500">
                Aucune opération enregistrée dans le carnet pour ce véhicule.
              </p>
            ) : (
              <table className="mt-2 w-full border-collapse text-left text-xs">
                <thead>
                  <tr className="border-b border-slate-300 text-slate-600">
                    <th className="py-2 pr-3 font-medium">Date</th>
                    <th className="py-2 pr-3 font-medium">Kilométrage</th>
                    <th className="py-2 pr-3 font-medium">Opération & détails</th>
                    <th className="py-2 pr-3 font-medium">Prestataire</th>
                    {includeCosts && <th className="py-2 text-right font-medium">Montant</th>}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-200">
                  {vHistory.map((item) => (
                    <tr key={item.id} className="print-avoid-break">
                      <td className="py-2.5 pr-3 align-top whitespace-nowrap text-slate-800">
                        {formatDateFr(item.date)}
                      </td>
                      <td className="py-2.5 pr-3 align-top font-mono whitespace-nowrap tabular-nums text-slate-800">
                        {item.mileage !== undefined ? formatKm(item.mileage) : '—'}
                      </td>
                      <td className="py-2.5 pr-3 align-top text-slate-800">
                        <p className="font-semibold text-slate-900">{item.title}</p>
                        {item.details && (
                          <p className="mt-0.5 text-[11px] text-slate-600">{item.details}</p>
                        )}
                      </td>
                      <td className="py-2.5 pr-3 align-top text-slate-700">
                        {item.vendor || '—'}
                      </td>
                      {includeCosts && (
                        <td className="py-2.5 align-top text-right font-mono whitespace-nowrap tabular-nums text-slate-900">
                          {item.cost !== undefined && item.cost > 0
                            ? formatCurrency(item.cost, 2)
                            : '—'}
                        </td>
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </section>

          {/* Expense Breakdown */}
          {includeCosts && expenseBreakdown.length > 0 && (
            <section className="print-avoid-break mt-6 rounded-xl border border-slate-200 bg-slate-50 p-4">
              <h3 className="font-display text-xs font-semibold text-slate-900">
                Synthèse des dépenses par catégorie
              </h3>
              <div className="mt-2.5 grid grid-cols-2 gap-x-6 gap-y-1.5 text-xs sm:grid-cols-3">
                {expenseBreakdown.map((row) => (
                  <div key={row.category} className="flex items-center justify-between gap-2">
                    <span className="text-slate-600">{row.label}</span>
                    <span className="font-mono font-semibold text-slate-900 tabular-nums">
                      {formatCurrency(row.total, 2)}
                    </span>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Vehicle Notes */}
          {vehicle.notes && (
            <section className="print-avoid-break mt-6 border-t border-slate-200 pt-4">
              <h3 className="font-display text-xs font-semibold text-slate-900">
                Remarques du propriétaire
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-slate-700">{vehicle.notes}</p>
            </section>
          )}

          {/* Signature Block */}
          {includeSignatures && (
            <section className="print-avoid-break mt-8 grid grid-cols-2 gap-8 border-t border-slate-300 pt-5 text-xs text-slate-700">
              <div>
                <p className="font-semibold text-slate-900">Signature du vendeur</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Certifié exact au {generatedDate} · {formatKm(vehicle.mileage)}
                </p>
                <div className="mt-8 border-b border-dashed border-slate-400" />
              </div>
              <div>
                <p className="font-semibold text-slate-900">Signature de l’acheteur</p>
                <p className="mt-1 text-[11px] text-slate-500">
                  Reçu le ____ / ____ / ________
                </p>
                <div className="mt-8 border-b border-dashed border-slate-400" />
              </div>
            </section>
          )}
        </article>
      </div>
    </div>
  );
};
