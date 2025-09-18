import { useState } from "react";
import TextInput from "../TextInput/TextInput";
import "./searchAndSort.css";
import useTasks from "../../hooks/useTasks";
import useTaskStore from "../../stores/taskStore";
interface Props {
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    value: string;
}
const SearchAndSort: React.FC<Props> = ({ onChange, value }) => {
    const [isDateClicked, setDateClicked] = useState(false);
    const [isPriorityClicked, setPriorityClicked] = useState(false);
    const { tasksToDisplay } = useTaskStore();
    const { handleSortTasksByDate, handleSortTasksByPriority } = useTasks();

    return (
        <div>
            <TextInput name="search" description="SEARCH KEYWORD" onChange={onChange} value={value} />
            {tasksToDisplay.length > 0 && (
                <div className="sort-container">
                    <button
                        className="button-date"
                        onClick={() => handleSortTasksByDate(isDateClicked, setDateClicked)}>
                        DATE
                        <img
                            className={isDateClicked ? "image-rotated" : "image"}
                            src="/assets/images/arrow-up.svg"
                            alt="arrow up"
                        />
                    </button>
                    <button
                        className="button-priority"
                        onClick={() => handleSortTasksByPriority(isPriorityClicked, setPriorityClicked)}>
                        PRIORITY
                        <img
                            className={isPriorityClicked ? "image-rotated" : "image"}
                            src="/assets/images/arrow-down.svg"
                            alt="arrow down"
                        />
                    </button>
                </div>
            )}
        </div>
    );
};

export default SearchAndSort;
