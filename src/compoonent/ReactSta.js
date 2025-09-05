import { useState } from "react";

const ReactState=()=>{
    const[count,setCount]=useState(0);
return(
    <div>
        const:{count}
    
        count:{count};
        <button onClick={()=> setCount(count+1)}>Increment</button>
        </div>
)
}
export default ReactState;