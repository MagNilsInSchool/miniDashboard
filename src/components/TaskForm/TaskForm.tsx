import type { TaskToSubmit } from '../../interfaces';
import useTaskStore from '../../stores/taskStore';
import TextInput from '../TextInput/TextInput';
import './taskform.css';
interface Props {
    isShowingRequiredError: boolean;
}
const TaskForm: React.FC<Props> = ({ isShowingRequiredError }) => {
    const { setTask } = useTaskStore();

    // AI helped with typing the react events for the inputfields.
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setTask((prev: TaskToSubmit) => ({ ...prev, [name]: value }));
    };

    return (
        <form className='taskform'>
            <TextInput
                required={true}
                name={'name'}
                description='NAME*'
                onChange={handleChange}
                isShowingRequiredError={isShowingRequiredError}
            />
            <TextInput name={'category'} description='CATEGORY' onChange={handleChange} />
            <select
                name='priority'
                id='priority'
                className='taskform__priority-selection '
                onChange={handleChange}
                defaultValue=''>
                <option value='' disabled hidden>
                    PRIORITY
                </option>
                <option value='high' className='taskform__priority-option'>
                    HIGH
                </option>
                <option value='medium' className='taskform__priority-option'>
                    MEDIUM
                </option>
                <option value='low' className='taskform__priority-option'>
                    LOW
                </option>
            </select>
            <textarea
                name='description'
                id='description'
                className='taskform__description'
                placeholder='DESCRIPTION'
                onChange={handleChange}></textarea>
        </form>
    );
};

export default TaskForm;
