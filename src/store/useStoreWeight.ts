import { create } from "zustand"
import type { IItem } from "../types/IItem"
import { persist } from "zustand/middleware"

interface IUseStoreWeight {
    maxWeight: number,
    setMaxWeight: (newMaxWeight: number) => void

    actualWeight: number,
    
    actualMoney: number,

    resetValues: () => void
    
    updateInventory: (newItem: IItem, oldItem?: IItem) => void

    removeFromInventory: (itemToErase: IItem) => void

    cantItems: number
    addItem: () => void
    deleteItem: () => void


    updateTrigger: boolean
    triggerUpdate: () => void
}


export const useStoreWeight = create<IUseStoreWeight>()(
    persist(
        (set) => ({
        maxWeight: 100,
        actualWeight: 0,
        actualMoney: 0,
        cantItems: 0,
        updateTrigger: false,

        resetValues: () => set({actualWeight: 0, actualMoney: 0}),

        setMaxWeight: (newMaxWeight) => set({maxWeight: newMaxWeight}),

        updateInventory: (newItem, oldItem) => {
        // Calculamos la diferencia
            const deltaWeight = oldItem 
                ? (newItem.weight * newItem.amount) - (oldItem.weight * oldItem.amount)
                : (newItem.weight * newItem.amount);

            const deltaMoney = oldItem
                ? (newItem.value * newItem.amount) - (oldItem.value * oldItem.amount)
                : (newItem.value * newItem.amount);
            
            set(state => ({
                actualWeight: state.actualWeight + deltaWeight,
                actualMoney:  state.actualMoney  + deltaMoney
            }))
        },

        removeFromInventory: (item) => {
        const deltaWeight = -(item.weight * item.amount);
        const deltaMoney  = -(item.value * item.amount);

        set(state => ({
            actualWeight: state.actualWeight + deltaWeight,
            actualMoney:  state.actualMoney + deltaMoney
        }));
        },

        addItem: () => set((state) => ({
            cantItems: state.cantItems + 1
        })),

        deleteItem: () => set((state) => ({
            cantItems: Math.max(state.cantItems - 1, 0)
        })),


        triggerUpdate: () => set((state) => ({
            updateTrigger: !state.updateTrigger
        }))
    }),
    {
        name: "inventory-storage"
    }
    )
)