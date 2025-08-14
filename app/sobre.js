import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Sobre() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>ℹ️ Sobre o App</Text>
            
            <View style={styles.buttonContainer}>
                <Link href="/" asChild>
                    <Button title="🏡 Ir para Home" />
                </Link>
                
                <Link href="/produtos" asChild>
                    <Button title="🛍️ Ir para Produtos" />
                </Link>
                
                <Link href="/contato" asChild>
                    <Button title="📞 Ir para Contato" />
                </Link>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {   
        flex: 1,
        justifyContent: "center",
        alignItems: "center"
    },
    titulo: {
        fontSize: 24,
        fontWeight: "bold",
        marginBottom: 30
    },
    buttonContainer: {
        gap: 10,
        width: "80%"
    }
});
