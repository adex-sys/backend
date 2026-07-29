export interface RegisterPayload {
   email: string;
   password: string;
   username: string;
}

export type LoginPayload = Omit<
   RegisterPayload,
   "firstname" | "lastname" | "profilePic" | "username"
>;

export type DecodedUser = {
   id: string;
};

