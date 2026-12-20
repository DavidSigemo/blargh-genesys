import { Field } from "@/elements/Field/Field";
import { Actor, VehicleSystemData } from "../../types/actor";
import styles from "./VehicleSheet.module.css";
import { TextInput } from "@/elements/TextInput/TextInput";
import { Panel } from "@/elements/Panel/Panel";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { GeneralInfo } from "./General/GeneralInfo";
import { DefenseInfo } from "./Defense/DefenseInfo";
import { WeaponInfo } from "./WeaponInfo/WeaponInfo";
import { Illustration } from "../Illustration/Illustration";
import { TextArea } from "@/elements/TextArea/TextArea";

export interface VehicleSheetProps {
  actor: Actor<VehicleSystemData>;
  onUpdateField: (payload: { fieldPath: string; value: any; isRankToggle?: boolean }) => void;
  onEditImage?: (fieldPath: string) => Promise<void>;
}

export const VehicleSheet = ({ actor, onUpdateField, onEditImage }: VehicleSheetProps) => {
  return (
    <div className={styles.genesysVehicleSheet}>
      <div className={styles.twoColumnSection}>
        <Panel title="About" className={styles.aboutPanel} bodyClassName={styles.aboutPanelBody}>
          <Field label="Name" name="name" hint="Enter the vehicle's name">
            <TextInput
              value={actor.name}
              onChange={(value) => onUpdateField({ fieldPath: "name", value })}
              onCommit={(value) => onUpdateField({ fieldPath: "name", value })}
              placeholder="Enter vehicle name"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
            />
          </Field>
          <Field
            label="Description"
            name="system.description"
            hint="Enter the vehicle's description"
            className={styles.descriptionSection}
          >
            <TextArea
              value={actor.system.description || ""}
              onChange={(value) => onUpdateField({ fieldPath: "system.description", value })}
              onCommit={(value) => onUpdateField({ fieldPath: "system.description", value })}
              placeholder="Enter vehicle description"
              permissionToEdit={DocumentOwnershipLevelEnum.Owner}
              className={styles.descriptionInput}
            />
          </Field>
        </Panel>
        <Illustration
          fieldPath="img"
          illustration={actor.img || "icons/svg/mystery-man.svg"}
          onEditImage={onEditImage}
        />
      </div>

      <GeneralInfo actor={actor} onUpdateField={onUpdateField} />

      <DefenseInfo actor={actor} onUpdateField={onUpdateField} />

      <WeaponInfo actor={actor} onUpdateField={onUpdateField} />
    </div>
  );
};
