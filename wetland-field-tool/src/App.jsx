import { useState, useEffect } from 'react'

export default function App() {
  const [a,setA]=useState(0)
  const [b,setB]=useState(0)
  const [c,setC]=useState(0)

  const mai=5
  const price=60
  const co2Price=50

  useEffect(()=>{
    if('serviceWorker' in navigator){
      navigator.serviceWorker.register('/sw.js')
    }
  },[])

  const score=a+b+c
  const wt=[80,65,50,35,30,20,12][Math.max(0,Math.min(6,score+3))]

  const peat=wt<30?5:wt<50?2:1
  const net=mai*0.9-peat
  const value=mai*price+net*co2Price

  const decision = net>1?'KEEP':net<-1?'RESTORE':'OPTIMIZE'

  return (
    <div style={{padding:20}}>
      <h2>Wetland Field Tool</h2>

      <div>
        <p>Vegetation</p>
        <button onClick={()=>setA(1)}>Wet</button>
        <button onClick={()=>setA(0)}>Normal</button>
        <button onClick={()=>setA(-1)}>Dry</button>
      </div>

      <div>
        <p>Soil</p>
        <button onClick={()=>setB(1)}>Soft</button>
        <button onClick={()=>setB(0)}>Normal</button>
        <button onClick={()=>setB(-1)}>Hard</button>
      </div>

      <div>
        <p>Ditch</p>
        <button onClick={()=>setC(1)}>Water</button>
        <button onClick={()=>setC(0)}>Moist</button>
        <button onClick={()=>setC(-1)}>Dry</button>
      </div>

      <hr/>

      <p>WT: {wt} cm</p>
      <p>Net CO2: {net.toFixed(2)}</p>
      <p>Value: {value.toFixed(0)} €/ha</p>
      <h3>{decision}</h3>
    </div>
  )
}
