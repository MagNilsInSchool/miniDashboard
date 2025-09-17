import "./button.css";

interface Props {
    onClick?: () => void;
    isDefault?: boolean;
    text: string;
}

const Button: React.FC<Props> = ({ onClick, isDefault = true, text }) => {
    const actionButton = isDefault ? "button-default" : "button-non-default";
    return (
        <button className={actionButton} onClick={onClick}>
            {text}
        </button>
    );
};

export default Button;
