
import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from 'react';

export type Task = {
  id: number;
  title: string;
  notes: string;
};

type TasksContextType = {
  tasks: Task[];
  addTask: (title: string, notes: string) => void;
  deleteTask: (id: number) => void;
  getTask: (id: number) => Task | undefined;
};

const initialTasks: Task[] = [
  {
    id: 1,
    title: 'Complete Mobile App Assignment',
    notes: 'Finish the Expo task manager project.',
  },
  {
    id: 2,
    title: 'Study for Mathematics Exam',
    notes: 'Review exercises and lecture notes.',
  },
  {
    id: 3,
    title: 'Prepare DevOps Presentation',
    notes: 'Review Docker and deployment concepts.',
  },
];

const TasksContext = createContext<TasksContextType | undefined>(undefined);

export function TasksProvider({ children }: { children: ReactNode }) {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);

  const addTask = (title: string, notes: string) => {
    const newTask: Task = {
      id: Date.now(),
      title: title.trim(),
      notes: notes.trim(),
    };

    setTasks((currentTasks) => [...currentTasks, newTask]);
  };

  const deleteTask = (id: number) => {
    setTasks((currentTasks) =>
      currentTasks.filter((task) => task.id !== id)
    );
  };

  const getTask = (id: number) => {
    return tasks.find((task) => task.id === id);
  };

  return (
    <TasksContext.Provider
      value={{ tasks, addTask, deleteTask, getTask }}
    >
      {children}
    </TasksContext.Provider>
  );
}

export function useTasks() {
  const context = useContext(TasksContext);

  if (!context) {
    throw new Error('useTasks must be used inside TasksProvider');
  }

  return context;
}
