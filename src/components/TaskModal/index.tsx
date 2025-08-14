import React, { useEffect } from "react";
import {
  Box,
  Modal,
  Button,
  TextField,
  MenuItem,
  Switch,
  FormControlLabel,
} from "@mui/material";
import { Controller, useForm } from "react-hook-form";

import { zodResolver } from "@hookform/resolvers/zod";
import { CategoryTaskEnum } from "../../models/enums/category-task.enum";
import type { TaskFormTypes } from "../../models/interfaces/forms/task.interface";
import { TaskSchemaForm } from "../../models/schemas/task.schema";
import Input from "../InputsComponents/Input";

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  mode: "create" | "edit";
  initialData?: {
    id?: number;
    title: string;
    description?: string;
    category: number;
    isCompleted: boolean;
  };
  onSave: (task: TaskFormTypes & { id?: number }) => void;
}

const style = {
  position: "absolute" as const,
  top: "50%",
  left: "50%",
  transform: "translate(-50%, -50%)",
  width: 400,
  bgcolor: "background.paper",
  boxShadow: 24,
  borderRadius: 2,
  p: 4,
};

export const TaskModal: React.FC<TaskModalProps> = ({
  open,
  onClose,
  mode,
  initialData,
  onSave,
}) => {
  const {
    register,
    handleSubmit,
    reset,
    control,
    formState: { errors },
  } = useForm<TaskFormTypes>({
    resolver: zodResolver(TaskSchemaForm),
    defaultValues: {
      title: "",
      description: "",
      category: 0,
      isCompleted: false,
    },
  });

  useEffect(() => {
    if (mode === "edit" && initialData) {
      reset({
        title: initialData.title,
        description: initialData.description || "",
        category: initialData.category,
        isCompleted: initialData.isCompleted,
      });
    } else {
      reset({
        title: "",
        description: "",
        category: 0,
        isCompleted: false,
      });
    }
  }, [mode, initialData, reset, !open]);

  const onSubmit = (data: TaskFormTypes) => {
    onSave({ ...data, id: initialData?.id });
    onClose();
  };

  return (
    <Modal open={open} onClose={onClose}>
      <Box sx={style}>
        <h2>{mode === "create" ? "Cadastrar Tarefa" : "Editar Tarefa"}</h2>

        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            label="Título"
            fullWidth
            margin="normal"
            {...register("title")}
            error={!!errors.title}
            helperText={errors.title?.message}
          />

          <Input
            label="Descrição"
            fullWidth
            margin="normal"
            multiline
            {...register("description")}
            error={!!errors.description}
            helperText={errors.description?.message}
          />

          <Controller
            name="category"
            control={control}
            render={({ field }) => (
              <TextField
                select
                label="Categoria"
                fullWidth
                margin="normal"
                value={field.value}
                onChange={(e) => field.onChange(Number(e.target.value))}
                error={!!errors.category}
                helperText={errors.category?.message}
              >
                {Object.keys(CategoryTaskEnum)
                  .filter((key) => isNaN(Number(key)))
                  .map((key, index) => (
                    <MenuItem key={index} value={index}>
                      {key}
                    </MenuItem>
                  ))}
              </TextField>
            )}
          />
          <Controller
            name="isCompleted"
            control={control}
            defaultValue={initialData?.isCompleted ?? false}
            render={({ field }) => (
              <FormControlLabel
                control={
                  <Switch {...field} color="secondary" checked={field.value} />
                }
                label="Tarefa completa?"
              />
            )}
          />

          <Box
            sx={{ display: "flex", justifyContent: "flex-end", mt: 2, gap: 1 }}
          >
            <Button variant="outlined" onClick={onClose}>
              Cancelar
            </Button>
            <Button variant="contained" type="submit">
              {mode === "create" ? "Cadastrar" : "Salvar"}
            </Button>
          </Box>
        </form>
      </Box>
    </Modal>
  );
};
