import { Shield, Swords } from "lucide-react"
import styles from "./Header.module.css"

export const Header = () => {
  return (
    <header className={styles.headerContainer}>
        <div className={styles.headerTitleContainer}>
            <Shield className={styles.headerIcon}></Shield>
            <h2 className={styles.headerTitle}>
                Inventario RPG
            </h2>
            <Swords className={styles.headerIcon}></Swords>
        </div>
        <p className={styles.headerSubTitle}>
            Gestiona el inventario de tu personaje de rol
        </p>
    </header>

  )
}
