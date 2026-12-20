import { create } from 'zustand';

export const useBookingStore = create((set) => ({
  booking: null,
  travellers: [],
  selectedPackage: null,
  setPackage: (selectedPackage) => set({ selectedPackage }),
  setTravellers: (travellers) => set({ travellers }),
  setBooking: (booking) => set({ booking }),
  resetBooking: () => set({ booking: null, travellers: [], selectedPackage: null }),
}));
