import { useState } from 'react'
import styles from '../styles/InputHafalan.module.css'

function InputHafalan({ onAdd }) {
  const [title, setTitle] = useState('')
  const [target, setTarget] = useState('')
  const [errors, setErrors] = useState({})

  function validate() {
    const errs = {}
    if (!title.trim()) errs.title = 'Nama hafalan tidak boleh kosong'
    if (!target.trim()) errs.target = 'Target ayat tidak boleh kosong'
    else if (isNaN(target) || Number(target) < 1)
      errs.target = 'Target harus angka minimal 1'
    setErrors(errs)
    return Object.keys(errs).length === 0
  }

  function handleSubmit(e) {
    e.preventDefault()
    if (!validate()) return
    onAdd({
      title: title.trim(),
      target: Number(target),
    })
    setTitle('')
    setTarget('')
    setErrors({})
  }

  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.field}>
        <label htmlFor="title">Nama Hafalan</label>
        <input
          id="title"
          type="text"
          placeholder="Mis: Al-Fatihah"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className={errors.title ? styles.error : ''}
        />
        {errors.title && <span className={styles.errorMsg}>{errors.title}</span>}
      </div>
      <div className={styles.field}>
        <label htmlFor="target">Jumlah Ayat</label>
        <input
          id="target"
          type="number"
          placeholder="Mis: 7"
          value={target}
          onChange={(e) => setTarget(e.target.value)}
          className={errors.target ? styles.error : ''}
        />
        {errors.target && <span className={styles.errorMsg}>{errors.target}</span>}
      </div>
      <button type="submit" className={styles.btnAdd}>
        Tambah
      </button>
    </form>
  )
}

export default InputHafalan
