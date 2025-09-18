import { useNavigate } from "react-router-dom";
import Button from "../components/Button/Button";
import Header from "../components/Header/Header";
import StatusFilterFolder from "../components/StatusFilterFolder/StatusFilterFolder";
import useTaskStore from "../stores/taskStore";
import TaskItem from "../components/TaskItem/TaskItem";
import SearchAndSort from "../components/SearchAndSort/SearchAndSort";
import useTasks from "../hooks/useTasks";

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const { tasks, tasksToDisplay, setTasksToDisplay } = useTaskStore();
    const { handleSearchTasks, taskSearchInputRef, numberOfPendingTasks, numberOfCompletedTasks } = useTasks();

    return (
        <>
            <Header title="Hello buddy!" subtitle="Loading..." />
            <main className="main">
                <div className="content-wrapper landing-page">
                    <SearchAndSort onChange={handleSearchTasks} value={taskSearchInputRef.current} />
                    {tasksToDisplay.length !== 0 ? (
                        tasksToDisplay.map((task) => <TaskItem task={task} key={task.id} />)
                    ) : taskSearchInputRef.current.length !== 0 ? (
                        <h2>{`No task matches: "${taskSearchInputRef.current}"`}</h2>
                    ) : (
                        <div>
                            <StatusFilterFolder
                                img="/assets/images/poop.svg"
                                title="Pending"
                                description={`${numberOfPendingTasks} tasks to complete`}
                                status="pending"
                            />
                            <StatusFilterFolder
                                img="/assets/images/poop.svg"
                                title="All"
                                description={`${tasks.length} tasks total`}
                            />
                            <StatusFilterFolder
                                img="/assets/images/poop.svg"
                                title="Completed"
                                description={`${numberOfCompletedTasks} tasks completed`}
                                status="completed"
                            />
                        </div>
                    )}
                </div>
            </main>
            <footer className="footer ">
                <div className="footer__button-wrapper  content-wrapper">
                    {tasksToDisplay.length > 0 && (
                        <Button
                            isDefault={false}
                            text="CLEAR"
                            onClick={() => {
                                taskSearchInputRef.current = "";
                                setTasksToDisplay([]);
                            }}
                        />
                    )}

                    <Button
                        text="ADD"
                        onClick={() => {
                            navigate("/addtask");
                        }}
                    />
                </div>
            </footer>
        </>
    );
};

export default LandingPage;
