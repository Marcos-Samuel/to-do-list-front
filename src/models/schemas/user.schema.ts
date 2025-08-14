import { z } from "zod";

export const UserFormSchema = z.object({
  username: z.string().min(3, "O nome deve ter pelo menos 3 caracteres"),
  password: z.string().min(6, "A senha deve ter pelo menos 6 caracteres"),
});
