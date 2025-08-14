import * as z from "zod";
import type { TaskSchemaForm } from "../../schemas/task.schema";

export type TaskFormTypes = z.infer<typeof TaskSchemaForm>;
