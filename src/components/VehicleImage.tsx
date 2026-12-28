import React, { useEffect, useState } from 'react';
import { Bike, Car, Truck } from 'lucide-react';
import { VehicleType } from '../types/fleet';
import { getVehicleDefaultImage } from '../utils/fleetLogic';
import {
  getCachedRecoloredUrl,
  isFactoryColorMatch,
  recolorStudioCarImage,
} from '../utils/recolorCarImage';

interface VehicleImageProps {
  src?: string;
  alt: string;
  type: VehicleType;
  className?: string;
  tintHex?: string;
  applyTint?: boolean;
}

export const VehicleImage: React.FC<VehicleImageProps> = ({
  src,
  alt,
  type,
  className = 'h-full w-full object-cover',
  tintHex,
  applyTint = false,
}) => {
  const baseSrc = src || getVehicleDefaultImage(type);
  const canRecolor = Boolean(
    applyTint &&
      tintHex &&
      baseSrc &&
      !baseSrc.startsWith('data:image/') &&
      !isFactoryColorMatch(baseSrc, tintHex)
  );

  const [failed, setFailed] = useState(false);
  const [renderedSrc, setRenderedSrc] = useState<string>(() => {
    if (canRecolor && tintHex) {
      return getCachedRecoloredUrl(baseSrc, tintHex) || baseSrc;
    }
    return baseSrc;
  });

  useEffect(() => {
    setFailed(false);
    if (!canRecolor || !tintHex) {
      setRenderedSrc(baseSrc);
      return;
    }

    const cached = getCachedRecoloredUrl(baseSrc, tintHex);
    if (cached) {
      setRenderedSrc(cached);
      return;
    }

    let cancelled = false;
    recolorStudioCarImage(baseSrc, tintHex)
      .then((recolored) => {
        if (!cancelled) setRenderedSrc(recolored);
      })
      .catch(() => {
        if (!cancelled) setRenderedSrc(baseSrc);
      });

    return () => {
      cancelled = true;
    };
  }, [baseSrc, tintHex, canRecolor]);

  if (failed || !renderedSrc) {
    const Icon = type === 'moto' ? Bike : type === 'utilitaire' ? Truck : Car;
    return (
      <div className="flex h-full w-full items-center justify-center bg-slate-100 text-slate-400 dark:bg-slate-800/80 dark:text-slate-500">
        <Icon className="h-12 w-12 stroke-[1.5]" />
      </div>
    );
  }

  return (
    <img
      src={renderedSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`${className} transition-opacity duration-150`}
    />
  );
};
