import { useRouter } from "expo-router";
import { useEffect } from "react";
import { Text, View } from "react-native";
import { getUser } from "../../utils/auth";

export default function Index() {
    const router = useRouter();
    useEffect(() => {
        (async () => {
            const u = await getUser();
            if (u) router.replace("/(tabs)/tasks");
            else router.replace("/login");
        })();
    }, [router]);

    return (
        <View style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
            <Text>Loading...</Text>
        </View>
    );
}
