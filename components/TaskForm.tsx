import * as Location from "expo-location";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { pickAndSaveImage } from "../utils/media";
import { Task } from "../utils/storage";

type Props = {
  onCreate: (task: Task) => void;
};

export default function TaskForm({ onCreate }: Props) {
  const [title, setTitle] = useState("");

  const create = async () => {
    if (!title) return Alert.alert("Agrega un título");

    try {
      // attempt to pick and save image, but don't fail the whole flow if it fails
      let photoUri: string | null = null;
      try {
        photoUri = await pickAndSaveImage();
        if (!photoUri) {
          // user cancelled image picker
          Alert.alert('Foto', 'No se seleccionó ninguna foto. La tarea se creará sin foto.');
        }
      } catch (e) {
        console.error('pickAndSaveImage failed', e);
        Alert.alert('Foto', 'No se pudo tomar o guardar la foto. La tarea se creará sin foto.');
        // keep going without photo
      }

      // request location permission and get current position if granted
      let loc: { latitude: number; longitude: number } | null = null;
      try {
        const perm = await Location.requestForegroundPermissionsAsync();
        if (perm?.status === 'granted') {
          const l = await Location.getCurrentPositionAsync();
          if (l?.coords) {
            loc = { latitude: l.coords.latitude, longitude: l.coords.longitude };
          }
        } else {
          // permission denied: inform the user and continue without location
          Alert.alert('Ubicación', 'Permiso de ubicación denegado. La tarea se creará sin ubicación.');
        }
      } catch (e) {
        console.error('Location request failed', e);
        Alert.alert('Ubicación', 'No se pudo obtener la ubicación. La tarea se creará sin ubicación.');
        // optional: inform the user
        // Alert.alert('Error', 'No se pudo obtener la ubicación.');
      }

      const task: Task = {
        id: Date.now(),
        title,
        photoUri: photoUri || undefined,
        location: loc,
        completed: false,
        createdAt: Date.now(),
      };

      onCreate(task);
      setTitle("");
    } catch (e) {
      console.error('create task failed', e);
      Alert.alert('Error', 'No se pudo crear la tarea. Intenta de nuevo.');
    }
  };

  return (
    <View style={{ marginBottom: 12 }}>
      <TextInput
        placeholder="Título de la tarea"
        value={title}
        onChangeText={setTitle}
        style={{ borderWidth: 1, padding: 8, marginBottom: 8 }}
      />
      <Text style={{ marginBottom: 6, color: "#666" }}>Al crear se pedirá permiso para cámara y ubicación</Text>
      <Button title="Crear tarea (foto + ubicación)" onPress={create} />
    </View>
  );
}
