import { useNavigate } from 'react-router-dom';
import Button from '../components/Button/Button';
import Header from '../components/Header/Header';
import StatusFilterFolder from '../components/StatusFilterFolder/StatusFilterFolder';
import { useRef, useState } from 'react';
import useTaskStore from '../stores/taskStore';
import TaskItem from '../components/TaskItem/TaskItem';
import type { Task } from '../interfaces';
import SearchAndSort from '../components/SearchAndSort/SearchAndSort';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const [tasksToDisplay, setTasksToDisplay] = useState<Task[]>([]);
    const { tasks } = useTaskStore();
    const searchInputRef = useRef('');

    const numberOfPendingTasks = tasks.filter((task) => task.status === 'pending').length;
    const numberOfCompletedTasks = tasks.filter((task) => task.status === 'completed').length;

    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value.length !== 0) {
            searchInputRef.current = e.target.value;
            setTasksToDisplay(tasks.filter((item) => item.category && item.category.includes(e.target.value)));
        } else {
            setTasksToDisplay([]);
            searchInputRef.current = '';
        }
    };

    return (
        <>
            <Header title='Hello buddy!' subtitle='Loading...' quote='Loading...' />
            <main className='main'>
                <div className='content-wrapper landing-page'>
                    <SearchAndSort
                        onChange={handleSearch}
                        value={searchInputRef.current}
                        tasksToDisplay={tasksToDisplay}
                        setTasksToDisplay={setTasksToDisplay}
                    />
                    {tasksToDisplay.length !== 0 ? (
                        tasksToDisplay.map((task) => (
                            <TaskItem task={task} key={task.id} setTasksToDisplay={setTasksToDisplay} />
                        ))
                    ) : searchInputRef.current.length !== 0 ? (
                        <h2>{`No task matches: "${searchInputRef.current}"`}</h2>
                    ) : (
                        <div>
                            <StatusFilterFolder
                                img='public/assets/images/poop.svg'
                                title='Pending'
                                description={`${numberOfPendingTasks} tasks to complete`}
                                status='pending'
                                setTasksToDisplay={setTasksToDisplay}
                            />
                            <StatusFilterFolder
                                img='public/assets/images/poop.svg'
                                title='All'
                                description={`${tasks.length} tasks total`}
                                setTasksToDisplay={setTasksToDisplay}
                            />
                            <StatusFilterFolder
                                img='public/assets/images/poop.svg'
                                title='Completed'
                                description={`${numberOfCompletedTasks} tasks completed`}
                                status='completed'
                                setTasksToDisplay={setTasksToDisplay}
                            />
                        </div>
                    )}
                </div>
            </main>
            <footer className='footer '>
                <div className='footer__button-wrapper  content-wrapper'>
                    {tasksToDisplay.length > 0 && (
                        <Button
                            isDefault={false}
                            text='CLEAR'
                            onClick={() => {
                                searchInputRef.current = '';
                                setTasksToDisplay([]);
                            }}
                        />
                    )}

                    <Button
                        isDefault={true}
                        text='ADD'
                        onClick={() => {
                            navigate('/addtask');
                        }}
                    />
                </div>
            </footer>
        </>
    );
};

export default LandingPage;
