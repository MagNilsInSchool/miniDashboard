import './taskitem.css';
import type { Task } from '../../interfaces';
import useTaskStore from '../../stores/taskStore';
import { useNavigate } from 'react-router-dom';

interface Props {
    task: Task;
}
const TaskItem: React.FC<Props> = ({ task }) => {
    const navigate = useNavigate();
    const { setTask, setTaskToEdit } = useTaskStore();
    const priorityColor = {
        high: 'red',
        medium: 'orange',
        low: 'green',
    };
    const getFormattedDate = () => {
        return task.createdAt.toLocaleDateString();
    };

    return (
        <article className='task'>
            <figure
                className={`task__priority-indicator task__priority-indicator--${
                    priorityColor[task.priority]
                }`}></figure>
            <div className='task__info-wrapper'>
                <h3 className='task__date'>{getFormattedDate()}</h3>
                <h2 className='task__name'>{task.name}</h2>
                {task.category && <p className='task__category'>{task.category}</p>}
                {task.description && <p className='task__description'>{task.description}</p>}
            </div>
            <div className='task__button-wrapper'>
                <button
                    className='task__button task__button--edit'
                    onClick={() => {
                        setTaskToEdit(task);
                        setTask({
                            name: task.name,
                            category: task.category,
                            description: task.description,
                            priority: task.priority,
                        });
                        navigate('/addtask');
                    }}></button>
                <button className='task__button task__button--delete' onClick={() => console.log('delete')}></button>
            </div>
        </article>
    );
};

export default TaskItem;
