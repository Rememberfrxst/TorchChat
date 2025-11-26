import { View, StyleSheet, Image, Pressable, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ThemedText } from "../components/ThemedText";
import { AuthStackParamList } from "../navigation/AuthNavigator";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, "Welcome">;

export default function WelcomeScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.content, { paddingTop: insets.top + Spacing["3xl"] }]}>
        <Image
          source={require("../assets/images/icon.png")}
          style={styles.logo}
        />
        <ThemedText style={styles.title}>Welcome to ChatApp</ThemedText>
        <ThemedText style={styles.subtitle}>
          Connect with friends and family through secure messaging
        </ThemedText>
      </View>
      
      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Pressable
          onPress={() => navigation.navigate("PhoneInput")}
          style={({ pressed }) => [
            styles.button,
            { 
              backgroundColor: theme.primary,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Text style={styles.buttonText}>Get Started</Text>
        </Pressable>
        <ThemedText style={styles.terms}>
          By continuing, you agree to our Terms of Service and Privacy Policy
        </ThemedText>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    flex: 1,
    alignItems: "center",
    paddingHorizontal: Spacing.xl,
  },
  logo: {
    width: 120,
    height: 120,
    marginBottom: Spacing["2xl"],
  },
  title: {
    ...Typography.title,
    fontSize: 28,
    marginBottom: Spacing.md,
    textAlign: "center",
  },
  subtitle: {
    ...Typography.body,
    textAlign: "center",
    opacity: 0.7,
  },
  footer: {
    paddingHorizontal: Spacing.xl,
  },
  button: {
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.lg,
  },
  buttonText: {
    color: "#FFFFFF",
    ...Typography.headline,
  },
  terms: {
    ...Typography.caption,
    textAlign: "center",
    opacity: 0.6,
  },
});
