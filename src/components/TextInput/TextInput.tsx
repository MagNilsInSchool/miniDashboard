import './text-input.css';

interface Props {
    description: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name: string;
    required?: boolean;
    isShowingRequiredError?: boolean;
    value?: string;
}

const TextInput: React.FC<Props> = ({
    description,
    onChange,
    name,
    required = false,
    isShowingRequiredError,
    value,
}) => {
    return (
        <input
            name={name}
            type='text'
            className={`textInput ${isShowingRequiredError ? 'textInput--required' : ''}`}
            placeholder={description}
            onChange={onChange}
            required={required}
            value={value ?? ''}
        />
    );
};

export default TextInput;
