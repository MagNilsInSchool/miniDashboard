import { useEffect, useState } from 'react';
import TextInput from '../TextInput/TextInput';
import './searchAndSort.css';
import type { Task } from '../../interfaces';
interface Props {
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string;
    tasksToDisplay: Task[];
    setTasksToDisplay: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
}
const SearchAndSort: React.FC<Props> = ({ onChange, value, tasksToDisplay, setTasksToDisplay }) => {
    const [isDateClicked, setDateClicked] = useState(false);
    const [isPriorityClicked, setPriorityClicked] = useState(false);

    const handleDateButtonsClick = () => {
        setDateClicked((prev) => !prev);
        setTasksToDisplay((prev) => {
            const direction = isDateClicked ? 1 : -1;
            return [...prev].sort(
                (a, b) => direction * (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
            );
        });
    };

    const handlePriorityButtonsClick = () => {
        const priorityOrder = {
            high: 3,
            medium: 2,
            low: 1,
        };
        setPriorityClicked((prev) => !prev);
        setTasksToDisplay((prev) => {
            const direction = isPriorityClicked ? 1 : -1;
            return [...prev].sort((a, b) => direction * (priorityOrder[a.priority] - priorityOrder[b.priority]));
        });
    };
    useEffect(() => {
        console.log(tasksToDisplay);
    }, [tasksToDisplay]);
    return (
        <div>
            <TextInput name='search' description='SEARCH KEYWORD' onChange={onChange} value={value} />
            {tasksToDisplay.length > 0 && (
                <div className='sort-container'>
                    <button className='button-date' onClick={handleDateButtonsClick}>
                        DATE
                        <img
                            className={isDateClicked ? 'image-rotated' : 'image'}
                            src='public/assets/images/arrow-up.svg'
                            alt='arrow up'
                        />
                    </button>
                    <button className='button-priority' onClick={handlePriorityButtonsClick}>
                        PRIORITY
                        <img
                            className={isPriorityClicked ? 'image-rotated' : 'image'}
                            src='public/assets/images/arrow-down.svg'
                            alt='arrow down'
                        />
                    </button>
                </div>
            )}
        </div>
    );
};

export default SearchAndSort;
