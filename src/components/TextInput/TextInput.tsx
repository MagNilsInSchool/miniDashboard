import './text-input.css';

interface Props {
    description: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    name: string;
}

const TextInput: React.FC<Props> = ({ description, onChange, name }) => {
    return <input name={name} type='text' className='textInput' placeholder={description} onChange={onChange} />;
};

export default TextInput;
