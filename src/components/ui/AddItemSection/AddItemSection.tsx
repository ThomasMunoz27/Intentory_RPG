import { Plus } from 'lucide-react'
import styles from './AddItemSection.module.css'
import React, { useState } from 'react'
import { db } from '../../../db/inventoryDB'
import Swal from 'sweetalert2'
import { useStoreWeight } from '../../../store/useStoreWeight'
import { CustomSelect } from '../CustomSelect/CustomSelect'

export const AddItemSection = () => {

    const {addItem, updateInventory} = useStoreWeight()

    const [formValues,  setFormValues]=  useState({
        name:"",
        amount: "1",
        weight: "",
        value: "",
        extraInfo: "",
        category: "Miscelánea"
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement >) => {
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
        await db.items.add(itemCreated)

        updateInventory(itemCreated)
        addItem()

        //Aviso  de exito
        Swal.fire({
            title: "Objeto Guardado",
            text: `${formValues.name}, directo al inventario!`,
            icon: "success"
        });

        //reseteo de valores
        setFormValues({
            name:"",
            amount: "1",
            weight: "",
            value: "",
            extraInfo: "",
            category: "Miscelánea"
        })
    }

  return (
    <>
    <div className={styles.addItemContainer}>
        <div className={styles.addItemTitleContainer}>
            <Plus></Plus>
            <h3 className={styles.titleText}>Agregar Objeto</h3>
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
	]}
/>


            <div className={styles.textAreaContainer}>
                <label htmlFor="">Informacion Extra</label>
                <textarea onChange={handleChange} name="extraInfo" value={formValues.extraInfo} placeholder='Ej: Aplica veneno al cortar. 
Conseguido en masmorra 1' id=""></textarea>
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
