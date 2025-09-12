import { create } from 'zustand';
import type { Task, TaskToSubmit } from '../interfaces';

interface TaskStore {
    task: TaskToSubmit;
    setTask: (task: TaskToSubmit | ((prev: TaskToSubmit) => TaskToSubmit)) => void;
    tasks: Task[];
    setTasks: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
}

const useTaskStore = create<TaskStore>((set) => ({
    task: { name: '', priority: 'medium' },
    setTask: (task) =>
        set((state) => ({
            task: typeof task === 'function' ? task(state.task) : task,
        })),
    tasks: [],
    setTasks: (tasks) =>
        set((state) => ({
            tasks: typeof tasks === 'function' ? tasks(state.tasks) : tasks,
        })),
}));

export default useTaskStore;
