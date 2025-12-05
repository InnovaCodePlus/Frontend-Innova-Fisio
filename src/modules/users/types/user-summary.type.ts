export interface UserSummary {
    id: string;
    name: string;
    lastname: string;
    email: string;
    avatar: string | null;
    role: {
        name: string;
    };
    createdAt: Date;
    updatedAt: Date;
}
