import { useState } from 'react'
import Header from '../sections/Header'
import Hero from '../sections/Hero'
import About from '../sections/about'  // <-- NEW
import Vision from '../sections/Vision'
// import PolygonWipe from '../sections/PolygonWipe'
import Arsenal from '../sections/Arsenal'
import Impact from '../sections/Impact'
import Archive from '../sections/Archive'
/*import Crescendo from '../sections/Crescendo'*/
import Contact from '../sections/Contact'
import Intro from '../sections/intro'

export default function Home() {
       const [showIntro, setShowIntro] = useState(true)

  const handleIntroComplete = () => {
    setShowIntro(false) 
  }
  return (
    <div className="relative">
       {showIntro && <Intro onComplete={handleIntroComplete} />}

      <Header />
      <main>
        <Hero />
        <About />
        <Vision />
        {/* <PolygonWipe /> */}
        <Arsenal />
        <Impact />
        <Archive />
        {/*<Crescendo />*/}
        <Contact />
      </main>
    </div>
  )
}