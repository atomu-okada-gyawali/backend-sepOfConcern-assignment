import { UserSchema } from "./../types/user.type";

//Data Transfer Object -DTO

import z from "zod";

//How to process request and response data
export const CreateUserDTO = UserSchema.pick({
  id: true,
  username: true,
  name: true,
  email: true,
  age: true,
});
export type CreateUserDTO = z.infer<typeof CreateUserDTO>;

export const UpdateUserDTO = UserSchema.pick({
  username: true,
  name: true,
  email: true,
  age: true,
});
export type UpdateUserDTO = z.infer<typeof UpdateUserDTO>;
