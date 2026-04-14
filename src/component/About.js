import React, { useState } from 'react'

function Aboutus() {
    const[count,setCount]=useState(0)
  return (
    <div>
        <p>{count}</p>
      <button onClick={(()=>setCount(count+1))}>click here to like</button>
    </div>
  )
}

export default Aboutus
