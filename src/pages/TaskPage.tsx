import Header from '../components/Header/Header';

const TaskPage: React.FC = () => {
    return (
        <>
            <Header title='Add new task' subtitle='Fill in information about your task.' />
            <main className='main'></main>
            <footer className='footer'></footer>
        </>
    );
};

export default TaskPage;
