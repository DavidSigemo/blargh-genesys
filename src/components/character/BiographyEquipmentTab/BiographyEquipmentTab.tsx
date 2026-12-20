import { useState } from "react";
import { Actor, PlayerSystemData } from "../../../types/actor";
import styles from "./BiographyEquipmentTab.module.css";
import { useUserActorPermission } from "@/hooks/useUser";
import { Motivations } from "./Motivations/Motivations";
import { Illustration } from "../../Illustration/Illustration";
import { CharacterDescription } from "./CharacterDescription/CharacterDescription";
import { Abilities } from "./Abilities/Abilities";
import { EquipmentLog } from "./EquipmentLog/EquipmentLog";
import { CriticalInjuries } from "./CriticalInjuries/CriticalInjuries";

interface BiographyEquipmentTabProps {
  actor: Actor<PlayerSystemData>;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onEditImage?: (fieldPath: string) => Promise<void>;
}

export function BiographyEquipmentTab({
  actor,
  onUpdateField,
  onEditImage,
}: BiographyEquipmentTabProps) {
  const userPermission = useUserActorPermission({ actor });
  const [draftValues, setDraftValues] = useState<Record<string, string>>(() => ({}));

  const getDraftValue = (key: string, fallback: string = "") => {
    return draftValues[key] ?? fallback;
  };

  const setDraftValue = (key: string, value: string) => {
    setDraftValues((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const biography = actor.system.biography || {};
  const motivations = biography.motivations || {};
  const equipment = biography.equipment || {};
  const criticalInjuries = biography.criticalInjuries || [
    { severities: [], result: "" },
    { severities: [], result: "" },
    { severities: [], result: "" },
    { severities: [], result: "" },
    { severities: [], result: "" },
    { severities: [], result: "" },
    { severities: [], result: "" },
    { severities: [], result: "" },
  ];

  const handleUpdateField = (fieldPath: string, value: any) => {
    onUpdateField({ fieldPath, value });
  };

  const updateInjury = (index: number, changes: Partial<(typeof criticalInjuries)[number]>) => {
    handleUpdateField(
      "system.biography.criticalInjuries",
      criticalInjuries.map((injury, i) => (i === index ? { ...injury, ...changes } : injury))
    );
  };

  return (
    <div key="biography-tab" className={styles.biographyContainer}>
      <Motivations
        motivations={motivations}
        getDraftValue={getDraftValue}
        setDraftValue={setDraftValue}
        handleUpdateField={handleUpdateField}
      />

      <div className={styles.twoColumnSection}>
        <Illustration fieldPath="system.biography.illustration" illustration={biography.illustration} onEditImage={onEditImage} />

        <CharacterDescription
          description={biography.description}
          getDraftValue={getDraftValue}
          setDraftValue={setDraftValue}
          handleUpdateField={handleUpdateField}
        />
      </div>

      <Abilities
        abilities={biography.archetypeAbilities}
        getDraftValue={getDraftValue}
        setDraftValue={setDraftValue}
        handleUpdateField={handleUpdateField}
      />

      <EquipmentLog equipment={equipment} handleUpdateField={handleUpdateField} />

      <CriticalInjuries
        criticalInjuries={criticalInjuries}
        updateInjury={updateInjury}
        userPermission={userPermission}
        getDraftValue={getDraftValue}
        setDraftValue={setDraftValue}
      />
    </div>
  );
}
