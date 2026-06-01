import HafalanCard from './HafalanCard'
import styles from '../styles/HafalanCard.module.css'

function HafalanList({ items, onDelete, onIncrement, onDecrement }) {
  if (items.length === 0) {
    return <p className={styles.empty}>Belum ada hafalan. Silakan tambah hafalan baru.</p>
  }

  return (
    <div className={styles.list}>
      {items.map((item) => (
        <HafalanCard
          key={item.id}
          item={item}
          onDelete={onDelete}
          onIncrement={onIncrement}
          onDecrement={onDecrement}
        />
      ))}
    </div>
  )
}

export default HafalanList
