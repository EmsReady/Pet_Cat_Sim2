import { Text } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import { Link } from "expo-router";

export default function AboutScreen() {
  return (
    <ScreenWrapper>
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 10 }}>
        About This App
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 20 }}>
        This screen explains the purpose of the app based on my proposal. It
        outlines the main goals, target users, and the problem the app solves.
      </Text>

      <Link href="/" style={{ fontSize: 18, color: "#2563eb" }}>
        ← Back to Home
      </Link>
    </ScreenWrapper>
  );
}