import { create } from "zustand";
import type { Task, TaskToSubmit } from "../interfaces";

export const BASE_TASK_INFO: TaskToSubmit = { name: "", priority: "medium" };
interface TaskStore {
    taskToSubmit: TaskToSubmit;
    setTaskToSubmit: (task: TaskToSubmit | ((prev: TaskToSubmit) => TaskToSubmit)) => void;
    isTaskNameTooShort: boolean;
    setIsTaskNameTooShort: (value: boolean | ((prev: boolean) => boolean)) => void;
    tasks: Task[];
    setTasks: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
    tasksToDisplay: Task[];
    setTasksToDisplay: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
    taskToEdit: Task | null;
    setTaskToEdit: (task: Task | null | ((prev: Task | null) => Task | null)) => void;
}

const useTaskStore = create<TaskStore>((set) => ({
    taskToSubmit: BASE_TASK_INFO,
    setTaskToSubmit: (task) =>
        set((state) => ({
            taskToSubmit: typeof task === "function" ? task(state.taskToSubmit) : task,
        })),
    isTaskNameTooShort: false,
    setIsTaskNameTooShort: (value) =>
        set((state) => ({
            isTaskNameTooShort: typeof value === "function" ? value(state.isTaskNameTooShort) : value,
        })),
    tasks: [],
    setTasks: (tasks) =>
        set((state) => ({
            tasks: typeof tasks === "function" ? tasks(state.tasks) : tasks,
        })),
    tasksToDisplay: [],
    setTasksToDisplay: (tasks) =>
        set((state) => ({
            tasksToDisplay: typeof tasks === "function" ? tasks(state.tasksToDisplay) : tasks,
        })),
    taskToEdit: null,
    setTaskToEdit: (taskToEdit) =>
        set((state) => ({
            taskToEdit: typeof taskToEdit === "function" ? taskToEdit(state.taskToEdit) : taskToEdit,
        })),
}));

export default useTaskStore;
