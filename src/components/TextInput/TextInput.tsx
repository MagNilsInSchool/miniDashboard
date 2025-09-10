import './text-input.css';

interface Props {
    description: string;
}

const TextInput: React.FC<Props> = ({ description }) => {
    return <input type='text' className='textInput' placeholder={description} />;
};

export default TextInput;
