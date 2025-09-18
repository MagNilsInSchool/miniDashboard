import Button from "../Button/Button";
import "./footer.css";

interface Props {
    buttonOneText: string;
    buttonOneFunction: () => void;
    isFirstButtonShowing: boolean;
    buttonTwoText: string;
    buttonTwoFunction: () => void;
}

const Footer: React.FC<Props> = ({
    buttonOneFunction,
    buttonOneText,
    isFirstButtonShowing,
    buttonTwoFunction,
    buttonTwoText,
}) => {
    return (
        <footer className="footer">
            <div className="footer__button-wrapper content-wrapper">
                {isFirstButtonShowing && <Button isDefault={false} text={buttonOneText} onClick={buttonOneFunction} />}

                <Button text={buttonTwoText} onClick={buttonTwoFunction} />
            </div>
        </footer>
    );
};

export default Footer;
