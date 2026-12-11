import { Button } from "@/elements/Button/Button";
import styles from "./TopBar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDice } from "@fortawesome/free-solid-svg-icons";

interface TopBarProps {
  onRollDiceClick: () => void;
}

export const TopBar = ({ onRollDiceClick }: TopBarProps) => {
  return (
    <div className={styles.container}>
      <Button
        variant="primary"
        title="Roll Dice"
        onClick={onRollDiceClick}
        className={styles.rollDiceButton}
      >
        <FontAwesomeIcon icon={faDice} />
      </Button>
    </div>
  );
};
