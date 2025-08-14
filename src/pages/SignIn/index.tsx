import React, { useState } from "react";
import "./styles.css";
import Input from "../../components/InputsComponents/Input";
import CustomButton from "../../components/ButtonsComponent/Button";
import Link from "@mui/material/Link";
import { useForm } from "react-hook-form";
import { login } from "../../services/auth.service";
import { setAuthData } from "../../services/auth.storage";
import type { AxiosError } from "axios";
import Toast from "../../components/Toast";
import { useNavigate } from "react-router-dom";

type SignInForm = {
  username: string;
  password: string;
};

const SignIn: React.FC = () => {
  const { register, handleSubmit } = useForm<SignInForm>();
  const [apiError, setApiError] = useState<string>("");
  const [open, setOpen] = useState<boolean>(false);
  const navigate = useNavigate();

  const onSubmit = async (data: SignInForm) => {
    try {
      const response = await login(data);
      setAuthData(response.token, data.username, response.id);
      setApiError("");
      setOpen(true);

      setTimeout(() => {
        setOpen(false);
        navigate("/home");
      }, 4000);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      const message = err.message || "Usuário ou senha incorretos";
      setApiError(message);
      console.log(err);
    }
  };

  return (
    <main>
      <div className="content-form">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div>
            <h3>Login</h3>
          </div>

          <Input
            label="Nome de usuário"
            {...register("username")}
            error={!!apiError}
          />

          <Input
            label="Senha"
            type="password"
            {...register("password")}
            error={!!apiError}
            helperText={apiError}
          />

          <CustomButton type="submit" label="Confirma" />
        </form>

        <p>
          Ainda não tem cadastro? <Link href="/signup">click aqui</Link>
        </p>
      </div>
      <div className="content-bg">
        <img src="/src/assets/imgs/teste.svg" alt="" />
      </div>
      <Toast message="Login realizado com sucesso!" open={open} />
    </main>
  );
};

export default SignIn;
