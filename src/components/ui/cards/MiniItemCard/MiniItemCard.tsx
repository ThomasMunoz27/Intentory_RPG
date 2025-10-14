import type { FC, JSX } from 'react'
import type { IItem } from '../../../../types/IItem'
import styles from './MiniItemCard.module.css'
import Swal from 'sweetalert2'
import { db } from '../../../../db/inventoryDB'
import { Beef, Box, Gem, Hammer, ScrollText, Shield, SquarePen, Sword, Trash2 } from 'lucide-react'
import { useStoreItems } from '../../../../store/useStoreItems'
import { useStoreModal } from '../../../../store/useStoreModal'
import { useStoreWeight } from '../../../../store/useStoreWeight'


interface IMiniItemCard{
    item: IItem
}

export const MiniItemCard:FC<IMiniItemCard> = ({item}) => {

    const {deleteItem, removeFromInventory} = useStoreWeight()
  const {openModalEditItem, openModalExtraInfo} = useStoreModal() 
  const {setActiveItem} = useStoreItems()

  const categoryStyles: Record<
	string,
	{ icon: JSX.Element; className: string }
> = {
	Armas: { icon: <Sword />, className: styles.iconArmas },
	Armaduras: { icon: <Shield />, className: styles.iconArmaduras },
	Consumibles: { icon: <Beef />, className: styles.iconConsumibles },
	Valiosos: { icon: <Gem />, className: styles.iconValiosos },
	Herramientas: { icon: <Hammer />, className: styles.iconHerramientas },
	Miscelánea: { icon: <Box />, className: styles.iconMiscelanea }
}

  const handleClick = () => {
    setActiveItem(item)
    openModalEditItem()
  }

  const handleExtraInfo = () => {
    setActiveItem(item)
    openModalExtraInfo()
  }

  const handleIcon = () => {
	const category = item.category
	const { icon, className } = categoryStyles[category] || categoryStyles.Miscelánea
	return <div className={className}>{icon}</div>
}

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
        removeFromInventory(item)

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
                <div className={styles.iconContainer}>
                    {handleIcon()}
                    <span className={styles.multiplyItem}>x{item.amount}</span>
                </div>
                <div className={styles.titleContainer}>
                    <div className={styles.itemTitle}>
                        <h4 className={styles.itemName}>{item.name}</h4>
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

                            
                            <p className={styles.unitData}>Unit: {item.weight} kg, {item.value} mo</p>
                            </div>)}
                    </div>

                </div>
            </div>

            <div className={styles.rightCard}>
              {item.extraInfo && 
                (<div  className={styles.optionContainer} onClick={handleExtraInfo}>
                    <ScrollText className={styles.pergamino}></ScrollText>
                </div>)
                }
                
                <div  className={styles.optionContainer} onClick={handleClick}>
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
