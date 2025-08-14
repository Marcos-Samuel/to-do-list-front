export const CategoryTaskEnum = {
  Trabalho: "Trabalho",
  Pessoal: "Pessoal",
  Estudos: "Estudos",
  Urgente: "Urgente",
  Lazer: "Lazer",
  Saúde: "Saúde",
  Compras: "Compras",
  Financeiro: "Financeiro",
  Reunião: "Reunião",
  Projeto: "Projeto",
  Casa: "Casa",
  Viagem: "Viagem",
  Exercícios: "Exercícios",
  Cultura: "Cultura",
  Evento: "Evento",
  Outro: "Outro",
} as const;

export type CategoryTaskEnum =
  (typeof CategoryTaskEnum)[keyof typeof CategoryTaskEnum];

export const categoryTaskList = Object.keys(CategoryTaskEnum).filter((key) =>
  isNaN(Number(key))
) as (keyof typeof CategoryTaskEnum)[];
