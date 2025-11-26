import { View, StyleSheet, Pressable, Text } from "react-native";
import { useState } from "react";
import { useNavigation, useRoute, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ThemedText } from "../components/ThemedText";
import { TextInputField } from "../components/TextInputField";
import { AuthStackParamList } from "../navigation/AuthNavigator";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";
import { Feather } from "@expo/vector-icons";

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, "OTPVerification">;
type RoutePropType = RouteProp<AuthStackParamList, "OTPVerification">;

export default function OTPVerificationScreen() {
  const navigation = useNavigation<NavigationProp>();
  const route = useRoute<RoutePropType>();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const [otp, setOtp] = useState("");

  const handleVerify = () => {
    if (otp.length === 6) {
      navigation.navigate("ProfileSetup", { phone: route.params.phone });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={theme.text} />
        </Pressable>
      </View>

      <View style={styles.content}>
        <ThemedText style={styles.title}>Verify your number</ThemedText>
        <ThemedText style={styles.subtitle}>
          Enter the 6-digit code sent to {route.params.phone}
        </ThemedText>

        <TextInputField
          value={otp}
          onChangeText={setOtp}
          placeholder="000000"
          keyboardType="number-pad"
          maxLength={6}
          autoFocus
          style={styles.input}
        />

        <Pressable>
          <ThemedText style={[styles.resend, { color: theme.primary }]}>
            Resend code
          </ThemedText>
        </Pressable>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Pressable
          onPress={handleVerify}
          disabled={otp.length !== 6}
          style={({ pressed }) => [
            styles.button,
            {
              backgroundColor: otp.length === 6 ? theme.primary : theme.gray,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Text style={styles.buttonText}>Verify</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
  },
  backButton: {
    padding: Spacing.sm,
    alignSelf: "flex-start",
  },
  content: {
    flex: 1,
    paddingHorizontal: Spacing.xl,
    paddingTop: Spacing["3xl"],
  },
  title: {
    ...Typography.title,
    fontSize: 28,
    marginBottom: Spacing.md,
  },
  subtitle: {
    ...Typography.body,
    opacity: 0.7,
    marginBottom: Spacing["3xl"],
  },
  input: {
    marginBottom: Spacing.lg,
    textAlign: "center",
    fontSize: 24,
    letterSpacing: 8,
  },
  resend: {
    ...Typography.body,
    fontWeight: "600",
  },
  footer: {
    paddingHorizontal: Spacing.xl,
  },
  button: {
    height: 52,
    borderRadius: 26,
    justifyContent: "center",
    alignItems: "center",
  },
  buttonText: {
    color: "#FFFFFF",
    ...Typography.headline,
  },
});
