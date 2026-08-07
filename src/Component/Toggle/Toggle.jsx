import { useState } from 'react'

const Toggle = () => {

    const [show,setShow] = useState(false)
  return (
    <div className='toggle'>
      {/* {show ? <><h1>Showed Content</h1> <button onClick={()=>setShow(!show)}>Show</button></>
      : <><h1>Hide</h1> <button onClick={()=>setShow(!show)}>Hide</button></>} */}

      <button onClick={()=>setShow(!show)}>{show ? "Hide" : "Show"}</button>
      <p>{show? "Showed Area" : "Hidden Area"}</p>
    </div>
  )
}

export default Toggle
