export type Task = { value: string; done: boolean };
export type HandleClickEvent = React.MouseEvent<HTMLButtonElement, MouseEvent>;
export type HandleChangeEvent = React.ChangeEvent<HTMLInputElement, HTMLInputElement>;
type ToggleTask = (valueTask: string) => void;
type ReactDispatch = React.Dispatch<React.SetStateAction<boolean>>

export interface CreateTasksProps {
  updateList: (task: Task) => void;
}

export interface TaskTableProps {
  tasks: Task[];
  toggleTask: ToggleTask;
  showCompleted?: boolean;
}

export interface RowTaskProps {
  value: string;
  check: boolean;
  toggleTask: ToggleTask;
}

export interface VisibilityControlProps {
  showTasks: boolean;
  setShowTasks: ReactDispatch;
  clearTask: () => void;
}