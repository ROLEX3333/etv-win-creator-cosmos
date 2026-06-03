'use client'
import { create } from 'zustand'

export const useScrollStore = create((set) => ({
  progress: 0,           // global 0..1
  section: 0,            // 0..6
  setProgress: (p) => set({ progress: p }),
  setSection: (s) => set({ section: s }),
}))
