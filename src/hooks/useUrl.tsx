import { useSearchParams } from 'react-router-dom';

//https://www.freecodecamp.org/news/how-to-use-urls-for-state-management-in-react/
const useUrl = () => {
    const [searchParams] = useSearchParams();
};

export default useUrl;
