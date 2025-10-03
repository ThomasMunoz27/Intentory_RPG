import type { FC } from 'react'
import type { IItem } from '../../../../types/IItem'
import styles from './ItemCard.module.css'
import { SquarePen, Trash2 } from 'lucide-react'
import Swal from 'sweetalert2'
import { db } from '../../../../db/inventoryDB'
import { useStoreWeight } from '../../../../store/useStoreWeight'
import { useStoreModal } from '../../../../store/useStoreModal'

interface IItemCard {
    item: IItem
}

export const ItemCard:FC<IItemCard> = ({item}) => {

  const {deleteItem, updateActualMoney, updateActualWeight} = useStoreWeight()
  const {openModalEditItem} = useStoreModal() 


  const handleDelete = () => {
    const swalWithBootstrapButtons = Swal.mixin({
      customClass: {
        confirmButton: "btn btn-success btn-swal-confirm",
        cancelButton: "btn btn-danger btn-swal-cancel"
      },
      buttonsStyling: false
    });
    swalWithBootstrapButtons.fire({
      title: "¿Estas segur@?",
      text: "Esta acción no se puede revertir!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Si, me robaron 😥",
      cancelButtonText: "Nonono, fue sin querer!",
      reverseButtons: true
    }).then(async(result) => {
      if (result.isConfirmed) {

        //logica de la app
        await db.items.delete(item.id!)
        deleteItem()
        updateActualMoney(-1*(item.value*item.amount))
        updateActualWeight(-1*(item.weight*item.amount))

        swalWithBootstrapButtons.fire({
          title: "Eliminado!",
          text: `Tu "${item.name}" ya no forma parte de tu inventario`,
          icon: "success"
        });
      } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
      ) {


        swalWithBootstrapButtons.fire({
          title: "Cancelado",
          text: `Tu "${item.name}" está seguro`,
          icon: "error"
        });
      }
    });
  }

  return (
    <>
        <div className={styles.itemCardContainer}>
            <div className={styles.leftCard}>

                <div className={styles.itemTitle}>
                  <h4>{item.name}</h4>
                  <span className={styles.multiplyItem}>x{item.amount}</span>
                </div>

                <div className={styles.itemData}>
                    {item.amount == 1 
                    ? (
                    <div className={styles.textData}>
                      <p>Peso: {item.weight} kg</p>
                      <p> Valor: {item.value} mo</p>
                    </div>)
                    : (
                    <div className={styles.textData}>
                      <p>Peso: {item.weight * item.amount} kg</p>
                      <p> Valor: {item.value * item.amount} mo</p>

                      <span>•</span>
                      <p>Unit: {item.weight} kg, {item.value} mo</p>
                    </div>)}
                </div>
            </div>

            <div className={styles.rightCard}>
                <div  className={styles.optionContainer} onClick={openModalEditItem}>
                      <SquarePen></SquarePen>
                </div>
                <div  className={styles.optionContainer} onClick={handleDelete}>
                      <Trash2 className={styles.trash}></Trash2>
                </div>
            </div>



        </div>
    </>
  )
}
