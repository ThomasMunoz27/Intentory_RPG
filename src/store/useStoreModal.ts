import { create } from "zustand"

interface IUseStoreModal{

    modalSetWeight: boolean

    openModalSetWeight: () => void
    closeModalSetWeight: () => void


    modalEditItem: boolean

    openModalEditItem: () => void
    closeModalEditItem: () => void
}

export const useStoreModal = create<IUseStoreModal> ((set)=> ({
    modalSetWeight:false,

    openModalSetWeight: () => set({modalSetWeight:true}),
    closeModalSetWeight:() => set({modalSetWeight:false}),


    modalEditItem:false,

    openModalEditItem: () => set({modalEditItem:true}),
    closeModalEditItem: () => set ({modalEditItem:false})
}))