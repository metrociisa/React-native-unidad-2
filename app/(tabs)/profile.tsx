import { useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { Alert, Button, Text, View } from "react-native";
import { getUser, logout } from "../../utils/auth";
import { saveTasks } from "../../utils/storage";

export default function Profile() {
  const [user, setUser] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    (async () => {
      setUser(await getUser());
    })();
  }, []);

  const handleLogout = async () => {
    await logout();
    router.replace("/login");
  };

  const clearTasks = () => {
    Alert.alert("Borrar tareas", "Se eliminarán todas tus tareas locales", [
      { text: "Cancelar" },
      {
        text: "Borrar",
        onPress: async () => {
          if (user) {
            await saveTasks(user, []);
            Alert.alert("Hecho", "Tareas eliminadas");
          }
        }
      }
    ]);
  };

  return (
    <View style={{ padding: 16 }}>
      <Text style={{ fontSize: 18 }}>Perfil</Text>
      <Text style={{ marginTop: 8 }}>{user}</Text>
      <View style={{ marginTop: 12 }}>
        <Button title="Cerrar sesión" onPress={handleLogout} />
      </View>
      <View style={{ marginTop: 12 }}>
        <Button title="Eliminar todas mis tareas (local)" color="#cc0000" onPress={clearTasks} />
      </View>
    </View>
  );
}
