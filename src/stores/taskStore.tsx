import { create } from 'zustand';
import type { Task, TaskToSubmit } from '../interfaces';

export const BASE_TASK_INFO: TaskToSubmit = { name: '', priority: 'medium' };
interface TaskStore {
    task: TaskToSubmit;
    setTask: (task: TaskToSubmit | ((prev: TaskToSubmit) => TaskToSubmit)) => void;
    tasks: Task[];
    setTasks: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
    taskToEdit: Task | null;
    setTaskToEdit: (task: Task | null | ((prev: Task | null) => Task | null)) => void;
}

const useTaskStore = create<TaskStore>((set) => ({
    task: BASE_TASK_INFO,
    setTask: (task) =>
        set((state) => ({
            task: typeof task === 'function' ? task(state.task) : task,
        })),
    tasks: [],
    setTasks: (tasks) =>
        set((state) => ({
            tasks: typeof tasks === 'function' ? tasks(state.tasks) : tasks,
        })),
    taskToEdit: null,
    setTaskToEdit: (taskToEdit) =>
        set((state) => ({
            taskToEdit: typeof taskToEdit === 'function' ? taskToEdit(state.taskToEdit) : taskToEdit,
        })),
}));

export default useTaskStore;
