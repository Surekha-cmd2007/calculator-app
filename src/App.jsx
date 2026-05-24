import { StretchVertical } from "lucide-react"
import { useState } from "react"

export function CalculaterApp(){
  let [value,setvalue]=useState("")
  let operands=["1","2","3","4","5","6","7","8","9","0"]
  
  function preventMultioperator(operator){
    if (((value[value.length-1]) in operands) || value==="") {
              setvalue((prev)=>prev+operator)
    }
    else{
             setvalue((prev)=>
            prev.slice(0,prev.length-1)+operator)
    }
  }
  function  decimalHandling(){
     const operators = ["+", "-", "*", "/"];

     const lastChar = value[value.length - 1];
     
     const currentNumber = value.split(/[+\/*-]/).pop();

     if (currentNumber.includes(".")) {
        return;
      }

     if (operators.includes(lastChar)) {
            setvalue((prev) => prev + "0.");
    } 

  }
  return(
    <>
    <div className="card-container">
      <center>
        <h2>Calculator</h2>
        <div className="display">{value}  </div>
        <div className="container">
          <input type="submit" value={7} onClick={()=>{
            setvalue((prev)=>(prev+"7"))
          }}/>
          <input type="button" value={8} onClick={()=>{
            setvalue((prev)=>(prev+"8"))
          }}/>
          <input type="button" value={9} onClick={()=>{
            setvalue((prev)=>(prev+"9"))
          }}/>
          <input type="button" id="oper-btn" value={"+"} onClick={()=>{
           preventMultioperator("+")
          }}/>
          <input type="button" value={4} onClick={()=>{
            setvalue((prev)=>(prev+"4"))
          }}/>
          <input type="button" value={5} onClick={()=>{
            setvalue((prev)=>(prev+"5"))
          }}/>
          <input type="button" value={6} onClick={()=>{
            setvalue((prev)=>(prev+"6"))
          }}/>
          <input type="button"  id="oper-btn" value={"-"} onClick={()=>{
        preventMultioperator("-")
          }}/>
          <input type="button" value={1} onClick={()=>{
            setvalue((prev)=>(prev+"1"))
          }}/>
          <input type="button" value={2} onClick={()=>{
            setvalue((prev)=>(prev+"2"))
          }}/>
          <input type="button" value={3} onClick={()=>{
            setvalue((prev)=>(prev+"3"))
          }}/>
          <input type="button"   id="oper-btn" value={"*"} onClick={()=>{
            preventMultioperator("*")
          }}/>
          <input type="button" id="clear-btn" value={"c"} onClick={()=>{
            setvalue("")
          }}/>
          <input type="button" value={0} onClick={()=>{
            setvalue((prev)=>(prev+"0"))
          }}/>
          <input type="button" value={"X"} onClick={()=>{
              setvalue(value.slice(0,-1))
          }}/>
          <input type="button"   id="oper-btn" value={"/"} onClick={()=>{
          preventMultioperator("/")
          }}/>
          <input type="button" id="eval-btn"  value={"="}  onClick={()=>{
          setvalue(String(eval(value)))
          }
        }/>
        
        <input type="button" id="oper-btn"   value={"m"}  onClick={()=>{
          preventMultioperator("%")
        }
        }/>
        <input type="button" id="oper-btn"   value={"."}  onClick={()=>{
          decimalHandling()
        }
        }/>
         <input type="button" id="oper-btn"   value={"%"}  onClick={()=>{
          setvalue(value/100)
        }
        }/>
      
        </div>
      </center>
    </div>
    </>
  )
}