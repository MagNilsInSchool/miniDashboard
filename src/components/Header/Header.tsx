import { useLocation, useNavigate } from "react-router-dom";
import TemperatureIndicator from "../TemperatureIndicator/TemperatureIndicator";
import TitleSplash from "../TitleSplash/TitleSplash";
import "./header.css";
import { useEffect, useState } from "react";
import { fetchWeatherInKarlstad } from "../../api/weatherApi";
import { fetchRandomQuote } from "../../api/quoteApi";

interface Props {
    title: string;
    subtitle: string;
    quote?: string;
}

const Header: React.FC<Props> = ({ title, subtitle, quote }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const [weather, setWeather] = useState<number>(0);
    const [randomQuote, setRandomQuote] = useState<string>("");

    interface ImageProps {
        src: string;
        alt: string;
        msg: string;
    }
    useEffect(() => {
        if (location.pathname === "/") {
            const getWeather = async () => {
                const temp = await fetchWeatherInKarlstad();
                setWeather(temp);
            };
            getWeather();

            if (randomQuote === "") {
                fetchRandomQuote().then((quote: string) => {
                    setRandomQuote(quote);
                });
            }
        }
    }, [randomQuote]);

    const handleTemperatureDisplay = (): ImageProps => {
        if (weather > 25) {
            return {
                src: "assets/images/temperature/hot.svg",
                alt: "An emoji of a sweating and panting face.",
                msg: "hot",
            };
        } else if (weather > 15) {
            return {
                src: "assets/images/temperature/warm.svg",
                alt: "An emoji of a smiling face with heart eyes",
                msg: "perfect",
            };
        } else if (weather > 10) {
            return { src: "assets/images/temperature/medium.svg", alt: "An emoji of a smiling face", msg: "chilly" };
        } else if (weather > 0) {
            return {
                src: "assets/images/temperature/cold.svg",
                alt: "An emoji with a face with narrowed eyes and mouth",
                msg: "cold",
            };
        } else
            return {
                src: "assets/images/temperature/freezing.svg",
                alt: "An emoji of a face blue with cold with icicles hanging off of it.",
                msg: "freezing",
            };
    };

    return (
        <header className="header">
            <div className="header__content-wrapper content-wrapper">
                <img
                    className="header__logo"
                    src="/assets/images/logo.png"
                    alt="A checklist with arms and a face is smiling giving you the thumbs up."
                    onClick={() => navigate("/")}
                />
                <TitleSplash
                    title={title}
                    subtitle={
                        weather
                            ? `Today is ${weather.toString()}°C in Karlstad, thats ${handleTemperatureDisplay().msg}!`
                            : subtitle
                    }
                    quote={randomQuote ? randomQuote : quote}
                />

                {location.pathname !== "/addtask" && (
                    <TemperatureIndicator src={handleTemperatureDisplay().src} alt={handleTemperatureDisplay().alt} />
                )}
            </div>
        </header>
    );
};

export default Header;
