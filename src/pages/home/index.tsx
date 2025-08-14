import {
  Box,
  Card,
  CardActionArea,
  CardContent,
  CircularProgress,
  Typography,
} from "@mui/material";

import "./styles.css";
import Header from "../../components/Header";
import CustomButton from "../../components/ButtonsComponent/Button";
import { useCallback, useEffect, useState } from "react";

import { categoryTaskList } from "../../models/enums/category-task.enum";
import { getLastTasks } from "../../services/task.service";
import type { ICreateTask } from "../../models/interfaces/api/task.interface";
import { useNavigate } from "react-router-dom";
import { colors } from "../../utils/colors.utils";
import { useTasks } from "../../hooks/task.hook";

const Home: React.FC = () => {
  const [lastTaskCard, setLastTaskCard] = useState<ICreateTask[]>([]);
  const navigate = useNavigate();

  const { pourcentage } = useTasks({});

  const loadLastTask = useCallback(async () => {
    try {
      const response = await getLastTasks();

      setLastTaskCard(response);
    } catch (error) {
      console.log(error);
    }
  }, []);

  const handleNavigationTask = () => {
    navigate("/task");
  };

  useEffect(() => {
    loadLastTask();
  }, [loadLastTask]);

  return (
    <div>
      <Header />

      <main className="conteiner-main">
        <div className="content-progress">
          <div className="content-text">
            <Typography>Vamos lá</Typography>
          </div>
          <div className="content-circular">
            <Typography>Tarefas concluidas</Typography>
            <CircularProgress
              variant="determinate"
              value={pourcentage}
              size={100}
            />
            <Box
              sx={{
                top: -60,
                left: -30,
                bottom: 0,
                right: 0,
                position: "relative",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Typography
                variant="caption"
                component="div"
                sx={{ color: "text.secondary" }}
              >{`${Math.round(pourcentage)}%`}</Typography>
            </Box>
          </div>
          <div className="content-button">
            <CustomButton
              label="Ver tarefas"
              color="inherit"
              type="button"
              onClick={handleNavigationTask}
            />
          </div>
        </div>

        <div className="content-task">
          <div className="content-title">
            <Typography variant="h6">Últimas tarefas:</Typography>
          </div>

          <Box
            sx={{
              width: "100%",
              display: "flex",
              flexDirection: "column",
              gap: 2,
            }}
          >
            {" "}
            {lastTaskCard.length === 0 && (
              <Typography>
                Sem tarefas no momento, que tal adicionar uma?
              </Typography>
            )}
            {lastTaskCard.map((card, index) => (
              <Card key={card.id}>
                <CardActionArea
                  sx={{
                    width: "100%",
                    height: "100%",
                  }}
                >
                  <CardContent
                    sx={{
                      height: "100%",
                      backgroundColor: colors[index % colors.length].color,
                    }}
                  >
                    <Typography variant="h5" component="div">
                      {card.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {card.description}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </div>
        <div className="content-category">
          <div className="content-title">
            <Typography variant="h6">Categorias:</Typography>
          </div>
          <Box
            sx={{
              width: "100%",
              height: "100%",
              display: "grid",
              gridTemplateColumns:
                "repeat(auto-fill, minmax(min(200px, 100%), 1fr))",
              gap: 2,
            }}
          >
            {categoryTaskList.map((categoria, index) => (
              <Card key={categoria}>
                <CardActionArea
                  sx={{
                    height: "100%",
                  }}
                >
                  <CardContent
                    sx={{
                      height: "100%",
                      backgroundColor: colors[index % colors.length].color,
                    }}
                  >
                    <Typography variant="h5" component="div">
                      {categoria}
                    </Typography>
                  </CardContent>
                </CardActionArea>
              </Card>
            ))}
          </Box>
        </div>
      </main>
    </div>
  );
};

export default Home;
