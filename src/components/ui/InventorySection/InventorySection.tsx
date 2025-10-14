import React, { useEffect, useState } from 'react'
import styles from './InventorySection.module.css'
import type { IItem } from '../../../types/IItem'
import { db } from '../../../db/inventoryDB'
import { ItemCard } from '../cards/ItemCard/ItemCard'
import { Coins, Funnel, LayoutGrid, LayoutList, Package } from 'lucide-react'
import { useStoreWeight } from '../../../store/useStoreWeight'
import { CustomSelect } from '../CustomSelect/CustomSelect'
import { MiniItemCard } from '../cards/MiniItemCard/MiniItemCard'

export const InventorySection = () => {

    const {actualMoney, cantItems, actualWeight, updateTrigger} = useStoreWeight()

    const [itemsDB, setItemsDB] = useState<IItem[]>([])

    const [search, setSearch] = useState("")
    const [searchSugestions, setSearchSugestions] = useState<IItem[]>([])

    const [categorySelected, setCategorySelected] = useState("")
    const [isGridView, setIsGridView] = useState(false)
    

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        setSearch(e.target.value)
    }

    const handleSelectCategory = (e: React.ChangeEvent<HTMLSelectElement>) => {
        setCategorySelected(e.target.value)
    }

    const toggleView = () => {
        setIsGridView(!isGridView)
    }

    useEffect(() => {
        db.items.toArray().then(setItemsDB)

        console.log(`Oro: ${actualMoney} otro: ${cantItems}`)
    }, [cantItems, actualMoney, actualWeight, updateTrigger, ])

    useEffect(() => {
	let filtered = itemsDB

	if (categorySelected) {
		filtered = filtered.filter(item => item.category === categorySelected)
	}

	if (search.trim().length > 0) {
		filtered = filtered.filter(item =>
			item.name.toLowerCase().includes(search.toLowerCase())
		)
	}

	setSearchSugestions(filtered.slice(0, 10))
}, [search, categorySelected, itemsDB])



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

                        <div className={styles.headerRightContainer}>
                            <div className={styles.totalMoney}>
                                <Coins></Coins>
                                <p>{actualMoney} mo</p>
                            </div>

                            <button onClick={toggleView} className={styles.viewToggleButton} title={isGridView ? "Ver lista" : "Ver Cuadrícula"}>
                                {isGridView ? <LayoutList /> : <LayoutGrid />}
                            </button>
                        </div>
                </div>
        
                <div className={styles.searchBarContainer}>
                    <input className={styles.searchBar} type="text" placeholder='Busque un item' value={search} onChange={handleSearch} id="" />

                </div>
                <div className={styles.selectContainer}>
                    <Funnel className={styles.iconSelect}></Funnel>
                    <div className={styles.selectContent}>
                        <CustomSelect
                                        title=""
                                        name="category"
                                        value={categorySelected}
                                        onChange={handleSelectCategory}
                                        options={[
                                            { value: "", label: "Todas las Categorías" },
                                            { value: "Miscelánea", label: "Miscelánea" },
                                            { value: "Armas", label: "Armas" },
                                            { value: "Armaduras", label: "Armaduras" },
                                            { value: "Consumibles", label: "Consumibles" },
                                            { value: "Valiosos", label: "Valiosos" },
                                            { value: "Herramientas", label: "Herramientas" },
                                    ]}/>

                    </div>
                </div>

                <div className={`${styles.itemsCardsContainer} ${isGridView ? styles.gridView : styles.listView}`}>
                    {searchSugestions.map(item => (
                        isGridView ?
                        (<MiniItemCard key={item.id} item={item}/>)
                        :
                        (<ItemCard key={item.id} item={item}/>)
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
