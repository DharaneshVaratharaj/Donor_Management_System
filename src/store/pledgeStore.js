import create from "zustand";

// Simple offline pledge store using Zustand. For reliable persistence, combine with IndexedDB.
export const usePledgeStore = create((set) => ({
  queued: [],
  addPledge: (p) => set((s) => ({ queued: [p, ...s.queued] })),
  clear: () => set({ queued: [] }),
}));
