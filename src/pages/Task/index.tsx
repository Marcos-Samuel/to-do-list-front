import React, { useState } from "react";
import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  MenuItem,
  Switch,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import Header from "../../components/Header";
import "./styles.css";
import { createTask, delelteTask, editTask } from "../../services/task.service";
import type { ICreateTask } from "../../models/interfaces/api/task.interface";
import { colors } from "../../utils/colors.utils";
import Input from "../../components/InputsComponents/Input";
import IconButtonComponent from "../../components/ButtonsComponent/IconButton";
import SearchIcon from "@mui/icons-material/Search";
import CancelIcon from "@mui/icons-material/Cancel";
import DeleteOutlineIcon from "@mui/icons-material/DeleteOutline";
import AddIcon from "@mui/icons-material/Add";
import {
  CategoryTaskEnum,
  categoryTaskList,
} from "../../models/enums/category-task.enum";
import { TaskModal } from "../../components/TaskModal";
import { getAuthUserId } from "../../services/auth.storage";
import Toast from "../../components/Toast";
import { useTasks } from "../../hooks/task.hook";

const Task: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"create" | "edit">("create");
  const [selectedTask, setSelectedTask] = useState<any>(undefined);
  const [filterTitle, setFilterTitle] = useState<string>("");
  const [filterCategory, setFilterCategory] = useState<number | "">("");
  const [filterCompleted, setFilterCompleted] = useState<boolean | "">("");
  const [search, setSearch] = useState<boolean>(false);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const { allTasks, loading, setAllTasks } = useTasks({
    filterTitle,
    filterCategory,
    filterCompleted,
    searchTrigger: search,
    modalOpen,
  });

  const handleOpenCreate = () => {
    setModalMode("create");
    setSelectedTask(undefined);
    setModalOpen(true);
  };

  const handleOpenEdit = (task: ICreateTask) => {
    setModalMode("edit");
    setSelectedTask(task);
    setModalOpen(true);
  };

  const handleSaveTask = async (taskData: any) => {
    if (modalMode === "create") {
      const userId = getAuthUserId();
      if (!userId) return;
      const response = await createTask({
        ...taskData,
        userId: Number(userId),
      });
      if (response) {
        const success = !!response;
        setSearch(success);
        setToastMessage("Tarefa cadastrada com sucesso!");
        setToastOpen(true);

        setTimeout(() => setToastOpen(false), 4000);
      }
    } else {
      try {
        if (!taskData.id) return;
        const response = await editTask(taskData.id, taskData);
        const success = !!response;
        setSearch(success);
        setToastMessage("Tarefa editada com sucesso!");
        setToastOpen(true);

        setTimeout(() => setToastOpen(false), 4000);
      } catch (error) {
        setToastMessage("Erro ao editar tarefa.");
        setToastOpen(true);
        setTimeout(() => setToastOpen(false), 4000);
      }
    }
    setModalOpen(false);
  };

  const handleDeleteTask = async (id?: number) => {
    if (!id) return;
    try {
      await delelteTask(id);
      setToastMessage("Tarefa deletada com sucesso!");
      setToastOpen(true);
      setAllTasks(allTasks.filter((task) => task.id !== id));
      setTimeout(() => setToastOpen(false), 4000);
    } catch (error) {
      setToastMessage("Erro ao deletar tarefa.");
      setToastOpen(true);
      setTimeout(() => setToastOpen(false), 4000);
    }
  };

  const handleEditTaskStatus = async (
    newStatus: boolean,
    card: ICreateTask
  ) => {
    if (!card.id) return;
    try {
      await editTask(card.id, { ...card, isCompleted: newStatus });
      setAllTasks((prev) =>
        prev.map((task) =>
          task.id === card.id ? { ...task, isCompleted: newStatus } : task
        )
      );
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  };

  return (
    <>
      <Header />
      <main className="conteiner-main-task">
        <div className="conteiner-filter">
          <form>
            <Input
              className="content-select"
              label="Título"
              value={filterTitle}
              onChange={(e) => setFilterTitle(e.target.value)}
            />
            <div className="content-select">
              <TextField
                select
                label="Categoria"
                fullWidth
                value={filterCategory}
                onChange={(e) =>
                  setFilterCategory(
                    e.target.value === "" ? "" : Number(e.target.value)
                  )
                }
              >
                <MenuItem value="">Todas</MenuItem>
                {Object.keys(CategoryTaskEnum)
                  .filter((key) => isNaN(Number(key)))
                  .map((key, index) => (
                    <MenuItem key={index} value={index}>
                      {key}
                    </MenuItem>
                  ))}
              </TextField>
            </div>
            <div className="content-select">
              <TextField
                select
                label="Status"
                fullWidth
                value={filterCompleted}
                onChange={(e) =>
                  setFilterCompleted(
                    e.target.value === "" ? "" : e.target.value === "true"
                  )
                }
              >
                <MenuItem value="">Todos</MenuItem>
                <MenuItem value="true">Concluídas</MenuItem>
                <MenuItem value="false">Pendentes</MenuItem>
              </TextField>
            </div>
            <div>
              <IconButtonComponent
                title="Buscar"
                color="secondary"
                icon={<SearchIcon />}
                onClick={() => setSearch((prev) => !prev)}
              />
              <IconButtonComponent
                title="Limpar"
                color="error"
                icon={<CancelIcon />}
                onClick={() => {
                  setFilterTitle("");
                  setFilterCategory("");
                  setFilterCompleted("");
                  setSearch((prev) => !prev);
                }}
              />
              <IconButtonComponent
                title="Adicionar Tarefa"
                color="primary"
                icon={<AddIcon />}
                onClick={handleOpenCreate}
              />
            </div>
          </form>
        </div>

        <div className="content-task-task">
          <div className="content-title">
            <Typography variant="h6">Lista de tarefas:</Typography>
          </div>

          <Box
            sx={{
              width: "100%",
              display: "grid",

              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(400px, 100%), 1fr))",
              gap: 2,
            }}
          >
            {loading && <Typography>Carregando...</Typography>}
            {!loading && allTasks.length === 0 && (
              <Typography>
                Sem tarefas no momento, que tal adicionar uma?
              </Typography>
            )}

            {allTasks.map((card, index) => (
              <Card key={card.id}>
                <CardContent
                  sx={{
                    height: "100%",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",

                    backgroundColor: colors[index % colors.length].color,
                  }}
                  className="content-card-box"
                >
                  <Tooltip
                    title={
                      card.isCompleted
                        ? "Tarefa completa"
                        : "Tarefa em andamento"
                    }
                  >
                    <Switch
                      color="secondary"
                      checked={card.isCompleted}
                      onChange={(e) =>
                        handleEditTaskStatus(e.target.checked, card)
                      }
                    />
                  </Tooltip>

                  <Tooltip title="Editar tarefa.">
                    <CardActionArea
                      onClick={() => handleOpenEdit(card)}
                      sx={{ width: "100%", height: "100%" }}
                    >
                      <Typography
                        variant="h5"
                        component="div"
                        whiteSpace={"nowrap"}
                        textOverflow={"ellipsis"}
                        overflow={"hidden"}
                        sx={{
                          textDecoration: card.isCompleted
                            ? "line-through"
                            : "none",
                        }}
                      >
                        {card.title}
                      </Typography>
                      <Typography
                        variant="body2"
                        color="text.secondary"
                        whiteSpace={"nowrap"}
                        textOverflow={"ellipsis"}
                        overflow={"hidden"}
                      >
                        Descrição: {card.description}
                      </Typography>
                      <Typography variant="body2" color="text.secondary">
                        Categoria: {categoryTaskList[Number(card.category)]}
                      </Typography>
                    </CardActionArea>
                  </Tooltip>

                  <div>
                    <IconButtonComponent
                      title="Deletar"
                      color="error"
                      onClick={() => handleDeleteTask(card.id)}
                      icon={<DeleteOutlineIcon />}
                    />
                  </div>
                </CardContent>
              </Card>
            ))}
          </Box>
        </div>

        <TaskModal
          open={modalOpen}
          onClose={() => setModalOpen(false)}
          mode={modalMode}
          initialData={selectedTask}
          onSave={handleSaveTask}
        />

        <Toast message={toastMessage} open={toastOpen} />
      </main>
    </>
  );
};

export default Task;
