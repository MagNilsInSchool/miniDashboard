import { useNavigate } from 'react-router-dom';
import Button from '../components/Button/Button';
import Header from '../components/Header/Header';
import StatusFilterFolder from '../components/StatusFilterFolder/StatusFilterFolder';

import TextInput from '../components/TextInput/TextInput';
// import TaskItem from '../components/TaskItem/TaskItem';
// import type { Task } from '../interfaces';

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    // const dummyTask: Task = {
    //     date: new Date(),
    //     name: 'Buy beans',
    //     category: 'shopping',
    //     description: 'Buy beans dummy.',
    //     priority: 'high',
    //     status: 'pending',
    // };

    return (
        <>
            <Header
                title='Hello buddy!'
                subtitle='Today is 36c, thats hot!'
                quote='Did you know that beans are great?'
            />
            <main className='main'>
                <div className='content-wrapper'>
                    <TextInput
                        name='search'
                        description='SEARCH KEYWORD'
                        onChange={() => console.log('IM SEARCHING')}
                    />
                    {/* <TaskItem task={dummyTask} /> */}
                    <StatusFilterFolder
                        img='public/assets/images/poop.svg'
                        title='Pending'
                        description='5 tasks to complete'
                    />
                    <StatusFilterFolder img='public/assets/images/poop.svg' title='All' description='55 tasks total' />
                    <StatusFilterFolder
                        img='public/assets/images/poop.svg'
                        title='Completed'
                        description='5 tasks completed'
                    />
                </div>
            </main>
            <footer className='footer '>
                <div className='footer__button-wrapper footer__button-wrapper--flex-end content-wrapper'>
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
