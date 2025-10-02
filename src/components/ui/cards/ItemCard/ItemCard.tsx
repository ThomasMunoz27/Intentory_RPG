import type { FC } from 'react'
import type { IItem } from '../../../../types/IItem'
import styles from './ItemCard.module.css'

interface IItemCard {
    item: IItem
}

export const ItemCard:FC<IItemCard> = ({item}) => {

  return (
    <>
        <div>
            <h2>{item.name}</h2>
        </div>
    </>
  )
}
