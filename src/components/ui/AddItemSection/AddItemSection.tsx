import { Plus } from 'lucide-react'
import styles from './AddItemSection.module.css'

export const AddItemSection = () => {
  return (
    <>
    <div className={styles.addItemContainer}>
        <div className={styles.addItemTitleContainer}>
            <Plus></Plus>
            <h3 className={styles.titleText}>Agregar Objeto</h3>
        </div>
        
        <form action="" className={styles.formContainer}>
            <div className={styles.inputsGridContainer}>
                <div className={styles.inputContainer}>
                    <label htmlFor="">Nombre del Objeto</label>
                    <input type="text" name="" id="" />
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor="">Cantidad</label>
                    <input type="text" name="" id="" />
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor="">Peso (kg)</label>
                    <input type="text" name="" id="" />
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor="">Valor (mo)</label>
                    <input type="text" name="" id="" />
                </div>
            </div>
            <button className={styles.buttonSubmit} type="submit">
                <Plus></Plus>
                Agregar al inventario
            </button>
        </form>
    </div>
    </>
  )
}
