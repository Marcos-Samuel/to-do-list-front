import React, { useState } from "react";
import Input from "../../components/InputsComponents/Input";
import CustomButton from "../../components/ButtonsComponent/Button";
import { useForm } from "react-hook-form";
import type { UserFormTypes } from "../../models/interfaces/forms/user.interface";
import { zodResolver } from "@hookform/resolvers/zod";
import { UserFormSchema } from "../../models/schemas/user.schema";
import { registerUser } from "../../services/auth.service";
import { AxiosError } from "axios";
import "./styles.css";
import Toast from "../../components/Toast";
import { useNavigate } from "react-router-dom";

const SignUp: React.FC = () => {
  const [open, setOpen] = useState<boolean>(false);
  const [apiError, setApiError] = useState<string>("");
  const navigate = useNavigate();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<UserFormTypes>({
    resolver: zodResolver(UserFormSchema),
  });

  const handleCancel = () => {
    navigate("/");
  };

  const onSubmit = async (data: UserFormTypes) => {
    try {
      await registerUser(data);
      setApiError("");
      setOpen(true);

      setTimeout(() => {
        setOpen(false);
        handleCancel();
      }, 4000);
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      setApiError("Nome de Usuário já cadastro");
      console.log(err);
    }
  };

  return (
    <main>
      <div className="content-bg">
        <img src="/src/assets/imgs/teste.svg" alt="" />
      </div>
      <div className="content-form-signup">
        <h3>Registre-se</h3>
        <form onSubmit={handleSubmit(onSubmit)}>
          <Input
            type="text"
            label="Nome de usuário"
            error={!!errors.username}
            helperText={errors.username?.message}
            {...register("username")}
          />
          <Input
            type="password"
            label="Senha"
            error={!!errors.password || !!apiError}
            helperText={errors.password?.message || apiError}
            {...register("password")}
          />

          <CustomButton type="submit" label="Cadastrar" />
          <CustomButton
            type="button"
            color="error"
            label="Cancelar"
            onClick={handleCancel}
          />
        </form>
        <Toast message="Cadastro realizado com sucesso" open={open} />
      </div>
    </main>
  );
};

export default SignUp;
