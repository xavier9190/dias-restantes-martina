import { DEFAULT_TARGET_DATE } from './lib/countdown';

export const TARGET_DATE =
  import.meta.env.VITE_TARGET_DATE?.trim() || DEFAULT_TARGET_DATE;

export const VAPID_PUBLIC_KEY =
  import.meta.env.VITE_VAPID_PUBLIC_KEY?.trim() || '';
