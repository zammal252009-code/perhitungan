import styles from '../styles/HafalanCard.module.css'

function HafalanCard({ item, onDelete, onIncrement, onDecrement }) {
  const isComplete = item.progress >= item.target

  return (
    <div className={`${styles.card} ${isComplete ? styles.complete : ''}`}>
      <div className={styles.info}>
        <div className={styles.title}>{item.title}</div>
        <div className={styles.meta}>
          Target: {item.target} ayat
          {isComplete && ' — Selesai ✓'}
        </div>
      </div>
      <div className={styles.progressArea}>
        <button
          className={`${styles.btn} ${styles.btnMinus}`}
          onClick={() => onDecrement(item.id)}
          disabled={item.progress <= 0}
        >
          –
        </button>
        <span className={styles.progressText}>
          {item.progress}/{item.target}
        </span>
        <button
          className={`${styles.btn} ${styles.btnPlus}`}
          onClick={() => onIncrement(item.id)}
          disabled={item.progress >= item.target}
        >
          +
        </button>
        <button
          className={`${styles.btn} ${styles.btnDelete}`}
          onClick={() => onDelete(item.id)}
          title="Hapus"
        >
          ✕
        </button>
      </div>
    </div>
  )
}

export default HafalanCard
