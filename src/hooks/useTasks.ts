import { useRef } from "react";
import useTaskStore, { BASE_TASK_INFO } from "../stores/taskStore";
import { useNavigate } from "react-router-dom";
import { createIdFromTaskArray } from "../utils";
import type { Task } from "../interfaces";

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

    const taskSearchInputRef = useRef("");

    const numberOfPendingTasks = tasks.filter((task) => task.status === "pending").length;
    const numberOfCompletedTasks = tasks.filter((task) => task.status === "completed").length;

    const handleAddTask = (setIsTaskNameTooShort: React.Dispatch<React.SetStateAction<boolean>>) => {
        if (taskToSubmit.name.length <= 1) {
            setIsTaskNameTooShort(true);
            setTimeout(() => {
                setIsTaskNameTooShort(false);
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
    const handleTaskToEdit = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, task: Task) => {
        e.stopPropagation();
        setTaskToEdit(task);
        setTaskToSubmit({
            name: task.name,
            category: task.category,
            description: task.description,
            priority: task.priority,
        });
        navigate("/addtask");
    };
    const handleAddEditedTask = (setIsTaskNameTooShort: React.Dispatch<React.SetStateAction<boolean>>) => {
        if (taskToEdit) {
            if (taskToSubmit.name.length <= 1) {
                setIsTaskNameTooShort(true);
                setTimeout(() => {
                    setIsTaskNameTooShort(false);
                }, 2000);
                return;
            }
            setTasks((prev) => prev.map((t) => (t.id === taskToEdit.id ? { ...t, ...taskToSubmit } : t)));
            setTasksToDisplay([]);
            setTaskToSubmit(BASE_TASK_INFO);
            setTaskToEdit(null);
            navigate("/");
        }
    };

    const handleSearchTasks = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value.length !== 0) {
            taskSearchInputRef.current = e.target.value;
            setTasksToDisplay(tasks.filter((item) => item.category && item.category.includes(e.target.value)));
        } else {
            setTasksToDisplay([]);
            taskSearchInputRef.current = "";
        }
    };

    const handleSortTasksByDate = (
        isDateClicked: boolean,
        setDateClicked: React.Dispatch<React.SetStateAction<boolean>>
    ) => {
        setDateClicked((prev) => !prev);
        setTasksToDisplay((prev) => {
            const direction = isDateClicked ? 1 : -1;
            return [...prev].sort(
                (a, b) => direction * (new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime())
            );
        });
    };
    const handleFilterByKeyword = (status: "all" | "pending" | "completed") => {
        if (status === "all") {
            setTasksToDisplay(tasks);
            return;
        }
        setTasksToDisplay(
            tasks.filter((task) => {
                return task.status === status;
            })
        );
    };
    const handleSortTasksByPriority = (
        isPriorityClicked: boolean,
        setPriorityClicked: React.Dispatch<React.SetStateAction<boolean>>
    ) => {
        const priorityOrder = {
            high: 3,
            medium: 2,
            low: 1,
        };
        setPriorityClicked((prev) => !prev);
        setTasksToDisplay((prev) => {
            const direction = isPriorityClicked ? 1 : -1;
            return [...prev].sort((a, b) => direction * (priorityOrder[a.priority] - priorityOrder[b.priority]));
        });
    };

    const toggleTaskStatus = (task: Task) => {
        setTasks((prev) =>
            prev.map((t) => (t.id === task.id ? { ...t, status: t.status === "pending" ? "completed" : "pending" } : t))
        );
        setTasksToDisplay((prev) =>
            prev.map((t) => (t.id === task.id ? { ...t, status: t.status === "pending" ? "completed" : "pending" } : t))
        );
    };

    const handleDeleteTask = (e: React.MouseEvent<HTMLButtonElement, MouseEvent>, task: Task) => {
        e.stopPropagation();
        setTasks((prevTasks) => prevTasks.filter((t) => t.id !== task.id));
        setTasksToDisplay((prevTasks) => prevTasks.filter((t) => t.id !== task.id));
    };

    return {
        numberOfPendingTasks,
        numberOfCompletedTasks,
        taskSearchInputRef,
        tasks,
        setTasks,
        taskToSubmit,
        setTaskToSubmit,
        taskToEdit,
        setTaskToEdit,
        tasksToDisplay,
        setTasksToDisplay,
        handleAddTask,
        handleCancelAddTask,
        handleTaskToEdit,
        handleAddEditedTask,
        handleSearchTasks,
        handleFilterByKeyword,
        handleSortTasksByDate,
        handleSortTasksByPriority,
        toggleTaskStatus,
        handleDeleteTask,
    };
};
export default useTasks;
