// src/store/useInquiryStore.ts
'use client';

import { useSyncExternalStore } from 'react';

interface InquiryState {
  isOpen: boolean;
  open: () => void;
  close: () => void;
}

let isOpenState = false;
const listeners = new Set<() => void>();

function notify() {
  listeners.forEach((fn) => fn());
}

const open = () => {
  if (!isOpenState) {
    isOpenState = true;
    notify();
  }
};

const close = () => {
  if (isOpenState) {
    isOpenState = false;
    notify();
  }
};

const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => listeners.delete(listener);
};

let snapshot: InquiryState = { isOpen: false, open, close };

function getSnapshot(): InquiryState {
  if (snapshot.isOpen !== isOpenState) {
    snapshot = { isOpen: isOpenState, open, close };
  }
  return snapshot;
}

/**
 * Zero-dependency React 19 external store (identical API to previous zustand store, saves zustand runtime on first paint, T26).
 */
export function useInquiryStore<T>(selector: (state: InquiryState) => T): T {
  const state = useSyncExternalStore(subscribe, getSnapshot, getSnapshot);
  return selector(state);
}
