import TextInput from "../components/Task/TextInput/TextInput";
import Header from '../components/Header/Header';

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
            </main>
            <footer className='footer'></footer>
        </>
    );
};

export default LandingPage;
