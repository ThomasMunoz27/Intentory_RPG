import { create } from "zustand"

interface IUseStoreModal{

    modalSetWeight: boolean

    openModalSetWeight: () => void
    closeModalSetWeight: () => void

}

export const useStoreModal = create<IUseStoreModal> ((set)=> ({
    modalSetWeight:false,

    openModalSetWeight: () => set({modalSetWeight:true}),
    closeModalSetWeight:() => set({modalSetWeight:false})
}))