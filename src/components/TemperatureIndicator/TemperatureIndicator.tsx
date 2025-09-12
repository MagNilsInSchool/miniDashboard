import './temperatureIndicator.css';

interface Props {
    src: string,
    alt: string;
}

const TemperatureIndicator: React.FC<Props> = ({ src, alt }) => {
    
    return <img src={src} alt={alt} />;
};

export default TemperatureIndicator;
