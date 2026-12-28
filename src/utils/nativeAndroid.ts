import { Capacitor } from '@capacitor/core';
import { App as CapApp } from '@capacitor/app';
import { StatusBar, Style } from '@capacitor/status-bar';

export function isNativeAndroid(): boolean {
  try {
    return Capacitor.isNativePlatform() && Capacitor.getPlatform() === 'android';
  } catch {
    return false;
  }
}

export function isNativeApp(): boolean {
  try {
    return Capacitor.isNativePlatform();
  } catch {
    return false;
  }
}

export async function syncNativeStatusBar(theme: 'light' | 'dark'): Promise<void> {
  if (!isNativeAndroid()) return;
  try {
    await StatusBar.setOverlaysWebView({ overlay: false });
    await StatusBar.setBackgroundColor({
      color: theme === 'dark' ? '#0B0F17' : '#F4F6F9',
    });
    // Style.Dark = light icons for dark backgrounds; Style.Light = dark icons for light backgrounds.
    await StatusBar.setStyle({
      style: theme === 'dark' ? Style.Dark : Style.Light,
    });
  } catch {
    // Ignore when running outside a native Capacitor bridge
  }
}

/**
 * Registers the Android hardware back button.
 * The callback should return true if it handled the back action (e.g., closed a modal
 * or navigated back to the root tab), or false to let Android minimize/exit the app.
 */
export function registerAndroidBackButton(onBack: () => boolean): () => void {
  if (!isNativeAndroid()) return () => {};

  let disposed = false;
  let removeHandle: (() => void) | undefined;

  CapApp.addListener('backButton', () => {
    const handled = onBack();
    if (!handled) {
      void CapApp.exitApp();
    }
  })
    .then((handle) => {
      if (disposed) {
        void handle.remove();
      } else {
        removeHandle = () => {
          void handle.remove();
        };
      }
    })
    .catch(() => {
      // Ignore if native plugin is unavailable
    });

  return () => {
    disposed = true;
    removeHandle?.();
  };
}

/**
 * Exports a text file (JSON, CSV) reliably across Desktop browsers and Android WebView.
 * On Android/mobile browsers supporting Web Share Level 2, opens the native share sheet
 * so users can save to Drive/Files/WhatsApp without silent WebView download failures.
 */
export async function shareOrDownloadFile(
  filename: string,
  content: string,
  mimeType: string
): Promise<'shared' | 'downloaded' | 'cancelled'> {
  if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
    try {
      const file = new File([content], filename, { type: mimeType });
      if (typeof navigator.canShare === 'function' && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: filename,
        });
        return 'shared';
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        return 'cancelled';
      }
      // Fall through to standard anchor download
    }
  }

  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  return 'downloaded';
}
