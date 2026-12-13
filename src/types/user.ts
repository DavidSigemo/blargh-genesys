import { UserRole } from "./userRole";
export interface User {
    _id: string;
    _stats: Record<string, unknown>;
    avatar: string | null;
    character: string | null;
    color: string;
    flags: Record<string, unknown>;
    hotbar: Record<string, unknown>;
    name: string;
    password: string;
    passwordSalt: string;
    permissions: Record<string, unknown>;
    pronouns: string;
    role: UserRole;
}

/*
defineSchema(): {
    _id: DocumentIdField;
    _stats: DocumentStatsField;
    avatar: FilePathField;
    character: ForeignDocumentField;
    color: ColorField;
    flags: DocumentFlagsField;
    hotbar: ObjectField;
    name: StringField;
    password: StringField;
    passwordSalt: StringField;
    permissions: ObjectField;
    pronouns: StringField;
    role: NumberField;

*/