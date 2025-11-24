import { Ionicons } from '@expo/vector-icons';
import { Link, useRouter } from 'expo-router';
import { Pressable, StyleSheet } from 'react-native';

import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { useThemeColor } from '@/hooks/use-theme-color';

export default function ModalScreen() {
    const router = useRouter();
    const tint = useThemeColor({}, 'tint');

    const handleClose = () => {
        try {
            router.back();
        } catch {
            router.replace('/');
        }
    };

    return (
        <ThemedView style={styles.container}>
            <ThemedText type="title">Este es un modal</ThemedText>

            <Pressable
                onPress={handleClose}
                style={styles.link}
                accessibilityRole="button"
                accessibilityLabel="Cerrar modal"
                accessibilityHint="Cierra este modal y regresa a la pantalla previa"
            >
                <Ionicons name="close-outline" size={20} color={tint} style={styles.icon} importantForAccessibility="no" />
                <ThemedText type="link">Cerrar</ThemedText>
            </Pressable>

            <Link
                href="/"
                style={styles.link}
                accessibilityRole="link"
                accessibilityLabel="Ir al inicio"
                accessibilityHint="Navega a la pantalla principal"
            >
                <Ionicons name="home-outline" size={20} color={tint} style={styles.icon} importantForAccessibility="no" />
                <ThemedText type="link">Ir al inicio</ThemedText>
            </Link>
        </ThemedView>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
    },
    link: {
        marginTop: 15,
        paddingVertical: 15,
        flexDirection: 'row',
        alignItems: 'center',
    },
    icon: {
        marginRight: 8,
    },
});
