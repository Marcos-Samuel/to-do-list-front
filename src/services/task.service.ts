import type {
  ICreateTask,
  IResponseTask,
} from "../models/interfaces/api/task.interface";
import { api } from "./auth.service";
import { getAuthToken } from "./auth.storage";

const token = getAuthToken();

interface GetAllTasksParams {
  name?: string;
  isCompleted?: boolean;
  category?: number;
}

export const getAllTasks = async (params?: GetAllTasksParams) => {
  const queryParams = new URLSearchParams();

  if (params?.name) queryParams.append("name", params.name);
  if (params?.isCompleted !== undefined)
    queryParams.append("isCompleted", String(params.isCompleted));
  if (params?.category !== undefined)
    queryParams.append("category", String(params.category));

  const response = await api.get<IResponseTask>(
    `/TaskItem?${queryParams.toString()}`,
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  );

  return response.data;
};

export const getLastTasks = async () => {
  const response = await api.get("/TaskItem/last", {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const createTask = async (data: ICreateTask) => {
  const response = await api.post("/TaskItem", data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const editTask = async (id: number, data: ICreateTask) => {
  const response = await api.put(`/TaskItem/${id}`, data, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};

export const delelteTask = async (id: number) => {
  const response = await api.delete(`/TaskItem/${id}`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });
  return response.data;
};
