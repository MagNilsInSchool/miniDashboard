import { useNavigate } from 'react-router-dom';
import Button from '../components/Button/Button';
import Header from '../components/Header/Header';
import TaskForm from '../components/TaskForm/TaskForm';
import useTaskStore from '../stores/taskStore';
import { useState } from 'react';
import { createIdFromTaskArray } from '../utils';

const TaskPage: React.FC = () => {
    const navigate = useNavigate();
    const { task, setTask, tasks, setTasks } = useTaskStore();
    const [isShowingRequiredError, setIsShowingRequiredError] = useState(false);
    // Should move button inside form when refactoring.

    const handleFormSubmit = () => {
        if (task.name.length <= 1) {
            setIsShowingRequiredError(true);
            setTimeout(() => {
                setIsShowingRequiredError(false);
            }, 2000);
            return;
        }
        setTasks((prev) => [
            ...prev,
            { ...task, createdAt: new Date(), status: 'pending', id: createIdFromTaskArray(tasks) },
        ]);
        setTask({ name: '', priority: 'medium' });
        navigate('/');
    };

    return (
        <>
            <Header title='Add new task' subtitle='Fill in information about your task.' />
            <main className='main content-wrapper'>
                <TaskForm isShowingRequiredError={isShowingRequiredError} />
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
                    <Button isDefault={true} text='ADD' onClick={handleFormSubmit} />
                </div>
            </footer>
        </>
    );
};

export default TaskPage;
