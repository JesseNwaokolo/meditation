import { create } from "zustand";

interface SelectedState {
  selectedItems: string[] | null;
  setSelectedItem: (selected: string) => void;
  seenSleep: boolean;
  setSeenSleep: () => void;
}

export const useSelectedStore = create<SelectedState>((set, get) => ({
  selectedItems: null,
  seenSleep: false,
  setSeenSleep: () => set({ seenSleep: true }),
  setSelectedItem: (selected: string) => {
    const selectedArray = get().selectedItems;
    if (!selectedArray) return set({ selectedItems: [selected] });
    if (selectedArray.includes(selected)) {
      return set({
        selectedItems: selectedArray.filter((item) => item !== selected),
      });
    } else {
      set({ selectedItems: [...selectedArray, selected] });
    }
  },
}));
