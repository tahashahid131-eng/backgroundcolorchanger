import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'

function App() {
  const [color, setColor] = useState("olive")

  return (
    
      
       <div className=' w-full h-screen duration-200 ' style={{backgroundColor:color}}> 

         <div className='fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2 '>
           <div className='flex flex-wrap justify-center gap-4 shadow-2xl bg-black px-3 py-2 rounded-full'>
            <button onClick={()=>setColor("red")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"red"}}>red </button>
           <button onClick={()=>setColor("green")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"green"}}>green </button>
           <button onClick={()=>setColor("blue")}className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"blue"}}>blue </button>
           <button onClick={()=>setColor("purple")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"purple"}}>purple </button>
           <button onClick={()=>setColor("pink")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"pink"}}>pink </button>
           <button onClick={()=>setColor("yellow")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"yellow"}}>yellow </button>
           <button onClick={()=>setColor("orange")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"orange"}}>orange </button>
           <button onClick={()=>setColor("olive")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"olive"}}>olive </button>
           <button onClick={()=>setColor("lavender")} className='outline-indigo-700 px-4 py-1 rounded-full text-black shadow-2xl' style={{backgroundColor:"lavender"}}> lavender</button>
           </div>
         </div>

      </div>
    
  )
}

export default App
