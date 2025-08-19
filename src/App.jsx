import { useState } from 'react'
import './App.css'
import SGPACalculator from './components/SGPACalculator'
import Header from './components/Header'

function App() {
  return (
    <div className="app">
      <Header />
      <main className="main-content">
        <SGPACalculator />
      </main>
    </div>
  )
}

export default App
