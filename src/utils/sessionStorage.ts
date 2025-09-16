import type { Task } from "../interfaces";

export const addTasksToStorage = (tasks: Task[]) => {
    sessionStorage.setItem("tasks", JSON.stringify(tasks));
};

export const getTasksFromStorage = () => {
    const tasksInStorage = sessionStorage.getItem("tasks");

    if (tasksInStorage) {
        const parsedTasksInStorage = JSON.parse(tasksInStorage);
        return parsedTasksInStorage.map((task: Task) => ({
            ...task,
            createdAt: new Date(task.createdAt), // Only strings can be stored in localStorage so when the date object gets stringified it returns as a string. So we need to return it to a date.
        }));
    }
    return [];
};
