import { Panel } from "@/elements/Panel/Panel";
import { Button } from "@/elements/Button/Button";
import styles from "./CharacterIllustration.module.css";

export interface CharacterIllustrationProps {
  illustration?: string;
  onEditImage?: (fieldPath: string) => Promise<void>;
}

export const CharacterIllustration = ({
  illustration,
  onEditImage,
}: CharacterIllustrationProps) => {
  return (
    <Panel
      title="Character Illustration"
      className={styles.illustrationSection}
      bodyClassName={styles.illustrationContainer}
    >
      {illustration && (
        <img src={illustration} alt="Character" className={styles.illustrationImage} />
      )}
      <Button onClick={() => onEditImage?.("system.biography.illustration")}>Browse Image</Button>
    </Panel>
  );
};
