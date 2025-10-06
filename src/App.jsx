
import { useState } from 'react'
import './index.css'
function App() {
  const [count,setCount]=useState(0);
  const handleCount=()=>{
    setCount(count+1);
  }
  return (
   <>
   <div>
    <h1 className='text-lg font-bold'>Count: {count}</h1>
    <button onClick={handleCount} className='cursor-pointer btn btn-primary'>Increase</button>
   </div>
   </>
  )
}

export default App
