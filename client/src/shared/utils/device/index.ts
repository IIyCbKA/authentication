import { DEVICE_ID_KEY } from "./constants";
import type { DeviceInfo } from "./types";

export const getOrCreateDeviceID = (): string | undefined => {
  try {
    const stored = localStorage.getItem(DEVICE_ID_KEY);
    if (stored) return stored;

    const id = crypto.randomUUID();
    localStorage.setItem(DEVICE_ID_KEY, id);
    return id;
  } catch {
    // Device metadata is optional when the browser blocks persistent storage
    return undefined;
  }
};

export const formatScreen: () => string | null = (): string | null => {
  const w = Number(screen.width || 0);
  const h = Number(screen.height || 0);

  if (!w || !h) return null;
  return `${Math.trunc(w)}x${Math.trunc(h)}`;
};

export const collectDeviceInfo = (): DeviceInfo | undefined => {
  const deviceID = getOrCreateDeviceID();
  if (!deviceID) return undefined;

  return {
    deviceID,
    userAgent: navigator.userAgent ?? null,
    language: navigator.language ?? null,
    screen: formatScreen(),
    logicalProcessors: navigator.hardwareConcurrency ?? null,
    approxMemory: (navigator as any).deviceMemory ?? null,
    cookiesEnabled: navigator.cookieEnabled ?? null,
    platform: (navigator as any).platform ?? null,
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone ?? null,
  };
};
