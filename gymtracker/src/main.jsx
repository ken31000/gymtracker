import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'

// PWA用のストレージAPIをシミュレート（本番はlocalStorageで代替）
if (!window.storage) {
  window.storage = {
    get: (key) => {
      try {
        const val = localStorage.getItem(key)
        return Promise.resolve(val ? { key, value: val } : null)
      } catch { return Promise.resolve(null) }
    },
    set: (key, value) => {
      try {
        localStorage.setItem(key, value)
        return Promise.resolve({ key, value })
      } catch { return Promise.resolve(null) }
    },
    delete: (key) => {
      try {
        localStorage.removeItem(key)
        return Promise.resolve({ key, deleted: true })
      } catch { return Promise.resolve(null) }
    }
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
