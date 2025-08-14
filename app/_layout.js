import { Stack } from "expo-router";

export default function Layout() {
    return(
        <Stack
            screenOptions={{
                headerStyle: { backgroundColor: "#0025cc" },
                headerTintColor: "#fff",
                headerTitleStyle: { fontWeight: "bold" },
            }}
        >
            <Stack.Screen 
                name="index" 
                options={{ title: "🏡 Home" }} 
            />
            <Stack.Screen 
                name="produtos" 
                options={{ title: "🛍️ Produtos" }} 
            />
            <Stack.Screen 
                name="sobre" 
                options={{ title: "ℹ️ Sobre" }} 
            />
            <Stack.Screen 
                name="contato" 
                options={{ title: "📞 Contato" }} 
            />
        </Stack>
    );
}