import { useEffect, useRef } from "react";
import RoutesComponent from "./routes";
import useTaskStore from "./stores/taskStore";
import { addTasksToStorage, getTasksFromStorage } from "./utils/sessionStorage";

function App() {
    const { tasks, setTasks } = useTaskStore();
    const hasLoaded = useRef(false);

    useEffect(() => {
        if (hasLoaded.current) {
            addTasksToStorage(tasks);
        }
    }, [tasks]);

    useEffect(() => {
        const storedTasks = getTasksFromStorage();
        if (storedTasks && !hasLoaded.current) {
            setTasks(storedTasks);
        }
        hasLoaded.current = true;
    }, [setTasks]);

    return (
        <>
            <RoutesComponent />
        </>
    );
}

export default App;
