import "./taskitem.css";
import type { Task } from "../../interfaces";
import useTaskStore from "../../stores/taskStore";
import { useNavigate } from "react-router-dom";

interface Props {
    task: Task;
    setTasksToDisplay: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
}
const TaskItem: React.FC<Props> = ({ task, setTasksToDisplay }) => {
    const navigate = useNavigate();
    const { setTask, setTaskToEdit, setTasks } = useTaskStore();

    const priorityColor = {
        high: "red",
        medium: "orange",
        low: "green",
    };
    const getFormattedDate = () => {
        return task.createdAt.toLocaleDateString();
    };

    const toggleTaskStatus = (tasks: Task[]) => {
        const newStatus: "pending" | "completed" = task.status === "pending" ? "completed" : "pending";
        const updatedArrayWithNewStatus = tasks.map((t) => {
            if (t.id !== task.id) return t;
            return { ...t, status: newStatus };
        });
        return updatedArrayWithNewStatus;
    };

    const toggleStatus = (callback: (tasks: Task[]) => Task[]) => {
        setTasks(callback);
        setTasksToDisplay(callback);
    };

    return (
        <article
            className={`task${task.status === "completed" ? " task--completed" : ""}`}
            onClick={() => toggleStatus(toggleTaskStatus)}>
            <figure
                className={`task__priority-indicator task__priority-indicator--${
                    priorityColor[task.priority]
                }`}></figure>
            <div className="task__info-wrapper">
                <h3 className="task__date">{getFormattedDate()}</h3>
                <h2 className="task__name">{task.name}</h2>
                {task.category && <p className="task__category">{task.category}</p>}
                {task.description && <p className="task__description">{task.description}</p>}
            </div>
            <div className="task__button-wrapper">
                <button
                    className="task__button task__button--edit"
                    onClick={(e) => {
                        e.stopPropagation();
                        setTaskToEdit(task);
                        setTask({
                            name: task.name,
                            category: task.category,
                            description: task.description,
                            priority: task.priority,
                        });
                        navigate("/addtask");
                    }}></button>
                <button
                    className="task__button task__button--delete"
                    onClick={(e) => {
                        e.stopPropagation();
                        setTasks((prevTasks) => prevTasks.filter((t) => t.id !== task.id));
                        setTasksToDisplay((prevTasks) => prevTasks.filter((t) => t.id !== task.id));
                        console.log(`Task id ${task.id} is deleted!`);
                    }}></button>
            </div>
        </article>
    );
};

export default TaskItem;
