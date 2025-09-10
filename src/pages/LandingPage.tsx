import Button from '../components/Button/Button';
import Header from '../components/Header/Header';
import SearchAndSort from '../components/SearchAndSort/SearchAndSort';
import StatusFilterFolder from "../components/StatusFilterFolder/StatusFilterFolder";
import TextInput from '../components/TextInput/TextInput';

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
                <SearchAndSort />
                <StatusFilterFolder img="public/assets/images/poop.svg" title="Pending" description="5 tasks to complete"/>
                <StatusFilterFolder img="public/assets/images/poop.svg" title="All" description="55 tasks total"/>
                <StatusFilterFolder img="public/assets/images/poop.svg" title="Completed" description="5 tasks completed"/>
            </main>
            <footer className='footer'>
                <Button isDefault={true} text="ADD" onClick={() => { console.log("Button is clicked") }}/>
            </footer>
        </>
    );
};

export default LandingPage;
