export const fetchWeatherInKarlstad = async (): Promise<number> => {
    try {
        const response = await fetch(
            "https://api.open-meteo.com/v1/forecast?latitude=59.3793&longitude=13.5036&hourly=temperature_2m&current=temperature_2m&timezone=Europe%2FBerlin"
        );
        const data = await response.json();
        return data.current.temperature_2m;
    } catch (error) {
        console.error("Something is wrong: " + error);
        return 0;
    }
};
