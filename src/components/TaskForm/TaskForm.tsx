import type { TaskToSubmit } from "../../interfaces";
import useTaskStore from "../../stores/taskStore";
import TextInput from "../TextInput/TextInput";
import "./taskform.css";
interface Props {
    isShowingRequiredError: boolean;
}
const TaskForm: React.FC<Props> = ({ isShowingRequiredError }) => {
    const { setTaskToSubmit, taskToSubmit, taskToEdit } = useTaskStore();

    // AI helped with typing the react events for the inputfields.
    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
        const { name, value } = e.target;

        setTaskToSubmit((prev: TaskToSubmit) => ({ ...prev, [name]: value }));
    };

    return (
        <form className="taskform">
            <TextInput
                required={true}
                name={"name"}
                description={taskToEdit ? taskToSubmit.name : "NAME*"}
                onChange={handleChange}
                isShowingRequiredError={isShowingRequiredError}
                value={taskToSubmit.name}
            />
            <TextInput
                name={"category"}
                description={taskToSubmit && taskToSubmit.category ? taskToSubmit.category : "CATEGORY"}
                onChange={handleChange}
                value={taskToSubmit.category}
            />
            <select
                name="priority"
                id="priority"
                className="taskform__priority-selection "
                onChange={handleChange}
                defaultValue={taskToEdit ? taskToSubmit.priority : ""}>
                <option value="" disabled hidden>
                    PRIORITY
                </option>
                <option value="high" className="taskform__priority-option">
                    HIGH
                </option>
                <option value="medium" className="taskform__priority-option">
                    MEDIUM
                </option>
                <option value="low" className="taskform__priority-option">
                    LOW
                </option>
            </select>
            <textarea
                name="description"
                id="description"
                className="taskform__description"
                placeholder={"DESCRIPTION"}
                onChange={handleChange}
                value={taskToSubmit.description}></textarea>
        </form>
    );
};

export default TaskForm;
