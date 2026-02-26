import { Link } from "expo-router";
import { Text, View } from "react-native";
import ScreenWrapper from "../../components/ScreenWrapper";

export default function HomeScreen() {
  return (
    <ScreenWrapper>
      <Text style={{ fontSize: 28, fontWeight: "700", marginBottom: 10 }}>
        Welcome to My App
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 20 }}>
        This app helps users explore the core features described in my Semester
        Project 1 proposal. Use the navigation below to explore the content.
      </Text>

      <Link href="/about" style={{ fontSize: 18, color: "#2563eb", marginBottom: 10 }}>
        Go to About Screen →
      </Link>

      <Link href="/details" style={{ fontSize: 18, color: "#2563eb" }}>
        View Details Screen →
      </Link>
    </ScreenWrapper>
  );
}