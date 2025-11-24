import { Button, Image, Text, View } from "react-native";
import { Task } from "../utils/storage";

type Props = {
  task: Task;
  onToggle: (id: number) => void;
  onDelete: (id: number) => void;
};

export default function TaskItem({ task, onToggle, onDelete }: Props) {
  return (
    <View style={{ padding: 10, borderWidth: 1, borderRadius: 8, marginBottom: 8 }}>
      <Text style={{ fontSize: 16, textDecorationLine: task.completed ? "line-through" : "none" }}>
        {task.title}
      </Text>

      {task.photoUri ? (
        <Image source={{ uri: task.photoUri }} style={{ width: "100%", height: 180, marginTop: 8 }} />
      ) : null}

      {task.location ? (
        <Text style={{ marginTop: 6, color: "#444" }}>
          Ubicación: {task.location.latitude.toFixed(4)}, {task.location.longitude.toFixed(4)}
        </Text>
      ) : null}

      <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 8 }}>
        <Button title={task.completed ? "Marcar no completada" : "Marcar completada"} onPress={() => onToggle(task.id)} />
        <Button title="Eliminar" color="#cc0000" onPress={() => onDelete(task.id)} />
      </View>
    </View>
  );
}
