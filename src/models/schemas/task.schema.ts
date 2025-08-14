import z from "zod";

export const TaskSchemaForm = z.object({
  title: z
    .string()
    .min(3, "O título deve ter pelo menos 3 caracteres")
    .max(20, "O título deve ter no maximo 20 caracteres"),
  description: z
    .string()
    .max(40, "O título deve ter no maximo 40 caracteres")
    .optional(),

  category: z.number().int().min(0, "Selecione uma categoria"),
  isCompleted: z.boolean(),
});
