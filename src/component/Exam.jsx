import React, { useState } from 'react'

function Exam() {
    const[name,setName]=useState('')
    const[submitted,setSubmitted]=useState('')
    const handleChange=(event)=>{
        setName(event.target.value)
    }
    const handleSubmit=(e)=>{
        e.preventDefault();
        setSubmitted(name)
    }
  return (
    <div>
      <form onSubmit={handleSubmit} >
        <p>Exam page</p>
        <label> enter your name</label>
        <input type="text" value={name} name='name'  onChange={handleChange} autoFocus /> <button type='submit' name='submit' >ok</button>
        <p>{submitted}</p>
      </form>
    </div>
  )
}

export default Exam
