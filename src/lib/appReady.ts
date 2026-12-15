"use client";

import { useSyncExternalStore } from "react";

export const APP_READY_EVENT = "narmin:app-ready";

let ready = false;

/** Called by the loader once its exit animation has finished. */
export function markAppReady() {
  if (ready) return;
  ready = true;
  window.dispatchEvent(new Event(APP_READY_EVENT));
}

function subscribe(onChange: () => void) {
  window.addEventListener(APP_READY_EVENT, onChange);
  return () => window.removeEventListener(APP_READY_EVENT, onChange);
}

/**
 * True once the loader is out of the way — gates the hero intro.
 *
 * Modelled as an external store rather than effect-driven state: the value
 * lives outside React, so the server always renders `false` and the client
 * picks up the real value without a cascading render.
 */
export function useAppReady(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => ready,
    () => false,
  );
}
