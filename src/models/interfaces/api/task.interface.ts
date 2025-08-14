export interface ICreateTask {
  id?: number;
  title: string;
  description: string;
  isCompleted: boolean;
  category: string;
  userId: number;
}

export interface IResponseTask {
  tasks: ICreateTask[];
  completionPercentage: number;
}
