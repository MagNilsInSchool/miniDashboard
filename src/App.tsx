import { useEffect, useRef } from "react";
import RoutesComponent from "./routes";
import useTaskStore from "./stores/taskStore";
import { addTasksToStorage, getTasksFromStorage } from "./utils/sessionStorage";
import Header from "./components/Header/Header";
import Footer from "./components/Footer/Footer";
import useTasks from "./hooks/useTasks";
import { useLocation, useNavigate } from "react-router-dom";

function App() {
    const { tasks, setTasks, taskToEdit } = useTaskStore();
    const { tasksToDisplay } = useTaskStore();

    const location = useLocation();
    const navigate = useNavigate();
    const { handleCancelAddTask, handleAddEditedTask, handleAddTask, handleClearSearchAndFilterHits } = useTasks();
    const hasLoaded = useRef(false);

    const isOnLandingPage = location.pathname === "/";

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
            <Header
                title={!isOnLandingPage ? (taskToEdit ? "Edit task" : "Add task") : "Hello buddy!"}
                subtitle={
                    !isOnLandingPage
                        ? taskToEdit
                            ? "Change your task information."
                            : "Add information about your task."
                        : ""
                }
            />
            <main className="main">
                <RoutesComponent />
            </main>
            <Footer
                buttonOneText={isOnLandingPage ? "CLEAR" : "BACK"}
                buttonOneFunction={() => (isOnLandingPage ? handleClearSearchAndFilterHits() : handleCancelAddTask())}
                isFirstButtonShowing={!isOnLandingPage || tasksToDisplay.length > 0}
                buttonTwoText={taskToEdit ? "SAVE" : "ADD"}
                buttonTwoFunction={() =>
                    isOnLandingPage ? navigate("/addtask") : taskToEdit ? handleAddEditedTask() : handleAddTask()
                }
            />
        </>
    );
}

export default App;
