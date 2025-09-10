import "./button.css";

interface Props {
    onClick?: () => void,
    isDefault: boolean,
    text: string
}

const Button: React.FC<Props> = ({ onClick, isDefault, text }) => {
    const actionButton = isDefault ? "button-default" : "button-non-default";
    return (
        <div>
            <button className={actionButton}
            onClick={onClick}
            >
                {text}
            </button>
        </div>
    )
}

export default Button