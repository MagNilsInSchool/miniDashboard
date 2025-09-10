import TextInput from "../components/Task/TextInput/TextInput";

const LandingPage: React.FC = () => {
    return (
        <>
            <header className='header'>Landing page</header>
            <main className='main'>
                <TextInput description="SEARCH KEYWORD"/>
            </main>
            <footer className='footer'></footer>
        </>
    );
};

export default LandingPage;
