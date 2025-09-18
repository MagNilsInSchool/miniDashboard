import StatusFilterFolder from "../components/StatusFilterFolder/StatusFilterFolder";
import useTaskStore from "../stores/taskStore";
import TaskItem from "../components/TaskItem/TaskItem";
import SearchAndSort from "../components/SearchAndSort/SearchAndSort";
import useTasks from "../hooks/useTasks";

const LandingPage: React.FC = () => {
    const { tasks, tasksToDisplay } = useTaskStore();
    const { handleSearchTasks, taskSearchInputRef, numberOfPendingTasks, numberOfCompletedTasks } = useTasks();

    return (
        <>
            <div className="content-wrapper landing-page">
                <SearchAndSort onChange={handleSearchTasks} value={taskSearchInputRef.current} />
                {tasksToDisplay.length !== 0 ? (
                    tasksToDisplay.map((task) => <TaskItem task={task} key={task.id} />)
                ) : taskSearchInputRef.current.length !== 0 ? (
                    <h2>{`No task matches: "${taskSearchInputRef.current}"`}</h2>
                ) : (
                    <div>
                        <StatusFilterFolder
                            img="/assets/images/pending.svg"
                            title="Pending"
                            description={`${numberOfPendingTasks} tasks to complete`}
                            status="pending"
                        />
                        <StatusFilterFolder
                            img="/assets/images/all.svg"
                            title="All"
                            description={`${tasks.length} tasks total`}
                        />
                        <StatusFilterFolder
                            img="/assets/images/completed.svg"
                            title="Completed"
                            description={`${numberOfCompletedTasks} tasks completed`}
                            status="completed"
                        />
                    </div>
                )}
            </div>
        </>
    );
};

export default LandingPage;
