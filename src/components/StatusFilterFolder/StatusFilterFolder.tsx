import type { Task } from '../../interfaces';
import useTaskStore from '../../stores/taskStore';
import './statusFilterFolder.css';

interface Props {
    img: string;
    title: string;
    description: string;
    status?: string;
    setTasksToDisplay: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
}

const StatusFilterFolder: React.FC<Props> = ({ img, title, description, status = 'all', setTasksToDisplay }) => {
    const { tasks } = useTaskStore();
    const handleFilterByKeyword = () => {
        if (status === 'all') {
            setTasksToDisplay(tasks);
            return;
        }
        setTasksToDisplay(
            tasks.filter((task) => {
                return task.status === status;
            })
        );
    };
    return (
        <article className='status-folder' onClick={handleFilterByKeyword}>
            <img src={img} alt='poop' />
            <div>
                <h2 className='status-folder-title'>{title}</h2>
                <p className='status-folder-desc'>{description}</p>
            </div>
        </article>
    );
};

export default StatusFilterFolder;
