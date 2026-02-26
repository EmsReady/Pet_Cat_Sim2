import { View, ScrollView } from "react-native";

export default function ScreenWrapper({ children }) {
    return (
        <ScrollView
        contentContainerStyle={{
            padding: 20,
            backgroundColor: "#f8fafc",
            minHeight: "100%",
        }}
        >
            {children}
        </ScrollView>
    );
}