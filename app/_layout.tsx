import { Slot, useRouter } from "expo-router";
import { useEffect, useState } from "react";
import { ActivityIndicator, View } from "react-native";
import { getUser } from "../utils/auth";

export default function Layout() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const u = await getUser();
        if (!mounted) return;
        if (!u) {
          // redirect unauthenticated users to login
          router.replace('/login');
        }
      } catch (e) {
        console.error('getUser failed', e);
        if (mounted) {
          // on error, navigate to login as a safe fallback
          router.replace('/login');
        }
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => {
      mounted = false;
    };
  }, [router]);

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // Render the child route(s) directly. Use nested layouts to define Stack/Tabs in subfolders.
  return <Slot />;
}
