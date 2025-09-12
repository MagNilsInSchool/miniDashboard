import './text-input.css';

interface Props {
    description: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name: string;
    required?: boolean;
    isShowingRequiredError?: boolean;
}

const TextInput: React.FC<Props> = ({ description, onChange, name, required = false, isShowingRequiredError }) => {
    return (
        <input
            name={name}
            type='text'
            className={`textInput ${isShowingRequiredError ? 'textInput--required' : ''}`}
            placeholder={description}
            onChange={onChange}
            required={required}
        />
    );
};

export default TextInput;
