import { useNavigate } from "react-router-dom";
import Button from "../components/Button/Button";
import Header from "../components/Header/Header";
// import SearchAndSort from '../components/SearchAndSort/SearchAndSort';
import StatusFilterFolder from "../components/StatusFilterFolder/StatusFilterFolder";
import TextInput from "../components/TextInput/TextInput";
import { useRef, useState } from "react";
import useTaskStore from "../stores/taskStore";
import TaskItem from "../components/TaskItem/TaskItem";
import type { Task } from "../interfaces";

const LandingPage: React.FC = () => {
    const navigate = useNavigate();
    const [tasksToDisplay, setTasksToDisplay] = useState<Task[]>([]);
    const { tasks } = useTaskStore();
    const searchInputRef = useRef("");
    const handleSearch = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.value.length !== 0) {
            searchInputRef.current = e.target.value;
            setTasksToDisplay(
                tasks.filter(
                    (item) =>
                        item.category && item.category.includes(e.target.value)
                )
            );
        } else {
            setTasksToDisplay([]);
            searchInputRef.current = "";
        }
    };

    return (
        <>
            <Header
                title="Hello buddy!"
                subtitle="Loading..."
                quote="Loading..."
            />

            <main className="main">
                <div className="content-wrapper landing-page">
                    <TextInput
                        name="search"
                        description="SEARCH KEYWORD"
                        onChange={handleSearch}
                        value={searchInputRef.current}
                    />
                    {/* <SearchAndSort /> */}
                    {tasksToDisplay.length !== 0 ? (
                        tasksToDisplay.map((task) => (
                            <TaskItem
                                task={task}
                                key={task.id}
                                setTasksToDisplay={setTasksToDisplay}
                            />
                        ))
                    ) : searchInputRef.current.length !== 0 ? (
                        <h2>{`No task matches: "${searchInputRef.current}"`}</h2>
                    ) : (
                        <div>
                            <StatusFilterFolder
                                img="public/assets/images/poop.svg"
                                title="Pending"
                                description="5 tasks to complete"
                            />
                            <StatusFilterFolder
                                img="public/assets/images/poop.svg"
                                title="All"
                                description="55 tasks total"
                            />
                            <StatusFilterFolder
                                img="public/assets/images/poop.svg"
                                title="Completed"
                                description="5 tasks completed"
                            />
                        </div>
                    )}
                </div>
            </main>
            <footer className="footer ">
                <div className="footer__button-wrapper footer__button-wrapper--flex-end content-wrapper">
                    <Button
                        isDefault={true}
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
