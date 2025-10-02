import { useEffect, useState } from 'react'
import styles from './InventorySection.module.css'
import type { IItem } from '../../../types/IItem'
import { db } from '../../../db/inventoryDB'
import { ItemCard } from '../cards/ItemCard/ItemCard'
import { Coins, Package } from 'lucide-react'

export const InventorySection = () => {

    const [itemsDB, setItemsDB] = useState<IItem[]>([])

    useEffect(() => {
        db.items.toArray().then(setItemsDB)
    }, [])

  return (
    <>
        <div>

            <div  className={styles.headerSectionContainer}>
                <div className={styles.titleSection}>
                    <Package></Package>

                    <h3>Inventario</h3>
                </div>

                <div className={styles.totalMoney}>
                    <Coins></Coins>
                    <p>0 mo</p>
                </div>
            </div>

            
            {itemsDB.map(item => (
                <ItemCard item={item}></ItemCard>
            ))}
        </div>
    </>
  )
}
