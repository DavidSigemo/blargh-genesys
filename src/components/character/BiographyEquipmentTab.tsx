import { Fragment } from "react";
import { Actor } from "../../types/actor";
import styles from "./BiographyEquipmentTab.module.css";
import { Button } from "../../elements/Button/Button";
import { TextInput } from "../../elements/TextInput/TextInput";
import { TextArea } from "../../elements/TextArea/TextArea";
import { Field } from "../../elements/Field/Field";
import { Panel } from "../../elements/Panel/Panel";
import { capitalizeFirst } from "../../utils/stringUtils";

const MOTIVATIONS = ["strength", "flaw", "desire", "fear"] as const;

const DESCRIPTION_FIELDS = [
  { key: "gender", label: "Gender" },
  { key: "age", label: "Age" },
  { key: "height", label: "Height" },
  { key: "build", label: "Build" },
  { key: "hair", label: "Hair" },
  { key: "eyes", label: "Eyes" },
] as const;

interface BiographyEquipmentTabProps {
  actor: Actor;
  onUpdateField: (payload: { fieldPath: string; value: any }) => void;
  onEditImage?: (fieldPath: string) => Promise<void>;
}

export function BiographyEquipmentTab({
  actor,
  onUpdateField,
  onEditImage,
}: BiographyEquipmentTabProps) {
  const biography = actor.system.biography || {};
  const motivations = biography.motivations || {};
  const description = biography.description || {};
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
  console.log("criticalInjuries", criticalInjuries);

  const handleUpdateField = (fieldPath: string, value: any) => {
    onUpdateField({ fieldPath, value });
  };

  // Builds a new list rather than editing the actor's own injury objects
  const updateInjury = (index: number, changes: Partial<(typeof criticalInjuries)[number]>) => {
    handleUpdateField(
      "system.biography.criticalInjuries",
      criticalInjuries.map((injury, i) => (i === index ? { ...injury, ...changes } : injury))
    );
  };

  return (
    <div className={styles["biographyContainer"]}>
      <Panel title="Motivations" bodyClassName={styles["motivationsGrid"]}>
        {MOTIVATIONS.map((motivation) => {
          const label = capitalizeFirst(motivation);
          return (
            <div key={motivation} className={styles["motivationItem"]}>
              <Field label={label}>
                <TextInput
                  className={styles["input"]}
                  value={motivations[motivation]?.title || ""}
                  onCommit={(value) =>
                    handleUpdateField(`system.biography.motivations.${motivation}.title`, value)
                  }
                  placeholder={`Enter ${motivation}...`}
                />
              </Field>
              <TextArea
                aria-label={`${label} description`}
                className={styles["textarea"]}
                value={motivations[motivation]?.description || ""}
                onCommit={(value) =>
                  handleUpdateField(`system.biography.motivations.${motivation}.description`, value)
                }
                placeholder={`Describe your ${motivation}...`}
                rows={3}
              />
            </div>
          );
        })}
      </Panel>

      <div className={styles["twoColumnSection"]}>
        <Panel
          title="Character Illustration"
          className={styles["illustrationSection"]}
          bodyClassName={styles["illustrationContainer"]}
        >
          {biography.illustration && (
            <img src={biography.illustration} alt="Character" className={styles["illustrationImage"]} />
          )}
          <Button onClick={() => onEditImage?.("system.biography.illustration")}>Browse Image</Button>
        </Panel>

        <Panel title="Character Description" bodyClassName={styles["fieldStack"]}>
          <div className={styles["descriptionGrid"]}>
            {DESCRIPTION_FIELDS.map((field) => (
              <Field key={field.key} label={field.label}>
                <TextInput
                  className={styles["input"]}
                  value={description[field.key] || ""}
                  onCommit={(value) =>
                    handleUpdateField(`system.biography.description.${field.key}`, value)
                  }
                  placeholder={`Enter ${field.label.toLowerCase()}...`}
                />
              </Field>
            ))}
          </div>
          <Field label="Notable Features">
            <TextArea
              className={styles["textarea"]}
              value={description.notableFeatures || ""}
              onCommit={(value) =>
                handleUpdateField("system.biography.description.notableFeatures", value)
              }
              placeholder="Describe any notable features..."
              rows={4}
            />
          </Field>
        </Panel>
      </div>

      <Panel title="Archetype/Species Abilities">
        <TextArea
          aria-label="Archetype/Species Abilities"
          className={styles["textarea"]}
          value={biography.archetypeAbilities || ""}
          onCommit={(value) => handleUpdateField("system.biography.archetypeAbilities", value)}
          placeholder="Describe your archetype or species abilities..."
          rows={5}
        />
      </Panel>

      <Panel title="Equipment Log" bodyClassName={styles["fieldStack"]}>
        <Field label="Money">
          <TextInput
            className={styles["input"]}
            value={equipment.money || ""}
            onCommit={(value) => handleUpdateField("system.biography.equipment.money", value)}
            placeholder="Enter amount..."
          />
        </Field>
        <Field label="Weapons & Armor">
          <TextArea
            className={styles["textarea"]}
            value={equipment.weaponsArmor || ""}
            onCommit={(value) => handleUpdateField("system.biography.equipment.weaponsArmor", value)}
            placeholder="List your weapons and armor..."
            rows={5}
          />
        </Field>
        <Field label="Personal Gear">
          <TextArea
            className={styles["textarea"]}
            value={equipment.personalGear || ""}
            onCommit={(value) => handleUpdateField("system.biography.equipment.personalGear", value)}
            placeholder="List your personal gear..."
            rows={5}
          />
        </Field>
      </Panel>

      <Panel title="Critical Injuries" bodyClassName={styles["injuriesGrid"]}>
        {criticalInjuries.map((injury, index) => (
          <div key={index} className={styles["injuryColumn"]}>
            {index === 0 || index === 1 ? (
              <div className={styles["injuryHeaderRow"]}>
                <div className={styles["headerCell"]}>Severity</div>
                <div className={styles["headerCell"]}>Result</div>
              </div>
            ) : null}
            <div className={styles["injuryRow"]}>
              <div className={styles["severityCheckboxes"]}>
                {[1, 2, 3, 4].map((severity) => (
                  <Fragment key={severity}>
                    <input
                      type="checkbox"
                      aria-label={`Injury ${index + 1} severity ${severity}`}
                      checked={(injury.severities || []).includes(severity)}
                      onChange={() => {
                        const severities = injury.severities || [];
                        updateInjury(index, {
                          severities: severities.includes(severity)
                            ? severities.filter((s) => s !== severity)
                            : [...severities, severity],
                        });
                      }}
                    />
                  </Fragment>
                ))}
              </div>
              <TextInput
                aria-label={`Injury ${index + 1} result`}
                className={styles["input"]}
                value={injury.result || ""}
                onCommit={(value) => updateInjury(index, { result: value })}
                placeholder="Enter injury result..."
              />
            </div>
          </div>
        ))}
      </Panel>
    </div>
  );
}
