import { Panel } from "@/elements/Panel/Panel";
import { Button } from "@/elements/Button/Button";
import styles from "./Illustration.module.css";

export interface IllustrationProps {
  fieldPath: string;
  illustration?: string;
  onEditImage?: (fieldPath: string) => Promise<void>;
}

export const Illustration = ({
  fieldPath,
  illustration,
  onEditImage,
}: IllustrationProps) => {
  return (
    <Panel
      title="Character Illustration"
      className={styles.illustrationSection}
      bodyClassName={styles.illustrationContainer}
    >
      {illustration && (
        <img src={illustration} alt="Character" className={styles.illustrationImage} />
      )}
      <Button onClick={() => onEditImage?.(fieldPath)}>Browse Image</Button>
    </Panel>
  );
};
