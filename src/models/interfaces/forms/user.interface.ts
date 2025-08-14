import * as z from "zod";
import type { UserFormSchema } from "../../schemas/user.schema";

export type UserFormTypes = z.infer<typeof UserFormSchema>;
