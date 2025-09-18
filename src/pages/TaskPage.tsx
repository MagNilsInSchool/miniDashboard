import { useNavigate } from "react-router-dom";
import Button from "../components/Button/Button";
import Header from "../components/Header/Header";
import TaskForm from "../components/TaskForm/TaskForm";
import useTaskStore, { BASE_TASK_INFO } from "../stores/taskStore";
import { useState } from "react";
import useTasks from "../hooks/useTasks";

const TaskPage: React.FC = () => {
    const navigate = useNavigate();
    const { setTaskToSubmit, taskToEdit, setTaskToEdit } = useTaskStore();
    const { handleAddTask, handleAddEditedTask } = useTasks();
    const [isShowingRequiredError, setIsShowingRequiredError] = useState(false);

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
                        onClick={() =>
                            taskToEdit
                                ? handleAddEditedTask(setIsShowingRequiredError)
                                : handleAddTask(setIsShowingRequiredError)
                        }
                    />
                </div>
            </footer>
        </>
    );
};

export default TaskPage;
