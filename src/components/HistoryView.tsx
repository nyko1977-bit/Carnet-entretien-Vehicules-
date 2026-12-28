import React, { useMemo, useRef, useState } from 'react';
import {
  Download,
  Gauge,
  Printer,
  RotateCcw,
  ShieldCheck,
  Trash2,
  Upload,
  Wallet,
  Wrench,
} from 'lucide-react';
import { FleetData, HistoryEntry, Vehicle } from '../types/fleet';
import { formatCurrency, formatDateFr, formatKm, getVehicleName } from '../utils/fleetLogic';
import { shareOrDownloadFile } from '../utils/nativeAndroid';

interface HistoryViewProps {
  data: FleetData;
  onDeleteEntry: (id: string) => void;
  onImportJson: (text: string) => boolean;
  onResetDemo: () => void;
  onClearAll: () => void;
  onExportResalePdf: (vehicleId: string) => void;
  onNotify: (text: string, tone?: 'success' | 'info') => void;
}

const ENTRY_ICONS: Record<HistoryEntry['type'], React.ComponentType<{ className?: string }>> = {
  entretien: Wrench,
  controle_technique: ShieldCheck,
  depense: Wallet,
  kilometrage: Gauge,
};

const ENTRY_LABELS: Record<HistoryEntry['type'], string> = {
  entretien: 'Entretien',
  controle_technique: 'Contrôle technique',
  depense: 'Dépense',
  kilometrage: 'Kilométrage',
};

export const HistoryView: React.FC<HistoryViewProps> = ({
  data,
  onDeleteEntry,
  onImportJson,
  onResetDemo,
  onClearAll,
  onExportResalePdf,
  onNotify,
}) => {
  const [vehicleFilter, setVehicleFilter] = useState<string>('all');
  const [typeFilter, setTypeFilter] = useState<'all' | HistoryEntry['type']>('all');
  const [confirmClear, setConfirmClear] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const vehicleMap = useMemo(() => {
    const map = new Map<string, Vehicle>();
    data.vehicles.forEach((v) => map.set(v.id, v));
    return map;
  }, [data.vehicles]);

  const filtered = useMemo(() => {
    return data.history
      .filter((h) => {
        if (vehicleFilter !== 'all' && h.vehicleId !== vehicleFilter) return false;
        if (typeFilter !== 'all' && h.type !== typeFilter) return false;
        return true;
      })
      .sort((a, b) => b.date.localeCompare(a.date));
  }, [data.history, vehicleFilter, typeFilter]);

  const handleExportJson = async () => {
    const filename = `autocarnet-sauvegarde-${new Date().toISOString().slice(0, 10)}.json`;
    const result = await shareOrDownloadFile(
      filename,
      JSON.stringify(data, null, 2),
      'application/json'
    );
    if (result === 'shared') onNotify('Sauvegarde JSON partagée');
    else if (result === 'downloaded') onNotify('Sauvegarde JSON exportée');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const ok = onImportJson(String(reader.result || ''));
      if (ok) onNotify('Sauvegarde importée avec succès');
      else onNotify('Fichier de sauvegarde invalide', 'info');
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  return (
    <div className="space-y-6 pb-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h1 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl dark:text-slate-100">
            Historique et carnet
          </h1>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Chronologie complète de vos entretiens, contrôles techniques et relevés kilométriques.
          </p>
        </div>

        <button
          type="button"
          disabled={data.vehicles.length === 0}
          onClick={() => {
            const targetId = vehicleFilter !== 'all' ? vehicleFilter : data.vehicles[0]?.id;
            if (targetId) onExportResalePdf(targetId);
          }}
          className="no-print inline-flex min-h-[44px] items-center gap-2 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-50 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
        >
          <Printer className="h-4 w-4" />
          Dossier revente PDF
        </button>
      </div>

      {/* Filters */}
      <div className="no-print flex flex-wrap gap-3">
        <select
          value={vehicleFilter}
          onChange={(e) => setVehicleFilter(e.target.value)}
          aria-label="Filtrer par véhicule"
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="all">Tous les véhicules</option>
          {data.vehicles.map((v) => (
            <option key={v.id} value={v.id}>
              {getVehicleName(v)} ({v.plate})
            </option>
          ))}
        </select>

        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value as 'all' | HistoryEntry['type'])}
          aria-label="Filtrer par type"
          className="h-11 rounded-xl border border-slate-200 bg-white px-3 text-sm text-slate-800 focus:border-blue-600 focus:outline-none dark:border-slate-800 dark:bg-slate-900 dark:text-slate-100"
        >
          <option value="all">Tous les événements</option>
          {(Object.keys(ENTRY_LABELS) as HistoryEntry['type'][]).map((t) => (
            <option key={t} value={t}>
              {ENTRY_LABELS[t]}
            </option>
          ))}
        </select>
      </div>

      {/* Chronological Ledger */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-slate-900">
        {filtered.length === 0 ? (
          <div className="px-5 py-14 text-center text-sm text-slate-500 dark:text-slate-400">
            Aucun événement enregistré dans le carnet pour ce filtre.
          </div>
        ) : (
          <ul className="divide-y divide-slate-100 dark:divide-slate-800">
            {filtered.map((entry) => {
              const Icon = ENTRY_ICONS[entry.type];
              const vehicle = vehicleMap.get(entry.vehicleId);
              return (
                <li key={entry.id} className="flex items-start justify-between gap-4 px-5 py-4">
                  <div className="flex min-w-0 items-start gap-3.5">
                    <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-slate-100 text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                      <Icon className="h-4 w-4" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                        {entry.title}
                      </p>
                      <p className="mt-0.5 flex flex-wrap items-center gap-x-2 text-xs text-slate-500 dark:text-slate-400">
                        <span>{formatDateFr(entry.date)}</span>
                        <span aria-hidden="true">·</span>
                        <span>{ENTRY_LABELS[entry.type]}</span>
                        {vehicle && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>{getVehicleName(vehicle)}</span>
                          </>
                        )}
                        {entry.mileage !== undefined && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-mono tabular-nums">{formatKm(entry.mileage)}</span>
                          </>
                        )}
                      </p>
                      {entry.details && (
                        <p className="mt-1 text-xs text-slate-600 dark:text-slate-300">
                          {entry.details}
                        </p>
                      )}
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-3">
                    {entry.cost !== undefined && entry.cost > 0 && (
                      <span className="font-mono text-sm font-semibold text-slate-900 tabular-nums dark:text-slate-100">
                        {formatCurrency(entry.cost, 2)}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => onDeleteEntry(entry.id)}
                      aria-label={`Supprimer ${entry.title}`}
                      className="no-print flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/50 dark:hover:text-red-400 cursor-pointer"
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

      {/* Data Backup & Reset */}
      <section className="no-print rounded-2xl border border-slate-200 bg-white p-5 dark:border-slate-800 dark:bg-slate-900">
        <h2 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          Sauvegarde des données locales
        </h2>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
          Vos données sont enregistrées sur cet appareil. Exportez un fichier JSON pour les sauvegarder ou les transférer vers un autre téléphone.
        </p>

        <div className="mt-4 flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={handleExportJson}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Download className="h-4 w-4" />
            Exporter la sauvegarde
          </button>

          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3.5 text-xs font-semibold text-slate-800 hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700 cursor-pointer"
          >
            <Upload className="h-4 w-4" />
            Importer un fichier JSON
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFileChange}
            className="hidden"
          />

          <button
            type="button"
            onClick={() => {
              onResetDemo();
              onNotify('Parc exemple (5 véhicules) rechargé');
            }}
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-slate-200 bg-white px-3.5 text-xs font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Charger les 5 exemples
          </button>

          {!confirmClear ? (
            <button
              type="button"
              onClick={() => setConfirmClear(true)}
              className="inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 text-xs font-medium text-red-600 hover:bg-red-50 dark:text-red-400 dark:hover:bg-red-950/40 cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Vider le parc
            </button>
          ) : (
            <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-3 py-1.5 dark:border-red-900 dark:bg-red-950/40">
              <span className="text-xs font-medium text-red-800 dark:text-red-200">Confirmer ?</span>
              <button
                type="button"
                onClick={() => setConfirmClear(false)}
                className="text-xs font-medium text-slate-600 dark:text-slate-300 cursor-pointer"
              >
                Non
              </button>
              <button
                type="button"
                onClick={() => {
                  onClearAll();
                  setConfirmClear(false);
                  onNotify('Parc réinitialisé', 'info');
                }}
                className="rounded-lg bg-red-600 px-2.5 py-1 text-xs font-semibold text-white cursor-pointer"
              >
                Oui
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
