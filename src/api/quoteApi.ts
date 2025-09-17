export const fetchRandomQuote = (): Promise<string> => {
    return fetch("https://api.adviceslip.com/advice")
        .then((response) => {
            if (!response.ok) {
                throw new Error("Network error");
            }
            return response.json();
        })
        .then((data) => {
            const quote = data.slip.advice;
            return quote;
        })
        .catch((error) => {
            console.error("Error occured: " + error);
        });
};
