import AsyncStorage from "@react-native-async-storage/async-storage";

export type Task = {
  id: number;
  title: string;
  photoUri?: string;
  location?: { latitude: number; longitude: number } | null;
  completed: boolean;
  createdAt: number;
};

export const saveTasks = async (user: string, tasks: Task[]) => {
  await AsyncStorage.setItem(`tasks-${user}`, JSON.stringify(tasks));
};

export const loadTasks = async (user: string): Promise<Task[]> => {
  const data = await AsyncStorage.getItem(`tasks-${user}`);
  return data ? JSON.parse(data) : [];
};
