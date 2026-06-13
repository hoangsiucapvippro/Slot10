import { useState } from "react";

function ControlledInput(){
    const[text , setText] = useState('');

    const changText = (event) =>{
        setText(event.target.value)
    }
    return (
        <div>
            <input type="text" value={text} onChange={changText}/>
            <p>Input text: {text}</p>
        </div>
    )
}
export default ControlledInput;