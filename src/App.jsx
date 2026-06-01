import { useState } from 'react'
import InputHafalan from './components/InputHafalan'
import HafalanList from './components/HafalanList'
import styles from './styles/App.module.css'

let nextId = 1

function App() {
  const [items, setItems] = useState([])

  function addHafalan({ title, target }) {
    setItems((prev) => [
      ...prev,
      { id: nextId++, title, target, progress: 0 },
    ])
  }

  function deleteHafalan(id) {
    setItems((prev) => prev.filter((item) => item.id !== id))
  }

  function incrementProgress(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.progress < item.target
          ? { ...item, progress: item.progress + 1 }
          : item
      )
    )
  }

  function decrementProgress(id) {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id && item.progress > 0
          ? { ...item, progress: item.progress - 1 }
          : item
      )
    )
  }

  const totalProgress = items.reduce((sum, item) => sum + item.progress, 0)

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <h1>📖 Penghitung Hafalan</h1>
        <p>Kelola dan pantau progress hafalan Al-Quran kamu</p>
      </div>

      <InputHafalan onAdd={addHafalan} />

      <HafalanList
        items={items}
        onDelete={deleteHafalan}
        onIncrement={incrementProgress}
        onDecrement={decrementProgress}
      />

      {items.length > 0 && (
        <div className={styles.total}>
          Total Hafalan: <span>{totalProgress}</span> ayat
        </div>
      )}
    </div>
  )
}

export default App
