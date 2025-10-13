import { Save, X } from 'lucide-react'
import styles from './ModalEditItem.module.css'
import { useState } from 'react'
import { useStoreItems } from '../../../../store/useStoreItems'
import Swal from 'sweetalert2'
import { db } from '../../../../db/inventoryDB'
import { useStoreWeight } from '../../../../store/useStoreWeight'
import { useStoreModal } from '../../../../store/useStoreModal'
import { CustomSelect } from '../../CustomSelect/CustomSelect'

export const ModalEditItem = () => {

    const {updateInventory, triggerUpdate} = useStoreWeight()
    const {activeItem} = useStoreItems()
    const {closeModalEditItem} = useStoreModal()


    const [formValues, setFormValues] = useState({
        id: activeItem.id,
        name: activeItem.name,
        weight: String(activeItem.weight ?? ""),
        amount: String(activeItem.amount ?? ""),
        value: String(activeItem.value ?? ""),
        extraInfo: activeItem.extraInfo,
        category: activeItem.category ?? "Miscelánea"
    })

        const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
            const {name, value} = e.target
    
            setFormValues({...formValues, 
                [name]: value})
        }

            const handleSubmit =  async (e: React.FormEvent) =>  {
                e.preventDefault()
        
                const itemCreated = {
                name: formValues.name,
                weight: parseFloat(formValues.weight) || 0,
                amount: parseInt(formValues.amount) || 1,
                value: parseFloat(formValues.value) || 0,
                extraInfo: formValues.extraInfo,
                category: formValues.category
                }
                
                //Guardar enla DB local
                await db.items.update(activeItem.id!, itemCreated)
        
                updateInventory(itemCreated, activeItem)
                triggerUpdate()
                
                closeModalEditItem()
        
                //Aviso  de exito
                Swal.fire({
                    title: "Objeto Actualizado",
                    text: `${activeItem.name}, fue actualizado!`,
                    icon: "success"
                });
        
            }

  return (
    <>
        <div className={styles.modalEditItemContainer}>

            <div className={styles.titleContainer}>
                <h3>Editar Objeto</h3>
                <X className={styles.closeCross} onClick={closeModalEditItem}></X>
            </div>
            
            <form action="" className={styles.formContainer}  onSubmit={handleSubmit}>
            <div className={styles.inputsGridContainer}>
                <div className={styles.inputContainer}>
                    <label htmlFor="">Nombre del Objeto</label>
                    <input onChange={handleChange} required type="text" name="name" id=""  placeholder='Ej: Espada larga +1' value={formValues.name}/>
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor="">Cantidad</label>
                    <input onChange={handleChange} type="number" name="amount" id="" placeholder='1' value={formValues.amount}/>
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor="">Peso (kg)</label>
                    <input onChange={handleChange} type="number" name="weight" id=""  placeholder='0.0' step="any" value={formValues.weight}/>
                </div>

                <div className={styles.inputContainer}>
                    <label htmlFor="">Valor (mo)</label>
                    <input onChange={handleChange} type="number" name="value" id="" placeholder='0.00' step="any" value={formValues.value}/>
                </div>
            </div>

            <CustomSelect
                title='Categoria'
                name="category"
                value={formValues.category}
                onChange={handleChange}
                options={[
                    { value: "Miscelánea", label: "Miscelánea" },
                    { value: "Armas", label: "Armas" },
                    { value: "Armaduras", label: "Armaduras" },
                    { value: "Consumibles", label: "Consumibles" },
                    { value: "Valiosos", label: "Valiosos" },
                    { value: "Herramientas", label: "Herramientas" },
            ]}/>

            <div className={styles.textAreaContainer}>
                <label htmlFor="">Informacion Extra</label>
                <textarea onChange={handleChange} name="extraInfo" value={formValues.extraInfo} placeholder='No se ha añadido informacion extra' id=""></textarea>
            </div>
            <button className={styles.buttonSubmit} type="submit">
                <Save></Save>
                Guardar Cambios
            </button>
        </form>

        </div>
    </>
  )
}
