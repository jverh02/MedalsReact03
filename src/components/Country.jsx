import { useState, useRef } from "react";
import Medal from "./Medal";

export default function Country(props) {
    const [name, setName] = useState("United States");
    const [gold, setGold] = useState(0);
    const medalArr = props.medals.current;
    function handleClick() {
        setGold(gold + 1);
    }

    console.log(props);
    return (
        <div className="country" >
        <h2 style={{textAlign:"center"}}>{props.name}</h2>
        
        
        {/* <button onClick={handleClick} style={{marginBottom:'10px'}}>
          Add Gold Medal
        </button> */}
        <div className="medals">
        {props.medals.map((medal) => (
        <Medal key={medal.id} id={medal.id} name={medal.name}/>
        ))}
        </div>
        
        <button style={{marginBottom:'10px' }} onClick={() =>  props.onDelete(props.id)}>DELETE COUNTRY</button>
        </div>
    );

}
//export default Country;