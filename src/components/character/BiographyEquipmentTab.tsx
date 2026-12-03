import { useRef, useEffect, Fragment } from "react";
import { Actor } from "../../types/actor";
import styles from "./BiographyEquipmentTab.module.css";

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

  const focusedInputRef = useRef<{ id: string; selectionStart: number } | null>(null);

  useEffect(() => {
    if (focusedInputRef.current) {
      const input = document.querySelector(`[data-input-id="${focusedInputRef.current.id}"]`) as
        HTMLInputElement | HTMLTextAreaElement;
      if (input) {
        setTimeout(() => {
          input.focus();
          input.setSelectionRange(
            focusedInputRef.current!.selectionStart,
            focusedInputRef.current!.selectionStart
          );
        }, 0);
      }
    }
  });

  const handleUpdateField = (fieldPath: string, value: any) => {
    onUpdateField({ fieldPath, value });
  };

  return (
    <div className={styles["biographyContainer"]}>
      {/* Motivations Section */}
      <div className={styles["section"]}>
        <h3 className={styles["sectionTitle"]}>Motivations</h3>
        <div className={styles["motivationsGrid"]}>
          {["strength", "flaw", "desire", "fear"].map((motivation) => (
            <div key={motivation} className={styles["motivationItem"]}>
              <label className={styles["label"]}>
                {motivation.charAt(0).toUpperCase() + motivation.slice(1)}
              </label>
              <input
                type="text"
                className={styles["input"]}
                data-input-id={`motivations-${motivation}-title`}
                value={motivations[motivation as keyof typeof motivations]?.title || ""}
                onChange={(e) => {
                  focusedInputRef.current = {
                    id: `motivations-${motivation}-title`,
                    selectionStart: e.currentTarget.selectionStart ?? 0,
                  };
                  handleUpdateField(
                    `system.biography.motivations.${motivation}.title`,
                    e.target.value
                  );
                }}
                placeholder={`Enter ${motivation}...`}
              />
              <textarea
                className={styles["textarea"]}
                data-input-id={`motivations-${motivation}-description`}
                value={motivations[motivation as keyof typeof motivations]?.description || ""}
                onChange={(e) => {
                  focusedInputRef.current = {
                    id: `motivations-${motivation}-description`,
                    selectionStart: e.currentTarget.selectionStart ?? 0,
                  };
                  handleUpdateField(
                    `system.biography.motivations.${motivation}.description`,
                    e.target.value
                  );
                }}
                placeholder={`Describe your ${motivation}...`}
                rows={3}
              />
            </div>
          ))}
        </div>
      </div>

      <div className={styles["twoColumnSection"]}>
        {/* Character Illustration */}
        <div className={styles["illustrationSection"]}>
          <h3 className={styles["sectionTitle"]}>Character Illustration</h3>
          <div className={styles["illustrationContainer"]}>
            {biography.illustration && (
              <img
                src={biography.illustration}
                alt="Character"
                className={styles["illustrationImage"]}
              />
            )}
            <button
              type="button"
              onClick={() => onEditImage?.("system.biography.illustration")}
              style={{
                padding: "8px 15px",
                background: "#505050",
                border: "1px solid #606060",
                color: "#e0e0e0",
                borderRadius: "3px",
                cursor: "pointer",
                fontWeight: 600,
              }}
            >
              Browse Image
            </button>
          </div>
        </div>

        {/* Character Description */}
        <div className={styles["section"]}>
          <h3 className={styles["sectionTitle"]}>Character Description</h3>
          <div className={styles["descriptionGrid"]}>
            {[
              { key: "gender", label: "Gender" },
              { key: "age", label: "Age" },
              { key: "height", label: "Height" },
              { key: "build", label: "Build" },
              { key: "hair", label: "Hair" },
              { key: "eyes", label: "Eyes" },
            ].map((field) => (
              <div key={field.key} className={styles["formGroup"]}>
                <label className={styles["label"]}>{field.label}</label>
                <input
                  type="text"
                  className={styles["input"]}
                  data-input-id={`description-${field.key}`}
                  value={description[field.key as keyof typeof description] || ""}
                  onChange={(e) => {
                    focusedInputRef.current = {
                      id: `description-${field.key}`,
                      selectionStart: e.currentTarget.selectionStart ?? 0,
                    };
                    handleUpdateField(`system.biography.description.${field.key}`, e.target.value);
                  }}
                  placeholder={`Enter ${field.label.toLowerCase()}...`}
                />
              </div>
            ))}
          </div>
          <div className={styles["formGroup"]}>
            <label className={styles["label"]}>Notable Features</label>
            <textarea
              className={styles["textarea"]}
              data-input-id="description-notableFeatures"
              value={description.notableFeatures || ""}
              onChange={(e) => {
                focusedInputRef.current = {
                  id: "description-notableFeatures",
                  selectionStart: e.currentTarget.selectionStart ?? 0,
                };
                handleUpdateField("system.biography.description.notableFeatures", e.target.value);
              }}
              placeholder="Describe any notable features..."
              rows={4}
            />
          </div>
        </div>
      </div>

      {/* Archetype/Species Abilities */}
      <div className={styles["section"]}>
        <h3 className={styles["sectionTitle"]}>Archetype/Species Abilities</h3>
        <textarea
          className={styles["textarea"]}
          data-input-id="archetypeAbilities"
          value={biography.archetypeAbilities || ""}
          onChange={(e) => {
            focusedInputRef.current = {
              id: "archetypeAbilities",
              selectionStart: e.currentTarget.selectionStart,
            };
            handleUpdateField("system.biography.archetypeAbilities", e.target.value);
          }}
          placeholder="Describe your archetype or species abilities..."
          rows={5}
        />
      </div>

      {/* Equipment Log */}
      <div className={styles["section"]}>
        <h3 className={styles["sectionTitle"]}>Equipment Log</h3>
        <div className={styles["formGroup"]}>
          <label className={styles["label"]}>Money</label>
          <input
            type="text"
            className={styles["input"]}
            data-input-id="equipment-money"
            value={equipment.money || ""}
            onChange={(e) => {
              focusedInputRef.current = {
                id: "equipment-money",
                selectionStart: e.currentTarget.selectionStart ?? 0,
              };
              handleUpdateField("system.biography.equipment.money", e.target.value);
            }}
            placeholder="Enter amount..."
          />
        </div>
        <div className={styles["formGroup"]}>
          <label className={styles["label"]}>Weapons & Armor</label>
          <textarea
            className={styles["textarea"]}
            data-input-id="equipment-weaponsArmor"
            value={equipment.weaponsArmor || ""}
            onChange={(e) => {
              focusedInputRef.current = {
                id: "equipment-weaponsArmor",
                selectionStart: e.currentTarget.selectionStart ?? 0,
              };
              handleUpdateField("system.biography.equipment.weaponsArmor", e.target.value);
            }}
            placeholder="List your weapons and armor..."
            rows={5}
          />
        </div>
        <div className={styles["formGroup"]}>
          <label className={styles["label"]}>Personal Gear</label>
          <textarea
            className={styles["textarea"]}
            data-input-id="equipment-personalGear"
            value={equipment.personalGear || ""}
            onChange={(e) => {
              focusedInputRef.current = {
                id: "equipment-personalGear",
                selectionStart: e.currentTarget.selectionStart ?? 0,
              };
              handleUpdateField("system.biography.equipment.personalGear", e.target.value);
            }}
            placeholder="List your personal gear..."
            rows={5}
          />
        </div>
      </div>

      {/* Critical Injuries */}
      <div className={styles["section"]}>
        <h3 className={styles["sectionTitle"]}>Critical Injuries</h3>
        <div className={styles["injuriesGrid"]}>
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
                        checked={(injury.severities || []).includes(severity)}
                        onChange={() => {
                          const updated = [...criticalInjuries];
                          const severities = updated[index].severities || [];
                          if (severities.includes(severity)) {
                            updated[index].severities = severities.filter((s) => s !== severity);
                          } else {
                            updated[index].severities = [...severities, severity];
                          }
                          handleUpdateField("system.biography.criticalInjuries", updated);
                        }}
                      />
                    </Fragment>
                  ))}
                </div>
                <input
                  type="text"
                  className={styles["input"]}
                  data-input-id={`injury-result-${index}`}
                  value={injury.result || ""}
                  onChange={(e) => {
                    focusedInputRef.current = {
                      id: `injury-result-${index}`,
                      selectionStart: e.currentTarget.selectionStart ?? 0,
                    };
                    const updated = [...criticalInjuries];
                    updated[index].result = e.target.value;
                    handleUpdateField("system.biography.criticalInjuries", updated);
                  }}
                  placeholder="Enter injury result..."
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
