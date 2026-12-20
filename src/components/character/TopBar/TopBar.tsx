import { Button } from "@/elements/Button/Button";
import styles from "./TopBar.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDice } from "@fortawesome/free-solid-svg-icons";
import { PermissionGate } from "@/components/shared/PermissionGate";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { useContext } from "react";
import { PlayerContext } from "@/context/PlayerContext";

interface TopBarProps {
  onRollDiceClick: () => void;
}

export const TopBar = ({ onRollDiceClick }: TopBarProps) => {
  const { actor } = useContext(PlayerContext);

  return (
    <PermissionGate actor={actor} required={DocumentOwnershipLevelEnum.Owner}>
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
    </PermissionGate>
  );
};
