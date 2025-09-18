import { useEffect, useState } from "react";
import { fetchRandomQuote } from "../api/quoteApi";

const useQuote = () => {
    const [randomQuote, setRandomQuote] = useState<string>("Loading...");

    useEffect(() => {
        if (randomQuote !== "Loading...") return;
        fetchRandomQuote().then((quote: string) => {
            setRandomQuote(quote);
        });
    }, [randomQuote]);

    return { randomQuote };
};
export default useQuote;
