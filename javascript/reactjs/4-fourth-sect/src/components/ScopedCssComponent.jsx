import React from 'react'
import styles from './ScopedCssComponent.module.css'

const ScopedCssComponent = () => {
  return (
    <div>
      <h1 className={styles['my-title']}>This is the title of the Scoped css modules</h1>
    </div>
  )
}

export default ScopedCssComponent