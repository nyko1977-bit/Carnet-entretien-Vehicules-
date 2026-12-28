import React, { useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { Download, Plus, Trash2 } from 'lucide-react';
import { Expense, ExpenseCategory, Vehicle } from '../types/fleet';
import {
  EXPENSE_CATEGORY_COLORS,
  EXPENSE_CATEGORY_LABELS,
  formatCurrency,
  formatDateFr,
  formatKm,
  getVehicleName,
} from '../utils/fleetLogic';

interface ExpensesViewProps {
  vehicles: Vehicle[];
  expenses: Expense[];
  onAddExpense: (vehicleId?: string) => void;
  onDeleteExpense: (id: string) => void;
}

export const ExpensesView: React.FC<ExpensesViewProps> = ({
  vehicles,
  expenses,
  onAddExpense,
  onDeleteExpense,
}) => {
  const [vehicleFilter, setVehicleFilter] = useState<string>('all');
  const [categoryFilter, setCategoryFilter] = useState<'all' | ExpenseCategory>('all');

  const vehicleMap = useMemo(() => {
    const m = new Map<string, Vehicle>();
    vehicles.forEach((v) => m.set(v.id, v));
    return m;
  }, [vehicles]);

  const filtered = useMemo(() => {
    return expenses
      .filter((e) => {
        if (vehicleFilter !== 'all' && e.vehicleId !== vehicleFilter) return false;
        if (categoryFilter !== 'all' && e.category !== categoryFilter) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [expenses, vehicleFilter, categoryFilter]);

  const totalSpent = useMemo(
    () => filtered.reduce((acc, e) => acc + e.amount, 0),
    [filtered]
  );

  const monthlyData = useMemo(() => {
    const months: { key: string; label: string; total: number }[] = [];
    const now = new Date();
    for (let i = 5; i >= 0; i--) {
      const dt = new Date(now.getFullYear(), now.getMonth() - i, 1);
      const key = `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}`;
      const label = new Intl.DateTimeFormat('fr-FR', { month: 'short' }).format(dt);
      months.push({ key, label, total: 0 });
    }
    const index = new Map(months.map((m) => [m.key, m]));
    for (const e of filtered) {
      const key = e.date.slice(0, 7);
      const bucket = index.get(key);
      if (bucket) bucket.total = Math.round((bucket.total + e.amount) * 100) / 100;
    }
    return months;
  }, [filtered]);

  const categoryData = useMemo(() => {
    const totals = new Map<ExpenseCategory, number>();
    for (const e of filtered) {
      totals.set(e.category, (totals.get(e.category) || 0) + e.amount);
    }
    return Array.from(totals.entries())
      .map(([cat, amount]) => ({
        category: cat,
        label: EXPENSE_CATEGORY_LABELS[cat],
        amount: Math.round(amount * 100) / 100,
        color: EXPENSE_CATEGORY_COLORS[cat],
      }))
      .sort((a, b) => b.amount - a.amount);
  }, [filtered]);

  const fuelTotal = useMemo(
    () => filtered.filter((e) => e.category === 'carburant').reduce((s, e) => s + e.amount, 0),
    [filtered]
  );

  const maintenanceTotal = useMemo(
    () =>
      filtered
        .filter((e) =>
          ['entretien', 'controle_technique', 'pneus', 'reparation'].includes(e.category)
        )
        .reduce((s, e) => s + e.amount, 0),
    [filtered]
  );

  const avgMonthly = totalSpent / 6;

  const handleExportCsv = () => {
    const header = ['Date', 'Véhicule', 'Plaque', 'Catégorie', 'Libellé', 'Montant (€)', 'Kilométrage', 'Litres', 'Prestataire'];
    const rows = filtered.map((e) => {
      const v = vehicleMap.get(e.vehicleId);
      return [
        e.date,
        v ? getVehicleName(v) : '',
        v?.plate || '',
        EXPENSE_CATEGORY_LABELS[e.category],
        `"${e.label.replace(/"/g, '""')}"`,
        e.amount.toFixed(2).replace('.', ','),
        e.mileage ?? '',
        e.liters ?? '',
        `"${(e.vendor || '').replace(/"/g, '""')}"`,
      ].join(';');
    });
    const csv = [header.join(';'), ...rows].join('\n');
    const blob = new Blob(['\uFEFF' + csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `autocarnet-depenses-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Suivi des dépenses
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Analysez votre budget entretien, carburant, assurance et réparations.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          {filtered.length > 0 && (
            <button
              type="button"
              onClick={handleExportCsv}
              className="inline-flex min-h-[44px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4 text-slate-500" />
              Exporter CSV
            </button>
          )}
          <button
            type="button"
            disabled={vehicles.length === 0}
            onClick={() => onAddExpense(vehicleFilter !== 'all' ? vehicleFilter : undefined)}
            className="inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            Ajouter une dépense
          </button>
        </div>
      </div>

      {/* Filters */}
      {vehicles.length > 0 && (
        <div className="flex flex-wrap gap-3">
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

          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value as 'all' | ExpenseCategory)}
            aria-label="Filtrer par catégorie"
            className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
          >
            <option value="all">Toutes les catégories</option>
            {(Object.keys(EXPENSE_CATEGORY_LABELS) as ExpenseCategory[]).map((cat) => (
              <option key={cat} value={cat}>
                {EXPENSE_CATEGORY_LABELS[cat]}
              </option>
            ))}
          </select>
        </div>
      )}

      {/* KPIs */}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Total affiché</p>
          <p className="mt-2 font-mono text-xl font-semibold text-slate-900 tabular-nums sm:text-2xl dark:text-slate-100">
            {formatCurrency(totalSpent, 2)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {filtered.length} opération(s)
          </p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Moyenne / mois (6m)</p>
          <p className="mt-2 font-mono text-xl font-semibold text-slate-900 tabular-nums sm:text-2xl dark:text-slate-100">
            {formatCurrency(avgMonthly, 0)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Estimation glissante</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Entretien & CT</p>
          <p className="mt-2 font-mono text-xl font-semibold text-slate-900 tabular-nums sm:text-2xl dark:text-slate-100">
            {formatCurrency(maintenanceTotal, 0)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">Pneus et réparations inclus</p>
        </div>
        <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-5 dark:border-slate-800 dark:bg-slate-900">
          <p className="text-xs font-medium text-slate-500 dark:text-slate-400">Carburant / recharge</p>
          <p className="mt-2 font-mono text-xl font-semibold text-slate-900 tabular-nums sm:text-2xl dark:text-slate-100">
            {formatCurrency(fuelTotal, 0)}
          </p>
          <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
            {totalSpent > 0 ? `${Math.round((fuelTotal / totalSpent) * 100)} % du total` : '—'}
          </p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-5">
        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-3 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Dépenses mensuelles (6 derniers mois)
          </h2>
          <div className="mt-4 h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyData} margin={{ top: 6, right: 8, left: -16, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#CBD5E1" strokeOpacity={0.35} />
                <XAxis
                  dataKey="label"
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                />
                <YAxis
                  axisLine={false}
                  tickLine={false}
                  tick={{ fill: '#64748B', fontSize: 12 }}
                  tickFormatter={(v) => `${v}€`}
                />
                <Tooltip
                  formatter={(value) => [formatCurrency(Number(value), 2), 'Total']}
                  contentStyle={{
                    borderRadius: 12,
                    border: '1px solid #E2E8F0',
                    backgroundColor: '#0F172A',
                    color: '#F8FAFC',
                    fontSize: 12,
                  }}
                />
                <Bar dataKey="total" fill="#2563EB" radius={[6, 6, 0, 0]} maxBarSize={44} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-5 lg:col-span-2 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            Répartition par poste
          </h2>
          {categoryData.length === 0 ? (
            <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Aucune dépense enregistrée.
            </p>
          ) : (
            <div className="mt-4 h-60 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  layout="vertical"
                  margin={{ top: 0, right: 16, left: 4, bottom: 0 }}
                >
                  <XAxis type="number" hide />
                  <YAxis
                    type="category"
                    dataKey="label"
                    width={118}
                    axisLine={false}
                    tickLine={false}
                    tick={{ fill: '#64748B', fontSize: 12 }}
                  />
                  <Tooltip
                    formatter={(value) => [formatCurrency(Number(value), 2), 'Montant']}
                    contentStyle={{
                      borderRadius: 12,
                      border: '1px solid #E2E8F0',
                      backgroundColor: '#0F172A',
                      color: '#F8FAFC',
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="amount" radius={[0, 6, 6, 0]} maxBarSize={22}>
                    {categoryData.map((entry) => (
                      <Cell key={entry.category} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          )}
        </div>
      </div>

      {/* Expense Ledger */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4 dark:border-slate-800">
          <h2 className="text-base font-semibold text-slate-900 dark:text-slate-100">
            Journal des dépenses
          </h2>
          <span className="text-xs text-slate-500 tabular-nums dark:text-slate-400">
            {filtered.length} ligne(s)
          </span>
        </div>

        {filtered.length === 0 ? (
          <div className="px-5 py-12 text-center text-sm text-slate-500 dark:text-slate-400">
            Aucune dépense trouvée pour ces critères.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((expense) => {
              const vehicle = vehicleMap.get(expense.vehicleId);
              return (
                <li
                  key={expense.id}
                  className="flex items-center justify-between gap-4 px-5 py-4"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
                      {expense.label}
                    </p>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                      <span>{formatDateFr(expense.date)}</span>
                      <span aria-hidden="true">·</span>
                      <span>{EXPENSE_CATEGORY_LABELS[expense.category]}</span>
                      {vehicle && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span>{getVehicleName(vehicle)}</span>
                        </>
                      )}
                      {expense.mileage !== undefined && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono tabular-nums">{formatKm(expense.mileage)}</span>
                        </>
                      )}
                      {expense.liters !== undefined && (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{expense.liters} L</span>
                        </>
                      )}
                    </p>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                      {formatCurrency(expense.amount, 2)}
                    </span>
                    <button
                      type="button"
                      onClick={() => onDeleteExpense(expense.id)}
                      aria-label={`Supprimer ${expense.label}`}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400 cursor-pointer"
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
    </div>
  );
};
