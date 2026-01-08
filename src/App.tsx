// import { useState } from 'react'
// import reactLogo from './assets/react.svg'
// import viteLogo from '/vite.svg'
import './App.css'
import Header from './sections/header'
import Banner from './sections/banner'
import Galeria from './sections/galeria'
import Footer from './sections/footer'
import Extra from './sections/extra'

function App() {
  // const [count, setCount] = useState(0)

  return (
    <div>
      <Header />
      <main>
        <Banner />
        <Galeria />
        <Extra />
      </main>
      <Footer />




    </div>
  )
}

export default App
