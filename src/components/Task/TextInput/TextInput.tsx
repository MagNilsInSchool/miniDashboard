import "./text-input.css";

interface Props {
    description: string;
}

function TextInput({description}: Props) {
    
    return (
        <input type="text" className="textInput" placeholder={description} />
    )
}

export default TextInput