import { useRouter } from "expo-router";
import { useState } from "react";
import { Alert, Button, Text, TextInput, View } from "react-native";
import { login } from "../../utils/auth";

export default function Login() {
    const [email, setEmail] = useState("");
    const router = useRouter();

    const handle = async () => {
        if (!email.includes("@")) {
            Alert.alert("Ingresa un email válido");
            return;
        }
        await login(email);
        router.replace("/(tabs)/tasks");
    };

    return (
        <View style={{ padding: 20 }}>
            <Text style={{ marginBottom: 8 }}>Correo electrónico</Text>
            <TextInput
                value={email}
                onChangeText={setEmail}
                placeholder="usuario@ejemplo.com"
                style={{ borderWidth: 1, padding: 10, marginBottom: 12 }}
                keyboardType="email-address"
                autoCapitalize="none"
            />
            <Button title="Iniciar sesión" onPress={handle} />
        </View>
    );
}
