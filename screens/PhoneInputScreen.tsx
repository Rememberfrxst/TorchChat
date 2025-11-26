import { View, StyleSheet, Pressable, Text } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { ThemedText } from "../components/ThemedText";
import { TextInputField } from "../components/TextInputField";
import { AuthStackParamList } from "../navigation/AuthNavigator";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";
import { Feather } from "@expo/vector-icons";

type NavigationProp = NativeStackNavigationProp<AuthStackParamList, "PhoneInput">;

export default function PhoneInputScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const [phone, setPhone] = useState("");

  const handleContinue = () => {
    if (phone.length >= 10) {
      navigation.navigate("OTPVerification", { phone });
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
        <ThemedText style={styles.title}>Enter your phone number</ThemedText>
        <ThemedText style={styles.subtitle}>
          We'll send you a verification code
        </ThemedText>

        <TextInputField
          value={phone}
          onChangeText={setPhone}
          placeholder="Phone number"
          keyboardType="phone-pad"
          autoFocus
          style={styles.input}
        />
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Pressable
          onPress={handleContinue}
          disabled={phone.length < 10}
          style={({ pressed }) => [
            styles.button,
            {
              backgroundColor: phone.length >= 10 ? theme.primary : theme.gray,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Text style={styles.buttonText}>Continue</Text>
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
