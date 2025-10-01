import { Settings, Weight } from 'lucide-react'
import styles from './Weightseccion.module.css'
import { useStoreWeight } from '../../../store/useStoreWeight'
import { useStoreModal } from '../../../store/useStoreModal'
import { ModalSetMaxWeight } from '../modals/modalSetMaxWeight/ModalSetMaxWeight'

export const Weightseccion = () => {

  const {maxWeight, actualWeight} = useStoreWeight()
  const {modalSetWeight, openModalSetWeight, closeModalSetWeight} = useStoreModal()

  const isOverweight =actualWeight > maxWeight
  const weightPercentage = maxWeight > 0 ? Math.min((actualWeight / maxWeight) * 100, 100) : 0;

  const getWeightStatus = () => {
	if (isOverweight)   
		return <p className={styles.bgDanger}>Sobrecargado</p>;

	if (weightPercentage > 80) 
		return <p className={styles.bgWarning}>Carga Pesada</p>;

	if (weightPercentage > 60) 
		return <p className={styles.bgMedium}>Carga Media</p>;

	return <p className={styles.bgLight}>Carga Ligera</p>;
  };

  const getBarColor = (value: number) => {
    if (isOverweight) return "#b91c1c"
    if (value < 60) return "#4caf50";   // verde
    if (value < 80) return "#ea580c";   // amarillo
    return "#f44336";                   // rojo
  };

  return (
    <>
      <div className={styles.weightContainer}>

        {/* encabezado del control de peso */}
        <div className={styles.titleWeightContainer}>
          <div className={styles.titleWeight}>
            <Weight></Weight>
            <h3 className={styles.textTitle}>Control de Peso</h3>
          </div>
          <div  className={styles.settingsWeightContainer} onClick={openModalSetWeight}>
            <Settings></Settings>
          </div>
        </div>

        {/* contenido interactivo */}
        <div className={styles.showWeightContainer}>
          <p>Peso actual: {actualWeight} kg</p>

          {getWeightStatus()}
        </div>
        <div className={styles.progressBarContainer}>
          <div className={styles.progressBar}>
            <div 
              className={styles.progressBarContent} 
              style={{
                "--value": Math.min(weightPercentage),
                backgroundColor: getBarColor(weightPercentage)
              } as React.CSSProperties}
            ></div>
          </div>
        </div>

        {/* epígrafe */}
        <div className={styles.epigrafe}>
          <p className={styles.epigrafeText}>0 kg</p>
          <p className={styles.epigrafeText}>{maxWeight} kg</p>
        </div>

        <p className={styles.extraText}>Capacidad restante: {Math.max(maxWeight-actualWeight, 0)} kg</p>
      </div>

      {modalSetWeight && (
        <>
          <div className={styles.modalBackdrop} onClick={closeModalSetWeight}>
          </div>
            <ModalSetMaxWeight></ModalSetMaxWeight>
        </>
      )}

    </>
  )
}
