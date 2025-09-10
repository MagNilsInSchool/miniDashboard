import { useEffect } from 'react';
import type { Task, TaskToSubmit } from '../../interfaces';
import useTaskStore from '../../stores/taskStore';
import TextInput from '../TextInput/TextInput';
import './taskform.css';

interface Props {
    handleFormSubmit: (e: React.FormEvent) => void;
}
const TaskForm: React.FC<Props> = ({ handleFormSubmit }) => {
    const { task, setTask } = useTaskStore();
    // AI helped with typing the react events for the inputfields.
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setTask((prev: TaskToSubmit) => ({ ...prev, [name]: value }));
        console.log(task);
    };

    useEffect(() => {
        console.log(task);
    }, [task]);
    return (
        <form className='taskform'>
            <TextInput name={'name'} description='NAME*' onChange={handleChange} />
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
