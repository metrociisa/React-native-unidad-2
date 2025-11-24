// Ambient module declarations to silence missing type errors for native/expo packages used in the starter
// Add more declarations here if other modules raise "Cannot find module" errors.

declare module '@react-native-async-storage/async-storage' {
  const AsyncStorage: any;
  export default AsyncStorage;
}

declare module 'expo-image-picker' {
  export function launchCameraAsync(options?: any): Promise<any>;
  export function launchImageLibraryAsync(options?: any): Promise<any>;
  export const MediaTypeOptions: any;
  const _default: any;
  export default _default;
}

declare module 'expo-location' {
  export function requestForegroundPermissionsAsync(): Promise<{ status: string }>;
  export function getCurrentPositionAsync(options?: any): Promise<{ coords: { latitude: number; longitude: number } }>;
  const _default: any;
  export default _default;
}

declare module 'expo-file-system' {
  export const documentDirectory: string;
  export function makeDirectoryAsync(path: string, options?: any): Promise<any>;
  export function copyAsync(options: { from: string; to: string }): Promise<any>;
  const _default: any;
  export default _default;
}

declare module 'expo-image' {
  const Image: any;
  export default Image;
}
