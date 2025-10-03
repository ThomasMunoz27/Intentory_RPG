import { useStoreModal } from "../../../store/useStoreModal"
import { AddItemSection } from "../../ui/AddItemSection/AddItemSection"
import { Header } from "../../ui/Header/Header"
import { InventorySection } from "../../ui/InventorySection/InventorySection"
import { ModalSetMaxWeight } from "../../ui/modals/modalSetMaxWeight/ModalSetMaxWeight"
import { Weightseccion } from "../../ui/WeightSeccion/Weightseccion"
import  styles from "./Mainscreen.module.css"

export const Mainscreen = () => {

  const {modalSetWeight, modalEditItem, closeModalEditItem, closeModalSetWeight} = useStoreModal()

  return (
    <>
      <div className={styles.mainContainer}>
        <Header></Header>
        <Weightseccion></Weightseccion>
        <div className={styles.separator}></div>
        <AddItemSection></AddItemSection>
        <div className={styles.separator}></div>
        <InventorySection></InventorySection>

      </div>
    
      {modalSetWeight && (
        <>
          <div className={styles.modalBackdrop} onClick={closeModalSetWeight}>
          </div>
            <ModalSetMaxWeight></ModalSetMaxWeight>
        </>
      )}

      {modalEditItem && (
        <>
          <div className={styles.modalBackdrop} onClick={closeModalEditItem}>
          </div>
            
        </>
      )}
    </>
  )
}
