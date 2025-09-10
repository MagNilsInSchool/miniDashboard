import TemperatureIndicator from '../TemperatureIndicator/TemperatureIndicator';
import TitleSplash from '../TitleSplash/TitleSplash';
import './header.css';

interface Props {
    title: string;
    subtitle: string;
    quote?: string;
}

const Header: React.FC<Props> = ({ title, subtitle, quote }) => {
    return (
        <header className='header'>
            <img
                className='header__logo'
                src='/assets/images/logo.png'
                alt='A checklist with arms and a face is smiling giving you the thumbs up.'
            />
            <TitleSplash title={title} subtitle={subtitle} quote={quote} />
            <TemperatureIndicator temperature={25} />
        </header>
    );
};

export default Header;
