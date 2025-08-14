import { View, Text, Button, StyleSheet } from "react-native";
import { Link } from "expo-router";

export default function Produtos() {
    return (
        <View style={styles.container}>
            <Text style={styles.titulo}>🛍️ Nossos Produtos!</Text>
            
            <View style={styles.buttonContainer}>
                <Link href="/" asChild>
                    <Button title="🏡 Ir para Home" />
                </Link>
                
                <Link href="/sobre" asChild>
                    <Button title="ℹ️ Ir para Sobre" />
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
        width: "80%",

    }
});
