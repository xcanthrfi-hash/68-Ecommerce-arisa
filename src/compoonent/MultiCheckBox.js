import {usrState}from"react";
export default function MutiCheckBox(){
    const programs=["c","java","Python","javaScript"];
    const [prgs,setPrgs]=usrState([]);
    const handieChange=(e)=>{
        if(e.target.checked)srtPrgs([...prgs,e.target.value]);
        else setPrgs(prgs.filter(p=>p!==e.target.value));
    }
    return(
        <div>
        <h2>Programs that you can choose :</h2>
    {
            programs.map((p)=>(
                <span key={p}>
                    <input type="checkbox"value={p}onChange={handleChange}/>
                    <label>{p}</label>
                </span>

        )   
        )
    }    
     <hr/>
     <h3>You choose :
        {prgs.map((p,i)=>{return <span key={i}>{p}</span>})}
        </h3>  
        </div>
    );
}
