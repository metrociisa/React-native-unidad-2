import { Stack } from 'expo-router';

export default function MainLayout() {
  return (
    <Stack>
      {/* The (tabs) group is a sibling layout at the root (app/(tabs)) — do not register it here. */}
      <Stack.Screen name="index" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: 'modal', headerShown: false }} />
    </Stack>
  );
}
