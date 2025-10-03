import { useEffect, useState } from 'react'
import styles from './InventorySection.module.css'
import type { IItem } from '../../../types/IItem'
import { db } from '../../../db/inventoryDB'
import { ItemCard } from '../cards/ItemCard/ItemCard'
import { Coins, Package } from 'lucide-react'
import { useStoreWeight } from '../../../store/useStoreWeight'

export const InventorySection = () => {

    const {actualMoney, cantItems} = useStoreWeight()

    const [itemsDB, setItemsDB] = useState<IItem[]>([])

    useEffect(() => {
        db.items.toArray().then(setItemsDB)

        console.log(`Oro: ${actualMoney} otro: ${cantItems}`)
    }, [cantItems])

  return (
    <>
        <div className={styles.inventorySectionContainer}>
            {itemsDB[0] ? 
            (<>
                <div  className={styles.headerSectionContainer}>
                        <div className={styles.titleSection}>
                            <Package></Package>
        
                            <h3>Inventario</h3>
                        </div>
        
                        <div className={styles.totalMoney}>
                            <Coins></Coins>
                            <p>{actualMoney} mo</p>
                        </div>
                </div>
        
                <div>
                    aca iria la barra de busqueda
                </div>
                
                <div className={styles.itemsCardsContainer}>

                    {itemsDB.map(item => (
                        <ItemCard key={item.id} item={item}></ItemCard>
                    ))}
                </div>
            </>)

            :
            (<div className={styles.emptyInventoryContainer}>
                <Package className={styles.emptyPackage}></Package>
                <p>No hay objetos en tu Inventario</p>
                <p>Agrega tu primer objeto usando el formulario de arriba</p>
            </div>)
            
            }
                
        </div>
    </>
  )
}
