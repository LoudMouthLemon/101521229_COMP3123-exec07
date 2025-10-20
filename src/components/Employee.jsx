import React, { useState } from 'react'

export default function Employee() {
  let [name, setName] = useState("NO NAME")
  
  let btnClick = function(event) {
    event.preventDefault()
    alert('Button Clicked')
  }

  let onChangeName = function(event) {
    event.preventDefault()
    // console.log(event)
    setName(event.target.value)
  }

  return (
    <div>
        <h1>Employee Component</h1>
        <button onClick={(e) => btnClick(e)}>Show Alert</button>
        <p>Name: {name}</p>
        <input type='text' 
                name='txtName' 
                placeholder='Enter Name' 
                onChange={(e) => onChangeName(e)}/>
    </div>
  )
}
