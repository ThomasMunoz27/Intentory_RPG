import { create } from "zustand"
import type { IItem } from "../types/IItem"

interface IUseStoreItems{
    activeItem: IItem

    setActiveItem: (item: IItem) => void
}

export const useStoreItems = create<IUseStoreItems> ((set) => ({

    activeItem:{
        id: undefined,
        name: "",
        weight: 0,
        amount: 0,
        value: 0,
        extraInfo: "",
        category: "Miscelánea"
        },
    

    setActiveItem: (item) => set({activeItem: item}) 
}))