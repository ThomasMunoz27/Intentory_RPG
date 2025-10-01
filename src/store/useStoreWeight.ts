import { create } from "zustand"

interface IUseStoreWeight {
    maxWeight: number,
    setMaxWeight: (newMaxWeight: number) => void

    actualWeight: number,
    updateActualWeight:(alterWeight: number) => void
}


export const useStoreWeight = create<IUseStoreWeight>((set) => ({
    maxWeight: 100,
    actualWeight: 90,

    setMaxWeight: (newMaxWeight) => set({maxWeight: newMaxWeight}),

    updateActualWeight: (alterWeight) =>  set((state) => ({
        actualWeight: state.actualWeight + alterWeight
    }))

})
)