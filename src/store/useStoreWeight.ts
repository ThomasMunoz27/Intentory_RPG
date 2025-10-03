import { create } from "zustand"

interface IUseStoreWeight {
    maxWeight: number,
    setMaxWeight: (newMaxWeight: number) => void

    actualWeight: number,
    updateActualWeight:(alterWeight: number) => void

    actualMoney: number
    updateActualMoney: (alterMoney: number) => void

    cantItems: number
    addItem: () => void
    deleteItem: () => void
}


export const useStoreWeight = create<IUseStoreWeight>((set) => ({
    maxWeight: 100,
    actualWeight: 0,
    actualMoney: 0,
    cantItems: 0,

    setMaxWeight: (newMaxWeight) => set({maxWeight: newMaxWeight}),

    updateActualWeight: (alterWeight) =>  set((state) => ({
        actualWeight: state.actualWeight + alterWeight
    })),

    updateActualMoney: (alterMoney) => set ((state) => ({
        actualMoney: state.actualMoney + alterMoney
    })),

    addItem: () => set((state) => ({
        cantItems: state.cantItems + 1
    })),

    deleteItem: () => set((state) => ({
        cantItems: Math.max(state.cantItems - 1, 0)
    }))
})
)