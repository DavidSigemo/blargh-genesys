import { Panel } from "@/elements/Panel/Panel";
import { Fragment } from "react";
import { TextInput } from "@/elements/TextInput/TextInput";
import styles from "./CriticalInjuries.module.css";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";

export interface CriticalInjuriesProps {
  criticalInjuries: { severities: number[]; result: string }[];
  updateInjury: (index: number, changes: Partial<{ severities: number[]; result: string }>) => void;
  userPermission: number;
  getDraftValue: (key: string, fallback?: string) => string;
  setDraftValue: (key: string, value: string) => void;
}

export function CriticalInjuries({
  criticalInjuries,
  updateInjury,
  userPermission,
  getDraftValue,
  setDraftValue,
}: CriticalInjuriesProps) {
  return (
    <Panel title="Critical Injuries" bodyClassName={styles.injuriesGrid}>
      {criticalInjuries.map((injury, index) => (
        <div key={index} className={styles.injuryColumn}>
          {index === 0 || index === 1 ? (
            <div className={styles.injuryHeaderRow}>
              <div className={styles.headerCell}>Severity</div>
              <div className={styles.headerCell}>Result</div>
            </div>
          ) : null}
          <div className={styles.injuryRow}>
            <div className={styles.severityCheckboxes}>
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
                    disabled={userPermission < DocumentOwnershipLevelEnum.Owner}
                  />
                </Fragment>
              ))}
            </div>
            <TextInput
              aria-label={`Injury ${index + 1} result`}
              className={styles.input}
              value={getDraftValue(`injury-${index}`, injury.result || "")}
              onChange={(value) => setDraftValue(`injury-${index}`, value)}
              onCommit={(value) => updateInjury(index, { result: value })}
              placeholder="Enter injury result..."
            />
          </div>
        </div>
      ))}
    </Panel>
  );
}
