import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { PermissionGate } from "../shared/PermissionGate";
import classNames from "classnames";
import styles from "./TabNavigation.module.css";
import { Button } from "@/elements/Button/Button";
import { useContext, useEffect, useState } from "react";
import { PlayerContext } from "@/context/PlayerContext";
import { useUserActorPermission } from "@/hooks/useUser";

export interface TabNavigationProps {
    updateCurrentTab: (tab: "stats" | "biography" | "talents") => void;
}

export function TabNavigation({ updateCurrentTab }: TabNavigationProps) {
  const [activeTab, setActiveTab] = useState<"stats" | "biography" | "talents">(() => {
    const saved = localStorage.getItem("characterSheetActiveTab");
    return (saved as "stats" | "biography" | "talents") || "stats";
  });

  const handleTabChange = (tab: "stats" | "biography" | "talents") => {
    setActiveTab(tab);
    localStorage.setItem("characterSheetActiveTab", tab);
    updateCurrentTab(tab);
  };

  const { actor } = useContext(PlayerContext) || {};
  const permission = useUserActorPermission({ actor });

  useEffect(() => {
    if (actor && permission < DocumentOwnershipLevelEnum.Observer) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setActiveTab("stats");
    }
  }, [actor, permission]);

  if (!actor) {
    return null;
  }

  return (
    <PermissionGate actor={actor} required={DocumentOwnershipLevelEnum.Observer}>
      <div className={styles.tabNavigation}>
        <Button
          variant="ghost"
          size="lg"
          className={classNames(styles.tabButton, {
            [styles.active]: activeTab === "stats",
          })}
          onClick={() => handleTabChange("stats")}
          permissionToEdit={DocumentOwnershipLevelEnum.Observer}
        >
          Stats & Skills
        </Button>
        <Button
          variant="ghost"
          size="lg"
          className={classNames(styles.tabButton, {
            [styles.active]: activeTab === "biography",
          })}
          onClick={() => handleTabChange("biography")}
          permissionToEdit={DocumentOwnershipLevelEnum.Observer}
        >
          Biography & Equipment
        </Button>
        <Button
          variant="ghost"
          size="lg"
          className={classNames(styles.tabButton, {
            [styles.active]: activeTab === "talents",
          })}
          onClick={() => handleTabChange("talents")}
          permissionToEdit={DocumentOwnershipLevelEnum.Observer}
        >
          Talents
        </Button>
      </div>
    </PermissionGate>
  );
}
