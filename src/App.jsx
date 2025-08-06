import { useEffect, useState } from 'react'
import './App.css'
import Background from './Components/Background/Background'
import Navbar from './Components/Navbar/Navbar'
import Hero from './Components/Hero/Hero'

function App() {

  let heroData = [
    {text1:"Dive into", text2:"What you love"},
    {text1:"Indulge", text2:"your passions"},
    {text1:"Give in to", text2:"your passions"}
  ]

  const [heroCount, setheroCount] = useState(0)
  const [playStatus, setplayStatus] = useState(false)

  useEffect(()=>{
    const interval = setInterval(() => {
      setheroCount((count)=>{return count===2?0:count+1})
    }, 3000);

    return () => clearInterval(interval);
  },[])

  return (
    <div>
      <Background  playStatus={playStatus} heroCount={heroCount}/>
      <Navbar/>
      <Hero 
      setplayStatus={setplayStatus}
      playStatus={playStatus}
      heroData={heroData[heroCount]}
      heroCount={heroCount}
      setheroCount={setheroCount}
      />
    </div>
  )
}

export default App
