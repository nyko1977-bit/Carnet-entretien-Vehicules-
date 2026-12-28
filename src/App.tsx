/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect, useMemo, useState } from 'react';
import {
  BellRing,
  CarFront,
  History,
  Moon,
  Plus,
  Sun,
  Wallet,
} from 'lucide-react';
import {
  AddExpenseModal,
  AddReminderModal,
  CompleteReminderModal,
  InspectionModal,
} from './components/ActionModals';
import { ExpensesView } from './components/ExpensesView';
import { FleetView } from './components/FleetView';
import { HistoryView } from './components/HistoryView';
import { OdometerModal } from './components/OdometerModal';
import { OfflineIndicator } from './components/OfflineIndicator';
import { RemindersView } from './components/RemindersView';
import { ResaleReportModal } from './components/ResaleReportModal';
import { Toast, ToastMessage } from './components/Toast';
import { VehicleDetailDrawer } from './components/VehicleDetailDrawer';
import { VehicleFormModal } from './components/VehicleFormModal';
import { VehicleInput, useFleetStore } from './hooks/useFleetStore';
import { useTheme } from './hooks/useTheme';
import { AppTab, MaintenanceReminder, Vehicle } from './types/fleet';
import { getVehicleName, getVehicleOverallStatus } from './utils/fleetLogic';
import { registerAndroidBackButton } from './utils/nativeAndroid';

const NAV_ITEMS: {
  id: AppTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'parc', label: 'Parc', icon: CarFront },
  { id: 'rappels', label: 'Rappels', icon: BellRing },
  { id: 'depenses', label: 'Dépenses', icon: Wallet },
  { id: 'historique', label: 'Historique', icon: History },
];

export default function App() {
  const { theme, toggleTheme } = useTheme();
  const {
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
  } = useFleetStore();

  const [tab, setTab] = useState<AppTab>('parc');
  const [vehicleFormOpen, setVehicleFormOpen] = useState(false);
  const [editingVehicle, setEditingVehicle] = useState<Vehicle | null>(null);
  const [selectedVehicleId, setSelectedVehicleId] = useState<string | null>(null);
  const [odometerVehicle, setOdometerVehicle] = useState<Vehicle | null>(null);
  const [addReminderState, setAddReminderState] = useState<{ open: boolean; vehicleId?: string }>({
    open: false,
  });
  const [completingReminder, setCompletingReminder] = useState<MaintenanceReminder | null>(null);
  const [inspectionState, setInspectionState] = useState<{ open: boolean; vehicleId?: string }>({
    open: false,
  });
  const [expenseState, setExpenseState] = useState<{ open: boolean; vehicleId?: string }>({
    open: false,
  });
  const [resaleReportVehicleId, setResaleReportVehicleId] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const notify = (text: string, tone: 'success' | 'info' = 'success') => {
    const id = Date.now();
    setToast({ id, text, tone });
    window.setTimeout(() => {
      setToast((prev) => (prev?.id === id ? null : prev));
    }, 3200);
  };

  const selectedVehicle = useMemo(
    () => data.vehicles.find((v) => v.id === selectedVehicleId) || null,
    [data.vehicles, selectedVehicleId]
  );

  const resaleReportVehicle = useMemo(
    () => data.vehicles.find((v) => v.id === resaleReportVehicleId) || null,
    [data.vehicles, resaleReportVehicleId]
  );

  const completingVehicle = useMemo(
    () =>
      completingReminder
        ? data.vehicles.find((v) => v.id === completingReminder.vehicleId) || null
        : null,
    [completingReminder, data.vehicles]
  );

  const urgentCount = useMemo(() => {
    return data.vehicles.reduce((sum, v) => {
      const s = getVehicleOverallStatus(v, data.reminders);
      return sum + s.overdueCount + s.soonCount;
    }, 0);
  }, [data.vehicles, data.reminders]);

  const handleOpenAddVehicle = () => {
    setEditingVehicle(null);
    setVehicleFormOpen(true);
  };

  const handleVehicleSubmit = (input: VehicleInput, editingId?: string) => {
    if (editingId) {
      updateVehicle(editingId, input);
      notify(`${input.brand} ${input.model} mis à jour`);
    } else {
      const created = addVehicle(input);
      notify(`${getVehicleName(created)} ajouté au parc`);
      setTab('parc');
    }
  };

  useEffect(() => {
    return registerAndroidBackButton(() => {
      if (resaleReportVehicleId) {
        setResaleReportVehicleId(null);
        return true;
      }
      if (expenseState.open) {
        setExpenseState({ open: false });
        return true;
      }
      if (inspectionState.open) {
        setInspectionState({ open: false });
        return true;
      }
      if (completingReminder) {
        setCompletingReminder(null);
        return true;
      }
      if (addReminderState.open) {
        setAddReminderState({ open: false });
        return true;
      }
      if (odometerVehicle) {
        setOdometerVehicle(null);
        return true;
      }
      if (vehicleFormOpen) {
        setVehicleFormOpen(false);
        setEditingVehicle(null);
        return true;
      }
      if (selectedVehicleId) {
        setSelectedVehicleId(null);
        return true;
      }
      if (tab !== 'parc') {
        setTab('parc');
        return true;
      }
      return false;
    });
  }, [
    resaleReportVehicleId,
    expenseState.open,
    inspectionState.open,
    completingReminder,
    addReminderState.open,
    odometerVehicle,
    vehicleFormOpen,
    selectedVehicleId,
    tab,
  ]);

  return (
    <>
      <div className="app-shell-root min-h-screen bg-[#F4F6F9] text-slate-900 dark:bg-[#0B0F17] dark:text-slate-100">
      {/* Top Bar (3-zone contract, <=56px mobile / 64px desktop) */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/90 backdrop-blur-md pt-safe dark:border-slate-800/90 dark:bg-[#0B0F17]/90">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-4 px-4 sm:h-16 sm:px-6 lg:gap-8 lg:px-8">
          {/* Zone 1: Brand wordmark */}
          <button
            type="button"
            onClick={() => setTab('parc')}
            className="font-display text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 dark:text-slate-100 cursor-pointer"
          >
            Autocarnet
          </button>

          {/* Zone 2: Desktop single-line nav links */}
          <nav
            aria-label="Navigation principale"
            className="hidden items-center gap-6 md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = tab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTab(item.id)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-slate-900 dark:text-slate-100'
                      : 'text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {item.label}
                  {item.id === 'rappels' && urgentCount > 0 && (
                    <span className="ml-1.5 font-mono text-xs text-red-600 tabular-nums dark:text-red-400">
                      {urgentCount}
                    </span>
                  )}
                  {active && (
                    <span className="absolute inset-x-0 -bottom-[19px] h-0.5 rounded-full bg-blue-600 dark:bg-blue-500" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Theme switch + primary CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Passer en thème clair' : 'Passer en thème sombre'}
              className="flex h-10 w-10 items-center justify-center rounded-xl text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800 cursor-pointer"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={handleOpenAddVehicle}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-xl bg-slate-900 px-3.5 text-xs font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] sm:px-4 dark:bg-blue-600 dark:hover:bg-blue-500 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Plus className="h-4 w-4" />
              <span>Véhicule</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-7xl px-4 pt-6 pb-24 sm:px-6 md:pb-12 lg:px-8">
        {tab === 'parc' && (
          <FleetView
            vehicles={data.vehicles}
            reminders={data.reminders}
            expenses={data.expenses}
            onAddVehicle={handleOpenAddVehicle}
            onSelectVehicle={(v) => setSelectedVehicleId(v.id)}
            onQuickOdometer={(v) => setOdometerVehicle(v)}
            onQuickExpense={(vehicleId) => setExpenseState({ open: true, vehicleId })}
            onGoToReminders={() => setTab('rappels')}
          />
        )}

        {tab === 'rappels' && (
          <RemindersView
            vehicles={data.vehicles}
            reminders={data.reminders}
            inspections={data.inspections}
            onAddReminder={(vehicleId) => setAddReminderState({ open: true, vehicleId })}
            onCompleteReminder={(r) => setCompletingReminder(r)}
            onDeleteReminder={(id) => {
              deleteReminder(id);
              notify('Rappel supprimé', 'info');
            }}
            onRecordInspection={(vehicleId) => setInspectionState({ open: true, vehicleId })}
          />
        )}

        {tab === 'depenses' && (
          <ExpensesView
            vehicles={data.vehicles}
            expenses={data.expenses}
            onAddExpense={(vehicleId) => setExpenseState({ open: true, vehicleId })}
            onDeleteExpense={(id) => {
              deleteExpense(id);
              notify('Dépense supprimée', 'info');
            }}
          />
        )}

        {tab === 'historique' && (
          <HistoryView
            data={data}
            onDeleteEntry={(id) => {
              deleteHistoryEntry(id);
              notify('Entrée supprimée', 'info');
            }}
            onImportJson={importData}
            onResetDemo={resetToDemo}
            onClearAll={clearAll}
            onExportResalePdf={(vehicleId) => setResaleReportVehicleId(vehicleId)}
            onNotify={notify}
          />
        )}
      </main>

      {/* Mobile Bottom Tab Bar (64px height -> combined with 56px top bar = 120px <= 15% cap) */}
      <nav
        aria-label="Navigation mobile"
        className="fixed right-0 bottom-0 left-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur-md pb-safe md:hidden dark:border-slate-800 dark:bg-[#0B0F17]/95"
      >
        <div className="grid h-16 grid-cols-4 items-center">
          {NAV_ITEMS.map((item) => {
            const Icon = item.icon;
            const active = tab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setTab(item.id)}
                className={`relative flex h-full min-h-[44px] flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
                  active
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-500 hover:text-slate-900 dark:text-slate-400'
                }`}
              >
                <span className="relative">
                  <Icon className="h-5 w-5" />
                  {item.id === 'rappels' && urgentCount > 0 && (
                    <span className="absolute -top-1.5 -right-2.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-red-600 px-1 font-mono text-[10px] font-semibold text-white tabular-nums">
                      {urgentCount}
                    </span>
                  )}
                </span>
                <span className="text-[11px] font-medium tracking-tight">{item.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* Modals & Drawers */}
      <VehicleFormModal
        open={vehicleFormOpen}
        editingVehicle={editingVehicle}
        onClose={() => {
          setVehicleFormOpen(false);
          setEditingVehicle(null);
        }}
        onSubmit={handleVehicleSubmit}
      />

      <OdometerModal
        vehicle={odometerVehicle}
        onClose={() => setOdometerVehicle(null)}
        onSave={(vehicleId, km) => {
          updateMileage(vehicleId, km);
          notify('Kilométrage mis à jour');
        }}
      />

      <VehicleDetailDrawer
        vehicle={selectedVehicle}
        reminders={data.reminders}
        inspections={data.inspections}
        expenses={data.expenses}
        onClose={() => setSelectedVehicleId(null)}
        onEdit={(v) => {
          setEditingVehicle(v);
          setVehicleFormOpen(true);
        }}
        onDelete={(id) => {
          deleteVehicle(id);
          notify('Véhicule supprimé du parc', 'info');
        }}
        onQuickOdometer={(v) => setOdometerVehicle(v)}
        onAddReminder={(vehicleId) => setAddReminderState({ open: true, vehicleId })}
        onCompleteReminder={(r) => setCompletingReminder(r)}
        onRecordInspection={(vehicleId) => setInspectionState({ open: true, vehicleId })}
        onAddExpense={(vehicleId) => setExpenseState({ open: true, vehicleId })}
        onExportResalePdf={(vehicleId) => setResaleReportVehicleId(vehicleId)}
      />

      <AddReminderModal
        open={addReminderState.open}
        vehicles={data.vehicles}
        defaultVehicleId={addReminderState.vehicleId}
        onClose={() => setAddReminderState({ open: false })}
        onSave={(input) => {
          addReminder(input);
          notify('Rappel d’entretien ajouté');
        }}
      />

      <CompleteReminderModal
        reminder={completingReminder}
        vehicle={completingVehicle}
        onClose={() => setCompletingReminder(null)}
        onConfirm={(payload) => {
          completeReminder(payload);
          notify('Entretien enregistré dans le carnet');
        }}
      />

      <InspectionModal
        open={inspectionState.open}
        vehicles={data.vehicles}
        defaultVehicleId={inspectionState.vehicleId}
        onClose={() => setInspectionState({ open: false })}
        onSave={(input) => {
          recordInspection(input);
          notify('Contrôle technique enregistré');
        }}
      />

      <AddExpenseModal
        open={expenseState.open}
        vehicles={data.vehicles}
        defaultVehicleId={expenseState.vehicleId}
        onClose={() => setExpenseState({ open: false })}
        onSave={(input) => {
          addExpense(input);
          notify('Dépense ajoutée');
        }}
      />

        <OfflineIndicator />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>

      <ResaleReportModal
        open={Boolean(resaleReportVehicleId)}
        vehicle={resaleReportVehicle}
        vehicles={data.vehicles}
        inspections={data.inspections}
        expenses={data.expenses}
        history={data.history}
        onSelectVehicleId={(id) => setResaleReportVehicleId(id)}
        onClose={() => setResaleReportVehicleId(null)}
      />
    </>
  );
}
