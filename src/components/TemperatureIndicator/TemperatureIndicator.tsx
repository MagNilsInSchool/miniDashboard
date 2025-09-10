import './temperatureIndicator.css';

interface Props {
    temperature: number;
}
interface ImageProps {
    src: string;
    alt: string;
}

const TemperatureIndicator: React.FC<Props> = ({ temperature }) => {
    const handleImageSelection = (): ImageProps => {
        if (temperature > 25) {
            return { src: 'assets/images/temperature/hot.svg', alt: 'An emoji of a sweating and panting face.' };
        } else if (temperature > 15) {
            return { src: 'assets/images/temperature/warm.svg', alt: 'An emoji of a smiling face with heart eyes' };
        } else if (temperature > 10) {
            return { src: 'assets/images/temperature/medium.svg', alt: 'An emoji of a smiling face' };
        } else if (temperature > 0) {
            return {
                src: 'assets/images/temperature/cold.svg',
                alt: 'An emoji with a face with narrowed eyes and mouth',
            };
        } else
            return {
                src: 'assets/images/temperature/freezing.svg',
                alt: 'An emoji of a face blue with cold with icicles hanging off of it.',
            };
    };

    return <img src={handleImageSelection().src} alt={handleImageSelection().alt} />;
};

export default TemperatureIndicator;
