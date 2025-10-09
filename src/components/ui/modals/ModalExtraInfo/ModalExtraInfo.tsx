import { useStoreItems } from '../../../../store/useStoreItems'
import styles from './ModalExtraInfo.module.css'

export const ModalExtraInfo = () => {

    const {activeItem} = useStoreItems()

  return (
    <>
    <div className={styles.extraInfoContainer}>
        <div className={styles.dataContent}>

            <h3 className={styles.titleData}>{activeItem.name}</h3>

            <p className={styles.textData}><b>{activeItem.name}:</b> <br />{activeItem.extraInfo}</p>

        </div>
    </div>
    </>
  )
}
