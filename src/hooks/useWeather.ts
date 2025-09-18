import { useEffect, useState } from "react";
import { fetchWeatherInKarlstad } from "../api/weatherApi";

const useWeather = () => {
    const [weather, setWeather] = useState(0);

    useEffect(() => {
        const getWeather = async () => {
            const temp = await fetchWeatherInKarlstad();
            setWeather(temp);
        };
        getWeather();
    }, []);

    return { weather };
};

export default useWeather;
