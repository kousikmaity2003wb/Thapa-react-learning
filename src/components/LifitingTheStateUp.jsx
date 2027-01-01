import { useState } from "react"


const LifitingTheStateUp = () => {
    const[inputvalue,setInputvalue]=useState(" ")
  return (
    <div>
        <InputValue inputvalue={inputvalue} setInputvalue={setInputvalue}/>
        <DisplayValue inputvalue={inputvalue}/>
    </div>
  )
}

export default LifitingTheStateUp

 export const InputValue=({inputvalue,setInputvalue})=>{
    return(
        <>
        <input type="text"
        placeholder="enter your name"
        value={inputvalue}
        onChange={(e)=>setInputvalue(e.target.value)}/>
        </>
    )
}
export const DisplayValue=({inputvalue})=>{
    return(
        <p>the current input:{inputvalue}</p>
    )
}