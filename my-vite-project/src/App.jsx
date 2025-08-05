import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Rapaz from './components/Rapaz/Rapaz'
import { Image } from './components/Image/Image'


function App() {

  return (
    <>
      <Rapaz coisa={"Dijuntor"}/>
      <Image/>
    </>
  )
}

export default App
