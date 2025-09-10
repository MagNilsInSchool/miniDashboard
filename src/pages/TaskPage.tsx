import { useNavigate } from 'react-router-dom';
import Button from '../components/Button/Button';
import Header from '../components/Header/Header';
import TaskForm from '../components/TaskForm/TaskForm';
import useTaskStore from '../stores/taskStore';

const TaskPage: React.FC = () => {
    const navigate = useNavigate();
    const { task, setTasks } = useTaskStore();
    const handleFormSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setTasks((prev) => [...prev, { ...task, date: new Date(), status: 'pending' }]);
        // console.log('Task submitted:', task);
    };
    return (
        <>
            <Header title='Add new task' subtitle='Fill in information about your task.' />
            <main className='main content-wrapper'>
                <TaskForm handleFormSubmit={handleFormSubmit} />
            </main>
            <footer className='footer'>
                <div className='footer__button-wrapper content-wrapper'>
                    <Button
                        isDefault={false}
                        text='BACK'
                        onClick={() => {
                            navigate('/');
                        }}
                    />
                    <Button
                        isDefault={true}
                        text='ADD'
                        onClick={() => {
                            console.log('Button is clicked');
                        }}
                    />
                </div>
            </footer>
        </>
    );
};

export default TaskPage;
