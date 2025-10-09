import { useEffect, useState } from 'react'
import styles from './InventorySection.module.css'
import type { IItem } from '../../../types/IItem'
import { db } from '../../../db/inventoryDB'
import { ItemCard } from '../cards/ItemCard/ItemCard'
import { Coins, Package } from 'lucide-react'
import { useStoreWeight } from '../../../store/useStoreWeight'

export const InventorySection = () => {

    const {actualMoney, cantItems, actualWeight, updateTrigger} = useStoreWeight()

    const [itemsDB, setItemsDB] = useState<IItem[]>([])

    const [search, setSearch] = useState("")
    const [searchSugestions, setSearchSugestions] = useState<IItem[]>([])


    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        const {value} = e.target
        setSearch(value)

        if(value.trim().length > 0){
            const filteredItems = itemsDB.filter(item =>
                item.name.toLocaleLowerCase().includes(value.toLocaleLowerCase())
            ).slice(0, 10)
            setSearchSugestions(filteredItems)
        }else{
            setSearchSugestions([])
        }
    }


    useEffect(() => {
        db.items.toArray().then(setItemsDB)

        console.log(`Oro: ${actualMoney} otro: ${cantItems}`)
    }, [cantItems, actualMoney, actualWeight, updateTrigger])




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
        
                <div className={styles.searchBarContainer}>
                    <input className={styles.searchBar} type="text" placeholder='Busque un item' value={search} onChange={handleSearch} id="" />
                </div>
                
                {search ? 
                (<div className={styles.itemsCardsContainer}>
                    {searchSugestions.map(item => (
                        <ItemCard key={item.id} item={item}></ItemCard>
                    ))}
                </div>)
                :

                (<div className={styles.itemsCardsContainer}>

                    {itemsDB.map(item => (
                        <ItemCard key={item.id} item={item}></ItemCard>
                    ))}
                </div>)}

                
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
