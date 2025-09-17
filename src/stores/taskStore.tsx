import { create } from "zustand";
import type { Task, TaskToSubmit } from "../interfaces";

export const BASE_TASK_INFO: TaskToSubmit = { name: "", priority: "medium" };
interface TaskStore {
    taskToSubmit: TaskToSubmit;
    setTaskToSubmit: (task: TaskToSubmit | ((prev: TaskToSubmit) => TaskToSubmit)) => void;
    tasks: Task[];
    setTasks: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
    taskToEdit: Task | null;
    setTaskToEdit: (task: Task | null | ((prev: Task | null) => Task | null)) => void;
}

const useTaskStore = create<TaskStore>((set) => ({
    taskToSubmit: BASE_TASK_INFO,
    setTaskToSubmit: (task) =>
        set((state) => ({
            taskToSubmit: typeof task === "function" ? task(state.taskToSubmit) : task,
        })),
    tasks: [],
    setTasks: (tasks) =>
        set((state) => ({
            tasks: typeof tasks === "function" ? tasks(state.tasks) : tasks,
        })),
    taskToEdit: null,
    setTaskToEdit: (taskToEdit) =>
        set((state) => ({
            taskToEdit: typeof taskToEdit === "function" ? taskToEdit(state.taskToEdit) : taskToEdit,
        })),
}));

export default useTaskStore;
