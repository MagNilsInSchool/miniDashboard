import { useRef, useState } from "react";
import useTaskStore, { BASE_TASK_INFO } from "../stores/taskStore";
import { useNavigate } from "react-router-dom";
import { createIdFromTaskArray } from "../utils";

const useTasks = () => {
    const navigate = useNavigate();
    const {
        tasks,
        setTasks,
        taskToSubmit,
        setTaskToSubmit,
        taskToEdit,
        setTaskToEdit,
        tasksToDisplay,
        setTasksToDisplay,
    } = useTaskStore();

    const [isShowingRequiredError, setIsShowingRequiredError] = useState(false);

    const searchInputRef = useRef("");

    const numberOfPendingTasks = tasks.filter((task) => task.status === "pending").length;
    const numberOfCompletedTasks = tasks.filter((task) => task.status === "completed").length;

    const handleAddTask = () => {
        if (taskToSubmit.name.length <= 1) {
            setIsShowingRequiredError(true);
            setTimeout(() => {
                setIsShowingRequiredError(false);
            }, 2000);
            return;
        }
        setTasks((prev) => [
            ...prev,
            { ...taskToSubmit, createdAt: new Date(), status: "pending", id: createIdFromTaskArray(tasks) },
        ]);
        setTaskToSubmit(BASE_TASK_INFO);
        navigate("/");
    };

    const handleCancelAddTask = () => {
        navigate("/");
        if (taskToEdit) {
            setTaskToEdit(null);
            setTaskToSubmit(BASE_TASK_INFO);
        }
    };

    const handleAddEditedTask = () => {
        if (taskToEdit) {
            if (taskToSubmit.name.length <= 1) {
                setIsShowingRequiredError(true);
                setTimeout(() => {
                    setIsShowingRequiredError(false);
                }, 2000);
                return;
            }
            setTasks((prev) => prev.map((t) => (t.id === taskToEdit.id ? { ...t, ...taskToSubmit } : t)));
            setTaskToSubmit(BASE_TASK_INFO);
            setTaskToEdit(null);
            navigate("/");
        }
    };

    const handleSearchTasks = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value.length !== 0) {
            searchInputRef.current = e.target.value;
            setTasksToDisplay(tasks.filter((item) => item.category && item.category.includes(e.target.value)));
        } else {
            setTasksToDisplay([]);
            searchInputRef.current = "";
        }
    };

    return {
        numberOfPendingTasks,
        numberOfCompletedTasks,
        tasks,
        setTasks,
        taskToSubmit,
        setTaskToSubmit,
        taskToEdit,
        setTaskToEdit,
        tasksToDisplay,
        setTasksToDisplay,
        isShowingRequiredError,
        handleAddTask,
        handleCancelAddTask,
        handleAddEditedTask,
        handleSearchTasks,
    };
};
export default useTasks;
