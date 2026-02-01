import { create } from 'zustand';

interface ScrollState {
  currentScene: number;
  scrollProgress: number; // 0 to 1
  isLocked: boolean;
  setScrollProgress: (progress: number) => void;
  setScene: (index: number) => void;
  setLocked: (status: boolean) => void;
}

export const useScrollStore = create<ScrollState>((set) => ({
  currentScene: 0,
  scrollProgress: 0,
  isLocked: false,
  setScrollProgress: (progress: number) => set({ scrollProgress: progress }),
  setScene: (index) => set({ currentScene: index }),
  setLocked: (status) => set({ isLocked: status }),
}));
