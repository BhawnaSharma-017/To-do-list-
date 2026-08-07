import { useState } from 'react'

const Timer = () => {

  const [count , setCount] = useState(0);
  return (
    <div>
      <p>Count : {count}</p>
      <button onClick={()=> setCount(count+1)}>Increment</button>
      {count > 0 ? <button onClick={()=> setCount(count-1)}>Decrement</button>
       :<button onClick={()=> setCount(count-1)} disabled>Decrement</button>}
    </div>
  )
}

export default Timer
