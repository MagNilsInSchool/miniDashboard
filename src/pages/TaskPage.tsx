import { useNavigate } from "react-router-dom";
import Button from "../components/Button/Button";
import Header from "../components/Header/Header";
import TaskForm from "../components/TaskForm/TaskForm";
import useTaskStore, { BASE_TASK_INFO } from "../stores/taskStore";
import { useState } from "react";
import { createIdFromTaskArray } from "../utils";

const TaskPage: React.FC = () => {
    const navigate = useNavigate();
    const { taskToSubmit, setTaskToSubmit, tasks, setTasks, taskToEdit, setTaskToEdit } = useTaskStore();
    const [isShowingRequiredError, setIsShowingRequiredError] = useState(false);
    // Should move button inside form when refactoring.

    const handleFormSubmit = () => {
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

    const handleEditTask = () => {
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

    return (
        <>
            <Header title="Add new task" subtitle="Fill in information about your task." />
            <main className="main content-wrapper">
                <TaskForm isShowingRequiredError={isShowingRequiredError} />
            </main>
            <footer className="footer">
                <div className="footer__button-wrapper content-wrapper">
                    <Button
                        isDefault={false}
                        text="BACK"
                        onClick={() => {
                            navigate("/");
                            if (taskToEdit) {
                                setTaskToEdit(null);
                                setTaskToSubmit(BASE_TASK_INFO);
                            }
                        }}
                    />
                    <Button
                        text={taskToEdit ? "SAVE" : "ADD"}
                        onClick={taskToEdit ? handleEditTask : handleFormSubmit}
                    />
                </div>
            </footer>
        </>
    );
};

export default TaskPage;
