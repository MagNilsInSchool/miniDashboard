import { useState } from "react";
import TextInput from "../TextInput/TextInput";
import "./searchAndSort.css";

const SearchAndSort = () => {
    const [isDateCliked, setDateClicked] = useState(false);
    const [isPriorityCliked, setPriorityClicked] = useState(false);

    const handleDateButtonsClick = () => {
        setDateClicked((prev) => !prev)
    }

    const handlePriorityButtonsClick = () => {
        setPriorityClicked((prev) => !prev)
    }

    return (
        <div>
            <TextInput description="SEARCH" />
            <div className="sort-container">
                <button className="button-date"
                onClick={handleDateButtonsClick}>
                    DATE
                    <img className={isDateCliked ? "image-rotated" : "image"} src="public/assets/images/arrow-up.svg" alt="arrow up" />
                </button>
                <button className="button-priority"
                onClick={handlePriorityButtonsClick}>
                    PRIORITY
                    <img className={isPriorityCliked ? "image-rotated" : "image"} src="public/assets/images/arrow-down.svg" alt="arrow down" />
                </button>
            </div>
        </div>
    )
}

export default SearchAndSort