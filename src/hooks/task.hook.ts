import { useState, useEffect, useCallback } from "react";
import { getAllTasks } from "../services/task.service";
import type { ICreateTask } from "../models/interfaces/api/task.interface";

interface UseTasksParams {
  filterTitle?: string;
  filterCategory?: number | "";
  filterCompleted?: boolean | "" | "true" | "false";
  searchTrigger?: boolean;
  modalOpen?: boolean;
}

export function useTasks({
  filterTitle,
  filterCategory,
  filterCompleted,
  searchTrigger,
}: UseTasksParams) {
  const [allTasks, setAllTasks] = useState<ICreateTask[]>([]);
  const [loading, setLoading] = useState(false);
  const [pourcentage, setPourcentage] = useState<number>(0);

  const loadTasks = useCallback(async () => {
    setLoading(true);
    try {
      // Cria objeto de parâmetros apenas com valores válidos
      const params: Record<string, any> = {};

      if (filterTitle && filterTitle.trim() !== "") {
        params.name = filterTitle;
      }

      if (filterCategory !== "" && !isNaN(Number(filterCategory))) {
        params.category = Number(filterCategory);
      }

      if (filterCompleted !== "") {
        if (filterCompleted === "true" || filterCompleted === true) {
          params.isCompleted = true;
        } else if (filterCompleted === "false" || filterCompleted === false) {
          params.isCompleted = false;
        }
      }

      const response = await getAllTasks(params);
      setAllTasks(response.tasks);
      setPourcentage(response.completionPercentage);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [filterTitle, filterCategory, filterCompleted]);

  useEffect(() => {
    loadTasks();
  }, [loadTasks, searchTrigger]);

  return { allTasks, loading, loadTasks, setAllTasks, pourcentage };
}
