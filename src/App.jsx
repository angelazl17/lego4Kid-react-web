import { useState } from 'react'
import Header from '@components/layout/Header.jsx';
import Footer from '@components/layout/Footer.jsx';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Header/>
   <main>
        <h2>Main Content</h2>
    </main>
    <Footer/>
    </>

  )
}

export default App
