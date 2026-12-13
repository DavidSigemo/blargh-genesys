import { Actor } from "./../types/actor";
import { DocumentOwnershipLevelEnum } from "@/types/documentOwnershipLevel";

export interface useUserPermissionOptions {
  actor?: Actor;
}

const defaultPermission = "default";

export const useUserActorPermission = ({
  actor,
}: useUserPermissionOptions): DocumentOwnershipLevelEnum => {
  if (!actor) {
    return DocumentOwnershipLevelEnum.Owner;
  }
  const currentUser = game.user;
  if (!currentUser) {
    return DocumentOwnershipLevelEnum.Inherit;
  }
  
  if (currentUser.isGM) {
    return DocumentOwnershipLevelEnum.Owner;
  }

  const permission = currentUser?._id ? actor.ownership[currentUser._id] : undefined;
  return permission ?? actor.ownership[defaultPermission] ?? DocumentOwnershipLevelEnum.Inherit;
};
