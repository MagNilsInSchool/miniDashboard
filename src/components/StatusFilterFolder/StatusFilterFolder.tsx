import "./statusFilterFolder.css";

interface Props {
    img: string, 
    title: string,
    description: string
}

const StatusFilterFolder:React.FC<Props> = ({img, title, description}) => {
    return (
        <article className="status-folder">
            <img src={img} alt="poop" />
            <div>
                <h2 className="status-folder-title">{title}</h2>
                <p className="status-folder-desc">{description}</p>
            </div>
        </article>
    )
}

export default StatusFilterFolder