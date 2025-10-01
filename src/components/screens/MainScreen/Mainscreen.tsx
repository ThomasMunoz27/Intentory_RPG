import { Header } from "../../ui/Header/Header"
import { Weightseccion } from "../../ui/WeightSeccion/Weightseccion"
import  styles from "./Mainscreen.module.css"

export const Mainscreen = () => {
  return (
    <>
      <div className={styles.mainContainer}>
        <Header></Header>
        <Weightseccion></Weightseccion>
      </div>
    
    </>
  )
}
