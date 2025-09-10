import './titlesplash.css';

interface Props {
    title: string;
    subtitle: string;
    quote?: string;
}

const TitleSplash: React.FC<Props> = ({ title, subtitle, quote }) => {
    return (
        <div className='titlesplash'>
            <h1 className='titlesplash__title'>{title}</h1>
            <h2 className='titlesplash__subtitle'>{subtitle}</h2>
            {quote && <p className='titlesplash__quote'>{quote}</p>}
        </div>
    );
};

export default TitleSplash;
