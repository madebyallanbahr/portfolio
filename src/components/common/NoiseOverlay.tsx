import styles from './NoiseOverlay.module.css'
import noiseSvg from '../../assets/noise.svg'

export default function NoiseOverlay() {
  return (
    <div
      className={styles.noise}
      style={{ backgroundImage: `url(${noiseSvg})` }}
      aria-hidden="true"
    />
  )
}
