import { useState } from "react";

export default function Medal(props) {
    const [name, setName] = useState("gold");

    return (
        <div className = "medal">
        <p>{props.name + " medals: " }</p>


        </div>
    );
} 