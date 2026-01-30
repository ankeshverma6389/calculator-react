import But from "./component/Button";
import Put from "./component/Input";
import style from "./App.module.css";
import { useState } from "react";
function App() {
  const [data,setdata]=useState("")
  const [datas,setdatas]=useState()
  const input=(e)=>{
    if(e.target.innerText==="AC"){
setdata("")
    }else if(e.target.innerText==="DEL"){
     const val=data.slice(0,-1)
     setdata(val)

    }
    else if(e.target.innerText==="="){
      const val=eval(data);
      setdata(val)
    }
    else{
      const val=data+e.target.innerText;
      setdata(val)
    }

  }
  let values= ["AC","1","2","3","DEL","4","5","6","+","7","8","9","/","-","0","*","=",".","00"]
  return (
    <>
    <div className={style.calculator}>
      <h1>Calculator</h1>
     <Put data={data}></Put>
     <But values={values} input={input}></But>
    </div>
    
   
  
    </>
  );
}

export default App;
