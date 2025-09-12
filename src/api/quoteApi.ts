export const fetchRandomQuote = (): Promise<string> => {
    return fetch("https://api.adviceslip.com/advice")
    .then((response) => {
        if(!response.ok) {
            throw new Error("Network error");
        }
        console.log(response);
        return response.json();
    })
    .then(data => {
        const quote = data.slip.advice;
        console.log(quote);
        return quote;
    })
    .catch((error) => {
        console.log("Error occured: " + error);
    })
}