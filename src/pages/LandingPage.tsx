import Button from '../components/Button/Button';
import Header from '../components/Header/Header';
import StatusFilterFolder from '../components/StatusFilterFolder/StatusFilterFolder';

import TextInput from '../components/TextInput/TextInput';
// import TaskItem from '../components/TaskItem/TaskItem';
// import type { Task } from '../interfaces';

const LandingPage: React.FC = () => {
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
                <TextInput description='SEARCH KEYWORD' />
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
            </main>
            <footer className='footer'>
                <Button isDefault={true} text="ADD" onClick={() => { console.log("Button is clicked") }}/>
            </footer>
        </>
    );
};

export default LandingPage;
