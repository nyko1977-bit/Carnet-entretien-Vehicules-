import React, { useEffect, useState } from 'react';
import { Gauge, X } from 'lucide-react';
import { Vehicle } from '../types/fleet';
import { formatKm, getVehicleName } from '../utils/fleetLogic';

interface OdometerModalProps {
  vehicle: Vehicle | null;
  onClose: () => void;
  onSave: (vehicleId: string, newMileage: number) => void;
}

export const OdometerModal: React.FC<OdometerModalProps> = ({
  vehicle,
  onClose,
  onSave,
}) => {
  const [value, setValue] = useState('');
  const [allowLower, setAllowLower] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (vehicle) {
      setValue(String(vehicle.mileage));
      setAllowLower(false);
      setError('');
    }
  }, [vehicle]);

  if (!vehicle) return null;

  const parsed = Number(value);
  const delta = Number.isFinite(parsed) ? Math.round(parsed) - vehicle.mileage : 0;

  const handleBump = (amount: number) => {
    const base = Number.isFinite(Number(value)) ? Number(value) : vehicle.mileage;
    setValue(String(Math.max(0, Math.round(base + amount))));
    setError('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!Number.isFinite(parsed) || parsed < 0) {
      setError('Veuillez saisir un kilométrage valide.');
      return;
    }
    if (parsed < vehicle.mileage && !allowLower) {
      setError('Le nouveau relevé est inférieur au compteur actuel. Cochez la correction manuelle pour valider.');
      return;
    }
    onSave(vehicle.id, Math.round(parsed));
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/50 p-0 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="odometer-modal-title"
        className="w-full max-w-md rounded-t-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mx-auto mb-4 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden dark:bg-slate-700" />
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2
              id="odometer-modal-title"
              className="flex items-center gap-2 text-lg font-semibold text-slate-900 dark:text-slate-100"
            >
              <Gauge className="h-5 w-5 text-blue-600 dark:text-blue-400" />
              Mettre à jour le compteur
            </h2>
            <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
              {getVehicleName(vehicle)} · {vehicle.plate} · Actuel : {formatKm(vehicle.mileage)}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Fermer"
            className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-4">
          <div>
            <label
              htmlFor="odometer-input"
              className="block text-sm font-medium text-slate-700 dark:text-slate-300"
            >
              Nouveau kilométrage (km)
            </label>
            <input
              id="odometer-input"
              type="number"
              inputMode="numeric"
              min={0}
              step={1}
              value={value}
              onChange={(e) => {
                setValue(e.target.value);
                setError('');
              }}
              className="mt-1.5 h-14 w-full rounded-xl border border-slate-300 bg-slate-50 px-4 font-mono text-2xl font-semibold text-slate-900 tabular-nums focus:border-blue-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100 dark:focus:border-blue-500"
              autoFocus
            />
            {delta !== 0 && (
              <p
                className={`mt-1.5 text-xs font-medium tabular-nums ${
                  delta > 0
                    ? 'text-blue-700 dark:text-blue-400'
                    : 'text-amber-700 dark:text-amber-400'
                }`}
              >
                {delta > 0 ? `+${formatKm(delta)}` : formatKm(delta)} par rapport au relevé actuel
              </p>
            )}
          </div>

          <div className="grid grid-cols-4 gap-2">
            {[100, 250, 500, 1000].map((step) => (
              <button
                key={step}
                type="button"
                onClick={() => handleBump(step)}
                className="min-h-[44px] rounded-xl border border-slate-200 bg-slate-50 px-2 text-xs font-semibold text-slate-700 transition-colors hover:border-blue-300 hover:bg-blue-50 hover:text-blue-700 active:scale-[0.97] dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:border-blue-500/60 dark:hover:bg-blue-950/60 dark:hover:text-blue-300 tabular-nums cursor-pointer"
              >
                +{step}
              </button>
            ))}
          </div>

          {Number.isFinite(parsed) && parsed < vehicle.mileage && (
            <label className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={allowLower}
                onChange={(e) => {
                  setAllowLower(e.target.checked);
                  setError('');
                }}
                className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
              />
              <span>Autoriser une correction à la baisse du compteur</span>
            </label>
          )}

          {error && (
            <p className="text-xs font-medium text-red-600 dark:text-red-400">{error}</p>
          )}

          <div className="flex gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="min-h-[48px] flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
            >
              Annuler
            </button>
            <button
              type="submit"
              className="min-h-[48px] flex-1 rounded-xl bg-slate-900 px-4 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
            >
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
