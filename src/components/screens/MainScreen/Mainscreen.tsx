import { AddItemSection } from "../../ui/AddItemSection/AddItemSection"
import { Header } from "../../ui/Header/Header"
import { InventorySection } from "../../ui/InventorySection/InventorySection"
import { Weightseccion } from "../../ui/WeightSeccion/Weightseccion"
import  styles from "./Mainscreen.module.css"

export const Mainscreen = () => {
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
    
    </>
  )
}
