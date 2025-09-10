import { useLocation } from 'react-router-dom';
import TemperatureIndicator from '../TemperatureIndicator/TemperatureIndicator';
import TitleSplash from '../TitleSplash/TitleSplash';
import './header.css';

interface Props {
    title: string;
    subtitle: string;
    quote?: string;
}

const Header: React.FC<Props> = ({ title, subtitle, quote }) => {
    const location = useLocation();

    return (
        <header className='header'>
            <div className='header__content-wrapper content-wrapper'>
                <img
                    className='header__logo'
                    src='/assets/images/logo.png'
                    alt='A checklist with arms and a face is smiling giving you the thumbs up.'
                />
                <TitleSplash title={title} subtitle={subtitle} quote={quote} />

                {location.pathname !== '/addtask' && <TemperatureIndicator temperature={25} />}
            </div>
        </header>
    );
};

export default Header;
