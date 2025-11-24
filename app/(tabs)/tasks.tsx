// app/(tabs)/tasks.tsx
import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, FlatList, Text, View } from "react-native";
import TaskForm from "../../components/TaskForm";
import TaskItem from "../../components/TaskItem";
import { getUser, logout } from "../../utils/auth";
import { loadTasks, saveTasks, Task } from "../../utils/storage";

export default function TasksScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);
  const [user, setUser] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      const u = await getUser();
      setUser(u);
      if (u) {
        const data = await loadTasks(u);
        setTasks(data);
      }
    })();
  }, []);

  const persist = async (next: Task[]) => {
    if (!user) return;
    setTasks(next);
    await saveTasks(user, next);
  };

  const addTask = async (t: Task) => {
    const next = [t, ...tasks];
    await persist(next);
  };

  const toggle = async (id: number) => {
    const next = tasks.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    await persist(next);
  };

  const remove = async (id: number) => {
    Alert.alert("Eliminar", "¿Eliminar tarea?", [
      { text: "Cancelar" },
      { text: "Eliminar", onPress: async () => await persist(tasks.filter(t => t.id !== id)) }
    ]);
  };

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  return (
    <View style={{ flex: 1, padding: 12 }}>
      <View style={{ flexDirection: "row", justifyContent: "space-between", marginBottom: 8 }}>
        <Text style={{ fontSize: 18 }}>Mis tareas</Text>
        <Button title="Cerrar sesión" onPress={handleLogout} />
      </View>

      <TaskForm onCreate={addTask} />

      <FlatList
        data={tasks}
        keyExtractor={(i) => i.id.toString()}
        renderItem={({ item }) => (
          <TaskItem task={item} onToggle={toggle} onDelete={remove} />
        )}
        ListEmptyComponent={<Text style={{marginTop:20}}>No hay tareas</Text>}
      />
    </View>
  );
}
