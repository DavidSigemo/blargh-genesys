import { ReactNode } from "react";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";
import { Actor } from "@/types/actor";
import { useUserActorPermission } from "@/hooks/useUser";

interface PermissionGateProps {
  actor: Actor;
  required: DocumentOwnershipLevelEnum;
  children: ReactNode;
  fallback?: ReactNode;
}

export const PermissionGate = ({
  actor,
  required,
  children,
  fallback = null,
}: PermissionGateProps) => {
  const level = useUserActorPermission({ actor });
  return <>{level >= required ? children : fallback}</>;
};
