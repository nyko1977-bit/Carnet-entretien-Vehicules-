import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Bike,
  Car,
  Check,
  ChevronDown,
  ChevronUp,
  ImagePlus,
  RefreshCw,
  Truck,
  X,
} from 'lucide-react';
import { VehicleInput } from '../hooks/useFleetStore';
import { FuelType, Vehicle, VehicleType } from '../types/fleet';
import {
  CAR_COLOR_PRESETS,
  FUEL_TYPE_LABELS,
  POPULAR_BRANDS,
  QUICK_BRANDS,
  VEHICLE_TYPE_LABELS,
  VEHICLE_VISUAL_CATALOG,
  addMonthsISO,
  formatPlate,
  getModelSuggestions,
  getVehicleDefaultImage,
  inferColorHex,
  isBreakModelName,
  matchCatalogVisual,
  todayISO,
} from '../utils/fleetLogic';
import { isFactoryColorMatch } from '../utils/recolorCarImage';
import { VehicleImage } from './VehicleImage';

interface VehicleFormModalProps {
  open: boolean;
  editingVehicle: Vehicle | null;
  onClose: () => void;
  onSubmit: (input: VehicleInput, editingId?: string) => void;
}

const VEHICLE_TYPES: { id: VehicleType; icon: React.ComponentType<{ className?: string }> }[] = [
  { id: 'berline', icon: Car },
  { id: 'break', icon: Car },
  { id: 'citadine', icon: Car },
  { id: 'suv', icon: Car },
  { id: 'utilitaire', icon: Truck },
  { id: 'moto', icon: Bike },
];

const FUEL_TYPES: FuelType[] = ['essence', 'diesel', 'hybride', 'electrique', 'gpl'];

function compressImageToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Lecture impossible'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Image invalide'));
      img.onload = () => {
        const maxWidth = 960;
        const scale = img.width > maxWidth ? maxWidth / img.width : 1;
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(String(reader.result));
          return;
        }
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', 0.78));
      };
      img.src = String(reader.result);
    };
    reader.readAsDataURL(file);
  });
}

export const VehicleFormModal: React.FC<VehicleFormModalProps> = ({
  open,
  editingVehicle,
  onClose,
  onSubmit,
}) => {
  const currentYear = new Date().getFullYear();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [brand, setBrand] = useState('');
  const [model, setModel] = useState('');
  const [plate, setPlate] = useState('');
  const [mileage, setMileage] = useState('');
  const [type, setType] = useState<VehicleType>('berline');
  const [fuel, setFuel] = useState<FuelType>('essence');
  const [year, setYear] = useState(String(currentYear));
  const [color, setColor] = useState('');
  const [colorHex, setColorHex] = useState('#18181B');
  const [applyColorTint, setApplyColorTint] = useState(false);
  const [nextInspectionDate, setNextInspectionDate] = useState('');
  const [serviceIntervalKm, setServiceIntervalKm] = useState('15000');
  const [serviceIntervalMonths, setServiceIntervalMonths] = useState('12');
  const [nickname, setNickname] = useState('');
  const [vin, setVin] = useState('');
  const [insuranceCompany, setInsuranceCompany] = useState('');
  const [insuranceRenewalDate, setInsuranceRenewalDate] = useState('');
  const [notes, setNotes] = useState('');
  const [imageUrl, setImageUrl] = useState('');
  const [autoVisual, setAutoVisual] = useState(true);
  const [uploadError, setUploadError] = useState('');
  const [createInitialReminder, setCreateInitialReminder] = useState(true);
  const [showAdvanced, setShowAdvanced] = useState(false);
  const [showGallery, setShowGallery] = useState(true);
  const [galleryFilter, setGalleryFilter] = useState<'all' | 'break' | 'berline' | 'other'>('all');
  const [galleryBrandFilter, setGalleryBrandFilter] = useState<string>('all');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    setErrors({});
    setUploadError('');
    if (editingVehicle) {
      setBrand(editingVehicle.brand);
      setModel(editingVehicle.model);
      setPlate(editingVehicle.plate);
      setMileage(String(editingVehicle.mileage));
      setType(editingVehicle.type);
      setFuel(editingVehicle.fuel);
      setYear(String(editingVehicle.year));
      setColor(editingVehicle.color || '');
      setColorHex(editingVehicle.colorHex || inferColorHex(editingVehicle.color));
      setApplyColorTint(Boolean(editingVehicle.applyColorTint));
      setNextInspectionDate(editingVehicle.nextInspectionDate || '');
      setServiceIntervalKm(String(editingVehicle.serviceIntervalKm));
      setServiceIntervalMonths(String(editingVehicle.serviceIntervalMonths));
      setNickname(editingVehicle.nickname || '');
      setVin(editingVehicle.vin || '');
      setInsuranceCompany(editingVehicle.insuranceCompany || '');
      setInsuranceRenewalDate(editingVehicle.insuranceRenewalDate || '');
      setNotes(editingVehicle.notes || '');
      setImageUrl(editingVehicle.imageUrl || getVehicleDefaultImage(editingVehicle.type));
      // When editing, keep the current photo unless the user changes brand/model or enables auto-sync
      setAutoVisual(false);
      setCreateInitialReminder(false);
      setShowGallery(true);
      setGalleryFilter('all');
      const normalizedEditingBrand = editingVehicle.brand
        .trim()
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase();
      const matchedCatalogBrand = VEHICLE_VISUAL_CATALOG.find((item) => {
        if (!item.brand) return false;
        const normalizedItem = item.brand
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .toLowerCase();
        return (
          normalizedItem === normalizedEditingBrand ||
          (normalizedEditingBrand === 'vw' && normalizedItem === 'volkswagen') ||
          (normalizedEditingBrand === 'mercedes' && normalizedItem === 'mercedes-benz')
        );
      })?.brand;
      setGalleryBrandFilter(matchedCatalogBrand || 'all');
      setShowAdvanced(
        Boolean(
          editingVehicle.nickname ||
            editingVehicle.vin ||
            editingVehicle.insuranceCompany ||
            editingVehicle.notes
        )
      );
    } else {
      setBrand('');
      setModel('');
      setPlate('');
      setMileage('');
      setType('berline');
      setFuel('essence');
      setYear(String(currentYear));
      setColor('');
      setColorHex('#6B7280');
      setApplyColorTint(false);
      setNextInspectionDate(addMonthsISO(todayISO(), 12));
      setServiceIntervalKm('15000');
      setServiceIntervalMonths('12');
      setNickname('');
      setVin('');
      setInsuranceCompany('');
      setInsuranceRenewalDate('');
      setNotes('');
      setImageUrl(getVehicleDefaultImage('berline'));
      setAutoVisual(true);
      setCreateInitialReminder(true);
      setShowGallery(true);
      setGalleryFilter('all');
      setGalleryBrandFilter('all');
      setShowAdvanced(false);
    }
  }, [open, editingVehicle, currentYear]);

  const suggestedVisual = useMemo(
    () => matchCatalogVisual(brand, model, type),
    [brand, model, type]
  );

  // Sync visual immediately when autoVisual is active
  useEffect(() => {
    if (!open || !autoVisual) return;
    if (suggestedVisual) {
      setImageUrl(suggestedVisual.imageUrl);
    } else {
      setImageUrl(getVehicleDefaultImage(type));
    }
  }, [open, autoVisual, suggestedVisual, type]);

  const modelSuggestions = useMemo(() => getModelSuggestions(brand), [brand]);

  const galleryBrandOptions = useMemo(() => {
    const counts = new Map<string, number>();
    let genericCount = 0;
    for (const item of VEHICLE_VISUAL_CATALOG) {
      if (!item.brand) {
        genericCount += 1;
      } else {
        counts.set(item.brand, (counts.get(item.brand) || 0) + 1);
      }
    }
    const orderedBrands = [
      ...QUICK_BRANDS.filter((b) => counts.has(b)),
      ...Array.from(counts.keys()).filter((b) => !QUICK_BRANDS.includes(b)),
    ];
    return [
      { id: 'all', label: 'Toutes', count: VEHICLE_VISUAL_CATALOG.length },
      ...orderedBrands.map((b) => ({
        id: b,
        label:
          b === 'Volkswagen' ? 'VW' : b === 'Mercedes-Benz' ? 'Mercedes' : b,
        count: counts.get(b) || 0,
      })),
      ...(genericCount > 0 ? [{ id: 'generic', label: 'Génériques', count: genericCount }] : []),
    ];
  }, []);

  const filteredGallery = useMemo(() => {
    return VEHICLE_VISUAL_CATALOG.filter((item) => {
      if (galleryBrandFilter === 'generic') {
        if (item.brand) return false;
      } else if (galleryBrandFilter !== 'all') {
        if (item.brand !== galleryBrandFilter) return false;
      }

      if (galleryFilter === 'break') return item.type === 'break';
      if (galleryFilter === 'berline') return item.type === 'berline' || item.type === 'citadine';
      if (galleryFilter === 'other') {
        return item.type === 'suv' || item.type === 'utilitaire' || item.type === 'moto';
      }
      return true;
    });
  }, [galleryBrandFilter, galleryFilter]);

  if (!open) return null;

  const isCustomUpload = imageUrl.startsWith('data:image/');
  const hasBetterVisualSuggestion =
    !autoVisual &&
    !isCustomUpload &&
    Boolean(suggestedVisual) &&
    suggestedVisual!.imageUrl !== imageUrl &&
    Boolean(brand.trim());

  const validate = () => {
    const next: Record<string, string> = {};
    if (!brand.trim()) next.brand = 'La marque est obligatoire.';
    if (!model.trim()) next.model = 'Le modèle est obligatoire.';
    if (!plate.trim() || plate.trim().replace(/[^A-Za-z0-9]/g, '').length < 4) {
      next.plate = 'Saisissez une immatriculation valide (ex. AB-123-CD).';
    }
    const km = Number(mileage);
    if (mileage === '' || !Number.isFinite(km) || km < 0) {
      next.mileage = 'Saisissez un kilométrage actuel valide (0 ou plus).';
    }
    const yr = Number(year);
    if (!Number.isFinite(yr) || yr < 1950 || yr > currentYear + 1) {
      next.year = `Année comprise entre 1950 et ${currentYear + 1}.`;
    }
    const intKm = Number(serviceIntervalKm);
    if (!Number.isFinite(intKm) || intKm < 1000) {
      next.serviceIntervalKm = 'Intervalle minimum de 1 000 km.';
    }
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    onSubmit(
      {
        brand: brand.trim(),
        model: model.trim(),
        plate: formatPlate(plate),
        mileage: Math.round(Number(mileage)),
        type,
        fuel,
        year: Math.round(Number(year)),
        color: color.trim() || undefined,
        colorHex,
        applyColorTint,
        nextInspectionDate: nextInspectionDate || undefined,
        serviceIntervalKm: Math.round(Number(serviceIntervalKm) || 15000),
        serviceIntervalMonths: Math.round(Number(serviceIntervalMonths) || 12),
        nickname: nickname.trim() || undefined,
        vin: vin.trim().toUpperCase() || undefined,
        insuranceCompany: insuranceCompany.trim() || undefined,
        insuranceRenewalDate: insuranceRenewalDate || undefined,
        notes: notes.trim() || undefined,
        imageUrl: imageUrl || getVehicleDefaultImage(type),
        createInitialReminder: editingVehicle ? false : createInitialReminder,
      },
      editingVehicle?.id
    );
    onClose();
  };

  const handleBrandChange = (nextBrand: string) => {
    setBrand(nextBrand);
    setErrors((p) => ({ ...p, brand: '' }));
    // When switching brand on edit mode, automatically re-match if the user isn't using a personal uploaded photo
    if (!isCustomUpload) {
      setAutoVisual(true);
    }
  };

  const handleModelChange = (nextModel: string) => {
    setModel(nextModel);
    setErrors((p) => ({ ...p, model: '' }));
    if (isBreakModelName(nextModel)) {
      setType('break');
    }
    if (!isCustomUpload) {
      setAutoVisual(true);
    }
  };

  const handleTypeSelect = (nextType: VehicleType) => {
    setType(nextType);
    if (!isCustomUpload) setAutoVisual(true);
    if (!editingVehicle) {
      if (nextType === 'moto') setServiceIntervalKm('10000');
      else if (nextType === 'utilitaire') setServiceIntervalKm('20000');
      else setServiceIntervalKm('15000');
    }
  };

  const handleSelectCatalogVisual = (entryId: string) => {
    const entry = VEHICLE_VISUAL_CATALOG.find((item) => item.id === entryId);
    if (!entry) return;
    setImageUrl(entry.imageUrl);
    setAutoVisual(false);
    setUploadError('');
    setType(entry.type);
    setApplyColorTint(false);
    if (!editingVehicle && entry.brand) {
      setBrand(entry.brand);
      setModel(entry.model);
      setColor(entry.color);
      setColorHex(entry.colorHex);
      setYear(String(entry.year));
    }
  };

  const handleSelectColorPreset = (name: string, hex: string) => {
    setColor(name);
    setColorHex(hex);
    if (!isCustomUpload) {
      setApplyColorTint(!isFactoryColorMatch(imageUrl, hex));
    }
  };

  const handlePhotoUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setUploadError('');
    try {
      const dataUrl = await compressImageToDataUrl(file);
      setImageUrl(dataUrl);
      setAutoVisual(false);
      setApplyColorTint(false);
    } catch {
      setUploadError('Impossible de charger cette image. Essayez un fichier JPG ou PNG.');
    } finally {
      e.target.value = '';
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-black/55 backdrop-blur-xs sm:items-center sm:p-4"
      onClick={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="vehicle-form-title"
        className="flex max-h-[94vh] w-full max-w-2xl flex-col overflow-hidden rounded-t-3xl border border-slate-200 bg-white shadow-2xl sm:rounded-2xl dark:border-slate-800 dark:bg-slate-900"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="shrink-0 border-b border-slate-100 px-5 pt-3 pb-4 sm:px-6 sm:pt-5 dark:border-slate-800">
          <div className="mx-auto mb-3 h-1.5 w-10 rounded-full bg-slate-200 sm:hidden dark:bg-slate-700" />
          <div className="flex items-start justify-between gap-4">
            <div>
              <h2
                id="vehicle-form-title"
                className="text-xl font-semibold tracking-tight text-slate-900 dark:text-slate-100"
              >
                {editingVehicle ? 'Configurer le véhicule' : 'Ajouter un véhicule'}
              </h2>
              <p className="mt-0.5 text-sm text-slate-500 dark:text-slate-400">
                Choisissez la marque, le modèle, la couleur et le visuel en aperçu direct.
              </p>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Fermer le formulaire"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Scrollable body */}
        <form onSubmit={handleSubmit} className="flex min-h-0 flex-1 flex-col">
          <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
            {/* Live Visual Preview */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-slate-950/60">
              <div className="relative aspect-[16/9] max-h-52 w-full bg-slate-100 dark:bg-slate-800">
                <VehicleImage
                  src={imageUrl}
                  alt={brand && model ? `${brand} ${model}` : 'Aperçu du véhicule'}
                  type={type}
                  tintHex={colorHex}
                  applyTint={applyColorTint}
                />
                <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-950/80 via-slate-950/30 to-transparent" />
                <div className="absolute inset-x-4 bottom-3 flex items-end justify-between gap-2 text-white">
                  <div className="min-w-0">
                    <p className="truncate font-display text-base font-semibold">
                      {brand.trim() || model.trim()
                        ? `${brand} ${model}`.trim()
                        : 'Aperçu du véhicule'}
                    </p>
                    <p className="font-mono text-xs tracking-wider text-white/85">
                      {plate.trim() ? formatPlate(plate) : 'AA-000-AA'}
                    </p>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs font-medium text-white/95">
                    <span
                      className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/80 shadow-xs"
                      style={{ backgroundColor: colorHex }}
                    />
                    <span className="truncate max-w-[120px]">{color.trim() || 'Couleur'}</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => fileInputRef.current?.click()}
                    className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3 text-xs font-medium text-slate-800 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                  >
                    <ImagePlus className="h-3.5 w-3.5" />
                    Importer photo
                  </button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />

                  <button
                    type="button"
                    onClick={() => {
                      setAutoVisual(true);
                      setUploadError('');
                      if (suggestedVisual) setImageUrl(suggestedVisual.imageUrl);
                    }}
                    className={`inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border px-3 text-xs font-medium transition-colors cursor-pointer ${
                      autoVisual
                        ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                        : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-200'
                    }`}
                  >
                    <RefreshCw className="h-3.5 w-3.5" />
                    {autoVisual ? 'Visuel auto actif' : 'Sync visuel auto'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setShowGallery((v) => !v)}
                  className="text-xs font-medium text-blue-700 hover:underline dark:text-blue-400 cursor-pointer"
                >
                  {showGallery ? 'Masquer galerie' : 'Choisir un visuel'}
                </button>
              </div>

              {uploadError && (
                <p className="px-3.5 pb-2.5 text-xs font-medium text-red-600 dark:text-red-400">
                  {uploadError}
                </p>
              )}

              {hasBetterVisualSuggestion && (
                <div className="flex items-center justify-between gap-3 border-t border-slate-200 bg-blue-50/70 px-3.5 py-2 text-xs text-blue-900 dark:border-slate-800 dark:bg-blue-950/40 dark:text-blue-200">
                  <span className="truncate">
                    Visuel recommandé trouvé : <strong>{suggestedVisual!.label}</strong>
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setImageUrl(suggestedVisual!.imageUrl);
                      setAutoVisual(true);
                    }}
                    className="shrink-0 font-semibold text-blue-700 underline hover:text-blue-800 dark:text-blue-300 cursor-pointer"
                  >
                    Appliquer
                  </button>
                </div>
              )}
            </div>

            {/* Visual Gallery Picker */}
            {showGallery && (
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                    Galerie studio{' '}
                    <span className="text-slate-400 dark:text-slate-500">
                      · {filteredGallery.length} visuel{filteredGallery.length > 1 ? 's' : ''}
                    </span>
                  </p>
                  <div className="flex items-center gap-1 rounded-lg bg-slate-100 p-0.5 dark:bg-slate-800">
                    {(
                      [
                        { id: 'all', label: 'Tous' },
                        { id: 'break', label: 'Breaks' },
                        { id: 'berline', label: 'Berlines' },
                        { id: 'other', label: 'SUV / Moto' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        onClick={() => setGalleryFilter(tab.id)}
                        className={`rounded-md px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                          galleryFilter === tab.id
                            ? 'bg-white text-slate-900 shadow-2xs dark:bg-slate-950 dark:text-slate-100'
                            : 'text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-200'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Brand Filter Row */}
                <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                  {galleryBrandOptions.map((opt) => {
                    const active = galleryBrandFilter === opt.id;
                    return (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setGalleryBrandFilter(opt.id)}
                        className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[11px] font-medium transition-colors cursor-pointer ${
                          active
                            ? 'border-blue-600 bg-blue-600 text-white dark:border-blue-500 dark:bg-blue-500'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200 dark:hover:border-slate-600'
                        }`}
                      >
                        <span>{opt.label}</span>
                        <span
                          className={`text-[10px] tabular-nums ${
                            active ? 'text-blue-100' : 'text-slate-400 dark:text-slate-500'
                          }`}
                        >
                          {opt.count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {filteredGallery.length > 0 ? (
                  <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                    {filteredGallery.map((entry) => {
                      const selected = imageUrl === entry.imageUrl;
                      return (
                        <button
                          key={entry.id}
                          type="button"
                          onClick={() => handleSelectCatalogVisual(entry.id)}
                          className={`relative overflow-hidden rounded-xl border text-left transition-all cursor-pointer ${
                            selected
                              ? 'border-blue-600 ring-2 ring-blue-600/20 dark:border-blue-500'
                              : 'border-slate-200 hover:border-slate-300 dark:border-slate-700 dark:hover:border-slate-600'
                          }`}
                        >
                          <div className="relative aspect-[16/9] w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
                            <img
                              src={entry.imageUrl}
                              alt={entry.label}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                            {selected && (
                              <span className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-blue-600 text-white shadow-xs">
                                <Check className="h-3 w-3" />
                              </span>
                            )}
                          </div>
                          <p className="truncate px-2 py-1.5 text-[11px] font-medium text-slate-700 dark:text-slate-200">
                            {entry.label}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                ) : (
                  <div className="flex flex-col items-center justify-center gap-2 rounded-xl border border-dashed border-slate-200 bg-slate-50/70 px-4 py-6 text-center dark:border-slate-700 dark:bg-slate-800/40">
                    <p className="text-xs text-slate-600 dark:text-slate-400">
                      Aucun visuel studio ne correspond à ces filtres.
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setGalleryBrandFilter('all');
                        setGalleryFilter('all');
                      }}
                      className="text-xs font-semibold text-blue-600 hover:text-blue-700 dark:text-blue-400 cursor-pointer"
                    >
                      Réinitialiser les filtres
                    </button>
                  </div>
                )}
              </div>
            )}

            {/* Quick Brand Buttons */}
            <div>
              <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Marques rapides
              </label>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUICK_BRANDS.map((b) => {
                  const active = brand.trim().toLowerCase() === b.toLowerCase();
                  return (
                    <button
                      key={b}
                      type="button"
                      onClick={() => {
                        handleBrandChange(b);
                        setGalleryBrandFilter(b);
                      }}
                      className={`min-h-[38px] rounded-xl border px-3 text-xs font-semibold transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 dark:text-slate-200'
                      }`}
                    >
                      {b === 'Volkswagen' ? 'VW / Volkswagen' : b}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Brand, Model, Plate, Mileage */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="vf-brand"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Marque <span className="text-red-500">*</span>
                </label>
                <input
                  id="vf-brand"
                  type="text"
                  list="popular-brands"
                  placeholder="ex. BMW, Škoda, Volkswagen, Audi"
                  value={brand}
                  onChange={(e) => handleBrandChange(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <datalist id="popular-brands">
                  {POPULAR_BRANDS.map((b) => (
                    <option key={b} value={b} />
                  ))}
                  <option value="VW" />
                </datalist>
                {errors.brand && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.brand}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vf-model"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Modèle <span className="text-red-500">*</span>
                </label>
                <input
                  id="vf-model"
                  type="text"
                  list="brand-models"
                  placeholder="Saisissez ou choisissez ci-dessous"
                  value={model}
                  onChange={(e) => handleModelChange(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                <datalist id="brand-models">
                  {modelSuggestions.map((m) => (
                    <option key={m} value={m} />
                  ))}
                </datalist>
                {modelSuggestions.length > 0 && (
                  <select
                    aria-label="Sélectionner un modèle dans la liste complète"
                    value={modelSuggestions.includes(model) ? model : ''}
                    onChange={(e) => {
                      if (e.target.value) handleModelChange(e.target.value);
                    }}
                    className="mt-2 h-10 w-full rounded-lg border border-slate-200 bg-slate-50 px-2.5 text-xs text-slate-700 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-800/80 dark:text-slate-200"
                  >
                    <option value="">
                      Parcourir les {modelSuggestions.length} modèles {brand}…
                    </option>
                    {modelSuggestions.map((m) => (
                      <option key={m} value={m}>
                        {m}
                      </option>
                    ))}
                  </select>
                )}
                {errors.model && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.model}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vf-plate"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Immatriculation <span className="text-red-500">*</span>
                </label>
                <input
                  id="vf-plate"
                  type="text"
                  placeholder="AB-123-CD"
                  value={plate}
                  onChange={(e) => {
                    setPlate(e.target.value.toUpperCase());
                    setErrors((p) => ({ ...p, plate: '' }));
                  }}
                  onBlur={() => setPlate((p) => formatPlate(p))}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm font-semibold tracking-wider text-slate-900 uppercase placeholder:font-sans placeholder:font-normal placeholder:tracking-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.plate && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.plate}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vf-mileage"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Kilométrage actuel (km) <span className="text-red-500">*</span>
                </label>
                <input
                  id="vf-mileage"
                  type="number"
                  inputMode="numeric"
                  min={0}
                  step={1}
                  placeholder="ex. 125000"
                  value={mileage}
                  onChange={(e) => {
                    setMileage(e.target.value);
                    setErrors((p) => ({ ...p, mileage: '' }));
                  }}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm font-semibold text-slate-900 tabular-nums placeholder:font-sans placeholder:font-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-600/20 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.mileage && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.mileage}
                  </p>
                )}
              </div>
            </div>

            {/* Color Configuration Section */}
            <div className="space-y-3 border-t border-slate-100 pt-5 dark:border-slate-800">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                  Couleur de carrosserie
                </label>
                <label className="inline-flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={applyColorTint}
                    onChange={(e) => setApplyColorTint(e.target.checked)}
                    disabled={isCustomUpload}
                    className="h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500 disabled:opacity-50"
                  />
                  Colorer le visuel automatiquement
                </label>
              </div>

              <div className="flex flex-wrap gap-2">
                {CAR_COLOR_PRESETS.map((preset) => {
                  const selected =
                    colorHex.toLowerCase() === preset.hex.toLowerCase() &&
                    (!color.trim() || color.toLowerCase().includes(preset.name.toLowerCase()));
                  return (
                    <button
                      key={preset.name}
                      type="button"
                      onClick={() => handleSelectColorPreset(preset.name, preset.hex)}
                      title={preset.name}
                      className={`inline-flex min-h-[38px] items-center gap-2 rounded-xl border px-2.5 text-xs font-medium transition-colors cursor-pointer ${
                        selected
                          ? 'border-blue-600 bg-blue-50 text-blue-800 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-200'
                          : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-200'
                      }`}
                    >
                      <span
                        className="h-4 w-4 shrink-0 rounded-full border border-slate-300 shadow-2xs dark:border-slate-600"
                        style={{ backgroundColor: preset.hex }}
                      />
                      <span>{preset.name}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-3">
                <input
                  type="color"
                  aria-label="Choisir une couleur personnalisée"
                  value={colorHex}
                  onChange={(e) => {
                    const nextHex = e.target.value;
                    setColorHex(nextHex);
                    if (!isCustomUpload) {
                      setApplyColorTint(!isFactoryColorMatch(imageUrl, nextHex));
                    }
                  }}
                  className="h-11 w-14 shrink-0 cursor-pointer rounded-xl border border-slate-300 bg-white p-1 dark:border-slate-700 dark:bg-slate-950"
                />
                <input
                  id="vf-color"
                  type="text"
                  placeholder="Nom exact (ex. Gris Nardo, Bleu Estoril, Noir Inferi…)"
                  value={color}
                  onChange={(e) => {
                    const nextName = e.target.value;
                    setColor(nextName);
                    if (nextName.trim().length >= 3) {
                      const nextHex = inferColorHex(nextName);
                      setColorHex(nextHex);
                      if (!isCustomUpload) {
                        setApplyColorTint(!isFactoryColorMatch(imageUrl, nextHex));
                      }
                    }
                  }}
                  className="h-11 flex-1 rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Vehicle type selector */}
            <div className="border-t border-slate-100 pt-5 dark:border-slate-800">
              <label className="block text-sm font-medium text-slate-800 dark:text-slate-200">
                Catégorie de carrosserie
              </label>
              <div className="mt-2 grid grid-cols-3 gap-2 sm:grid-cols-6">
                {VEHICLE_TYPES.map((item) => {
                  const Icon = item.icon;
                  const active = type === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => handleTypeSelect(item.id)}
                      className={`flex min-h-[54px] flex-col items-center justify-center gap-1 rounded-xl border px-2 py-2 text-xs font-medium transition-colors cursor-pointer ${
                        active
                          ? 'border-blue-600 bg-blue-50 text-blue-700 dark:border-blue-500 dark:bg-blue-950/60 dark:text-blue-300'
                          : 'border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:text-slate-900 dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-300'
                      }`}
                    >
                      <Icon className="h-4 w-4" />
                      <span className="truncate">{VEHICLE_TYPE_LABELS[item.id].split(' /')[0]}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Energy, Year, Next CT */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label
                  htmlFor="vf-fuel"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Énergie
                </label>
                <select
                  id="vf-fuel"
                  value={fuel}
                  onChange={(e) => setFuel(e.target.value as FuelType)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  {FUEL_TYPES.map((f) => (
                    <option key={f} value={f}>
                      {FUEL_TYPE_LABELS[f]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="vf-year"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Année
                </label>
                <input
                  id="vf-year"
                  type="number"
                  inputMode="numeric"
                  min={1950}
                  max={currentYear + 1}
                  value={year}
                  onChange={(e) => {
                    setYear(e.target.value);
                    setErrors((p) => ({ ...p, year: '' }));
                  }}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.year && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.year}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vf-ct"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Prochain contrôle technique
                </label>
                <input
                  id="vf-ct"
                  type="date"
                  value={nextInspectionDate}
                  onChange={(e) => setNextInspectionDate(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
              </div>
            </div>

            {/* Maintenance intervals */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label
                  htmlFor="vf-interval-km"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Intervalle de révision (km)
                </label>
                <input
                  id="vf-interval-km"
                  type="number"
                  inputMode="numeric"
                  min={1000}
                  step={500}
                  value={serviceIntervalKm}
                  onChange={(e) => {
                    setServiceIntervalKm(e.target.value);
                    setErrors((p) => ({ ...p, serviceIntervalKm: '' }));
                  }}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm text-slate-900 tabular-nums focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                />
                {errors.serviceIntervalKm && (
                  <p className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
                    {errors.serviceIntervalKm}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="vf-interval-months"
                  className="block text-sm font-medium text-slate-800 dark:text-slate-200"
                >
                  Intervalle de révision (mois)
                </label>
                <select
                  id="vf-interval-months"
                  value={serviceIntervalMonths}
                  onChange={(e) => setServiceIntervalMonths(e.target.value)}
                  className="mt-1.5 h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                >
                  <option value="6">Tous les 6 mois</option>
                  <option value="12">Tous les 12 mois</option>
                  <option value="18">Tous les 18 mois</option>
                  <option value="24">Tous les 24 mois</option>
                </select>
              </div>
            </div>

            {!editingVehicle && (
              <label className="flex items-start gap-3 rounded-xl bg-slate-50 p-3.5 text-sm text-slate-700 dark:bg-slate-800/60 dark:text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={createInitialReminder}
                  onChange={(e) => setCreateInitialReminder(e.target.checked)}
                  className="mt-0.5 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                <span>
                  Créer automatiquement le prochain rappel de révision selon l’intervalle indiqué
                </span>
              </label>
            )}

            {/* Collapsible advanced fields */}
            <div className="border-t border-slate-100 pt-4 dark:border-slate-800">
              <button
                type="button"
                onClick={() => setShowAdvanced((v) => !v)}
                className="flex w-full items-center justify-between py-2 text-sm font-medium text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-slate-100 cursor-pointer"
              >
                <span>Informations complémentaires (optionnel)</span>
                {showAdvanced ? (
                  <ChevronUp className="h-4 w-4 text-slate-400" />
                ) : (
                  <ChevronDown className="h-4 w-4 text-slate-400" />
                )}
              </button>

              {showAdvanced && (
                <div className="mt-3 space-y-4">
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="vf-nickname"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Surnom / usage
                      </label>
                      <input
                        id="vf-nickname"
                        type="text"
                        placeholder="ex. Familiale, Travail"
                        value={nickname}
                        onChange={(e) => setNickname(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vf-insurance"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Compagnie d’assurance
                      </label>
                      <input
                        id="vf-insurance"
                        type="text"
                        placeholder="ex. MAIF, Allianz, AXA"
                        value={insuranceCompany}
                        onChange={(e) => setInsuranceCompany(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vf-ins-date"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Échéance assurance
                      </label>
                      <input
                        id="vf-ins-date"
                        type="date"
                        value={insuranceRenewalDate}
                        onChange={(e) => setInsuranceRenewalDate(e.target.value)}
                        className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3 text-sm text-slate-900 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="vf-vin"
                        className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                      >
                        Numéro de série (VIN)
                      </label>
                      <input
                        id="vf-vin"
                        type="text"
                        maxLength={17}
                        placeholder="17 caractères (carte grise case E)"
                        value={vin}
                        onChange={(e) => setVin(e.target.value.toUpperCase())}
                        className="mt-1.5 h-11 w-full rounded-xl border border-slate-300 bg-white px-3.5 font-mono text-sm tracking-wider text-slate-900 uppercase placeholder:font-sans placeholder:tracking-normal placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="vf-notes"
                      className="block text-sm font-medium text-slate-700 dark:text-slate-300"
                    >
                      Notes personnelles
                    </label>
                    <textarea
                      id="vf-notes"
                      rows={3}
                      placeholder="Référence huile, pression des pneus, garage habituel…"
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-600 focus:outline-none dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
                    />
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Sticky Footer */}
          <div className="shrink-0 border-t border-slate-100 bg-white px-5 py-4 pb-safe sm:px-6 dark:border-slate-800 dark:bg-slate-900">
            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="min-h-[48px] flex-1 rounded-xl border border-slate-200 bg-white px-4 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700 cursor-pointer"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="min-h-[48px] flex-[1.5] rounded-xl bg-slate-900 px-5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 active:scale-[0.98] dark:bg-blue-600 dark:hover:bg-blue-500 cursor-pointer"
              >
                {editingVehicle ? 'Mettre à jour la fiche' : 'Enregistrer le véhicule'}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};
