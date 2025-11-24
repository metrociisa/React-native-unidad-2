import * as ImagePicker from "expo-image-picker";
import * as FileSystem from "expo-file-system";

export const pickAndSaveImage = async (): Promise<string | null> => {
  const res = await ImagePicker.launchCameraAsync({
    allowsEditing: true,
    quality: 0.7
  });

  if (res.canceled || !res.assets?.length) return null;
  const uri = res.assets[0].uri;
  // copiar a filesystem para persistir
  const dest = `${FileSystem.documentDirectory}photos/${Date.now()}.jpg`;
  await FileSystem.makeDirectoryAsync(`${FileSystem.documentDirectory}photos`, { intermediates: true });
  await FileSystem.copyAsync({ from: uri, to: dest });
  return dest;
};
