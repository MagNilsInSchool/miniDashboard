import TextInput from "../components/Task/TextInput/TextInput";
import Header from '../components/Header/Header';
import StatusFilterFolder from "../components/StatusFilterFolder/StatusFilterFolder";

const LandingPage: React.FC = () => {
    return (
        <>
            <Header
                title='Hello buddy!'
                subtitle='Today is 36c, thats hot!'
                quote='Did you know that beans are great?'
            />
            <main className='main'>
                <TextInput description="SEARCH KEYWORD"/>
                <StatusFilterFolder img="public/assets/images/poop.svg" title="Pending" description="5 tasks to complete"/>
                <StatusFilterFolder img="public/assets/images/poop.svg" title="All" description="55 tasks total"/>
                <StatusFilterFolder img="public/assets/images/poop.svg" title="Completed" description="5 tasks completed"/>
            </main>
            <footer className='footer'></footer>
        </>
    );
};

export default LandingPage;
