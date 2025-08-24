import { useState } from "react";

export default function Country(props) {
    const [name, setName] = useState("United States")
    const [gold, setGold] = useState(0);

    function handleClick() {
        setGold(gold + 1);
    }

    console.log(props);
    return (
        <div className="country" style={{borderBottom: '1px solid black', paddingLeft:'5px'}}>
        <h1>{props.name}</h1>
        
        <p>Gold Medals: {props.gold}</p>
        {/* <button onClick={handleClick} style={{marginBottom:'10px'}}>
          Add Gold Medal
        </button> */}
        <button style={{marginBottom:'10px'}} onClick={() =>  props.onDelete(props.id)}>DELETE COUNTRY</button>
        </div>
    );

}
//export default Country;