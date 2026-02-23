import React from 'react'
import './App.css'

import Hola from './components/hola'
import Welcome from './components/welcome'

function App() {
  return (
    <div className="App">
      <Hola name="Bob aka BobMan" />
      <Welcome />
    </div>
  )
}

export default App