import React, { useState } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Ticker from './components/Ticker'
import Features from './components/Features'
import HowItWorks from './components/HowItWorks'
import Pricing from './components/Pricing'
import FAQ from './components/FAQ'
import Footer from './components/Footer'
import PayModal from './components/PayModal'

export default function App() {
  const [modal, setModal] = useState(null) // null | plan id string

  const openBuy = (plan = '30') => setModal(plan)
  const closeModal = () => setModal(null)

  return (
    <>
      <Navbar onBuy={openBuy} />
      <Hero onBuy={openBuy} />
      <Ticker />
      <Features />
      <HowItWorks />
      <Pricing onBuy={openBuy} />
      <FAQ />
      <Footer onBuy={openBuy} />
      {modal !== null && <PayModal defaultPlan={modal} onClose={closeModal} />}
    </>
  )
}
