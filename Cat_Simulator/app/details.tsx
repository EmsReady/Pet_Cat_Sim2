import { Text } from "react-native";
import ScreenWrapper from "../components/ScreenWrapper";
import { Link } from "expo-router";

export default function DetailsScreen() {
  return (
    <ScreenWrapper>
      <Text style={{ fontSize: 26, fontWeight: "700", marginBottom: 10 }}>
        Feature Details
      </Text>

      <Text style={{ fontSize: 16, marginBottom: 20 }}>
        This screen provides deeper information about one of the app’s core
        features. It includes draft descriptions that reflect the real
        functionality planned for the final version.
      </Text>

      <Link href="/" style={{ fontSize: 18, color: "#2563eb" }}>
        ← Back to Home
      </Link>
    </ScreenWrapper>
  );
}