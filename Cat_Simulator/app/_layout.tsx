import { Stack } from "expo-router";

export default function Layout() {
    return (
        <Stack 
        screenOptions={{
        headerStyle: {backgroundColor: "#1e293b"},
        headerTintColor: "white",
        headerTitleStyle: {fontWeight: "600"},
        }}
        />
    );
}