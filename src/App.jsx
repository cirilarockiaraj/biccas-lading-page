import { useState } from 'react'
import './App.css'
import Header from './components/Home/Header'
import Hero from './components/Hero/Hero'
import Rating from './components/Rating/Rating'
import Features from './components/Features/Features'
import Benifits from './components/Benifits/Benifits'
import Pricing from './components/Pricing/Pricing'
import Footer from './components/Footer/Footer'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='app'>

      <div className="ball ball1"></div>
      <div className="ball ball2"></div>
      <div className="ball ball3"></div>
      <div className="ball ball4"></div>
      <div className="ball ball5"></div>
      <div className="ball ball6"></div>

      <Header/>
      <Hero/>
      <br/><br/><br/>
      <Rating/>
      <br />
      <Features/>
      <br/>
      <Benifits/>
      <br/>
      <Pricing/>
      <br/><br/>
      <Footer/>
    </div>
  )
}

export default App
