import { X } from 'lucide-react'
import styles from './ModalSetMaxWeight.module.css'
import { useState } from 'react'
import { useStoreWeight } from '../../../../store/useStoreWeight'
import { useStoreModal } from '../../../../store/useStoreModal'

export const ModalSetMaxWeight = () => {

  const {setMaxWeight} = useStoreWeight()
  const {closeModalSetWeight} = useStoreModal()
  
  const [formValues, setFormValues] = useState({
    weight: "" 
  })

  const handleChange= (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormValues({...formValues, [e.target.name]: e.target.value})
  }

  const handleSubmit = (e: React.FormEvent)=> {
    e.preventDefault()

    const newWeight = Number(formValues.weight)
    if (!isNaN(newWeight) && newWeight > 0) {
      setMaxWeight(newWeight)
      closeModalSetWeight()
    }
  }

  return (
    <>
        <div className={styles.modalSetMaxWeightContainer}>
            <div className={styles.titleModal}>
                <h3>Configurar Peso Máximo</h3>
                <X onClick={closeModalSetWeight}></X>
            </div>
            <p>Peso Máximo (kg)</p>

            <form action="" onSubmit={handleSubmit} className={styles.formContainer} >
                <input className={styles.inputForm} 
                onChange={handleChange} 
                name='weight' 
                value={formValues.weight} 
                type="number" 
                placeholder='Ej: 150'/>

                <button className={styles.submitButton} type="submit">
                    Guardar
                </button>
            </form>
        </div>
    </>
  )
}
