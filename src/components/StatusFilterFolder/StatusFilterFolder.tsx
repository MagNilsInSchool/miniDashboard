import useTasks from "../../hooks/useTasks";
import "./statusFilterFolder.css";

interface Props {
    img: string;
    title: string;
    description: string;
    status?: "all" | "pending" | "completed";
}

const StatusFilterFolder: React.FC<Props> = ({ img, title, description, status = "all" }) => {
    const { handleFilterByKeyword } = useTasks();

    return (
        <article className="status-folder" onClick={() => handleFilterByKeyword(status)}>
            <img src={img} alt="poop" />
            <div>
                <h2 className="status-folder-title">{title}</h2>
                <p className="status-folder-desc">{description}</p>
            </div>
        </article>
    );
};

export default StatusFilterFolder;
