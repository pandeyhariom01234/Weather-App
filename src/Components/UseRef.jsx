import React, { useRef } from 'react'

const UseRef = () => {
    let inputRef = useRef(null)
        let getfocus = ()=>{
            inputRef.current.focus();
        }
        let getdata=()=>{
            alert(inputRef.current.value)
        }
        let SetDesign=()=>{
            inputRef.current.style.color="red";
        }
     return (
    <div align ="center"> 
    <h1> UseRef example</h1>
    <input type="text" ref={inputRef}/><br/>
    <button onClick={getfocus}>Focus</button>-
    <button onClick={getdata}>Show data</button>
    <button onClick={SetDesign}>Set Design</button>
    </div>

  )
}

export default UseRef