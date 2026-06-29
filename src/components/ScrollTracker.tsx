'use client';

import { useScrollTracking } from '@/lib/analytics';

/** Client-side scroll tracking component — wraps analytics hook */
export default function ScrollTracker() {
  useScrollTracking();
  return null;
}
