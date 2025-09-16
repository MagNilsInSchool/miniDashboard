import "./taskitem.css";
import type { Task } from "../../interfaces";
import useTaskStore from "../../stores/taskStore";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

interface Props {
    task: Task;
    setTasksToDisplay: (tasks: Task[] | ((prev: Task[]) => Task[])) => void;
}
const TaskItem: React.FC<Props> = ({ task, setTasksToDisplay }) => {
    const navigate = useNavigate();
    const { setTask, setTaskToEdit, setTasks } = useTaskStore();
    const [status, setStatus] = useState<"pending" | "completed">(
        task.status ?? "pending"
    );
    const priorityColor = {
        high: "red",
        medium: "orange",
        low: "green",
    };
    const getFormattedDate = () => {
        return task.createdAt.toLocaleDateString();
    };

    const toggleStatus = () => {
        setStatus((prev) => (prev === "pending" ? "completed" : "pending"));
    };

    return (
        <article
            className={`task${
                status === "completed" ? " task--completed" : ""
            }`}
            onClick={toggleStatus}
        >
            <figure
                className={`task__priority-indicator task__priority-indicator--${
                    priorityColor[task.priority]
                }`}
            ></figure>
            <div className="task__info-wrapper">
                <h3 className="task__date">{getFormattedDate()}</h3>
                <h2 className="task__name">{task.name}</h2>
                {task.category && (
                    <p className="task__category">{task.category}</p>
                )}
                {task.description && (
                    <p className="task__description">{task.description}</p>
                )}
            </div>
            <div className="task__button-wrapper">
                <button
                    className="task__button task__button--edit"
                    onClick={() => {
                        setTaskToEdit(task);
                        setTask({
                            name: task.name,
                            category: task.category,
                            description: task.description,
                            priority: task.priority,
                        });
                        navigate("/addtask");
                    }}
                ></button>
                <button
                    className="task__button task__button--delete"
                    onClick={() => {
                        setTasks((prevTasks) =>
                            prevTasks.filter((t) => t.id !== task.id)
                        );
                        setTasksToDisplay((prevTasks) =>
                            prevTasks.filter((t) => t.id !== task.id)
                        );
                        console.log(`Task id ${task.id} is deleted!`);
                    }}
                ></button>
            </div>
        </article>
    );
};

export default TaskItem;
