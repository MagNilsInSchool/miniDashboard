import "./taskitem.css";
import type { Task } from "../../interfaces";
import useTasks from "../../hooks/useTasks";

interface Props {
    task: Task;
}
const TaskItem: React.FC<Props> = ({ task }) => {
    const { toggleTaskStatus, handleDeleteTask, handleTaskToEdit } = useTasks();

    const priorityColor = {
        high: "red",
        medium: "orange",
        low: "green",
    };

    const getFormattedDate = () => {
        return task.createdAt.toLocaleDateString();
    };
    return (
        <article
            className={`task${task.status === "completed" ? " task--completed" : ""}`}
            onClick={() => toggleTaskStatus(task)}>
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
                <button className="task__button task__button--edit" onClick={(e) => handleTaskToEdit(e, task)}></button>
                <button
                    className="task__button task__button--delete"
                    onClick={(e) => handleDeleteTask(e, task)}></button>
            </div>
        </article>
    );
};

export default TaskItem;
