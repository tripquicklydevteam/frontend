import { create } from 'zustand';

let timer;

export const useToastStore = create((set) => ({
  text: '',
  visible: false,
  show: (text) => {
    clearTimeout(timer);
    set({ text, visible: true });
    timer = setTimeout(() => set({ visible: false }), 2800);
  },
}));

export const toast = (text) => useToastStore.getState().show(text);
