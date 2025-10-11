import { Shield, Swords } from "lucide-react"
import styles from "./Header.module.css"
import { db } from "../../../db/inventoryDB"
import { swalError } from "../../../utils/swalError"
import type React from "react"
import type { IItem } from "../../../types/IItem"
import { swalSucces } from "../../../utils/swalSucces"
import { useStoreWeight } from "../../../store/useStoreWeight"

export const Header = () => {

  const {resetValues, updateInventory} = useStoreWeight()


  const handleExport = async () => {
    try{
      const items = await db.items.toArray()
      const dataStr = JSON.stringify(items, null, 2)
      const blob = new Blob([dataStr], {type: "application/json"})
      const url = URL.createObjectURL(blob)

      const a = document.createElement("a")
      a.href = url
      a.download = "inventario.json"
      a.click()
      URL.revokeObjectURL(url)
    }catch(error){
      swalError("Error", "No se pudo exportar el inventario")
      console.log("error al exportar", error)
    }
  }

  const importDB = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if(!file) return

    const text = await file.text()

    try{
      const items: IItem[] = JSON.parse(text)
      resetValues()
      await db.items.clear()

      for (const item of items){
        
        await db.items.put(item)

        updateInventory(item)
      }

      swalSucces("Inventario importado", "Se ha importado el inventario correctamente")
    }catch(err){
      console.log("error al importar", err)
      swalError("Archivo inválido")
    }
  }


  return (
    <header className={styles.headerContainer}>
      <div className={styles.titleContainer}>
        <div className={styles.headerTitleContainer}>
            <Shield className={styles.headerIcon}></Shield>
            <h2 className={styles.headerTitle}>
                Inventario RPG
            </h2>
            <Swords className={styles.headerIcon}></Swords>
        </div>
        <p className={styles.headerSubTitle}>
            Gestiona el inventario de tu personaje de rol
        </p>
      </div>
      <div className={styles.buttonsContainer}>
          <div>
            <label htmlFor="fileInput" className={styles.dataTransButton}>Importar Datos</label>
            <input type="file" accept="application/json" onChange={importDB} className={styles.hiddenInput} id="fileInput"/>
          </div>
          
          <button onClick={handleExport} className={styles.dataTransButton}>Exportar Datos</button>
      </div>
    </header>

  )
}
