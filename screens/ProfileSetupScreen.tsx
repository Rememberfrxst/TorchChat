import { View, StyleSheet, Pressable, Text } from "react-native";
import { useState } from "react";
import { useRoute, RouteProp } from "@react-navigation/native";
import { ThemedText } from "../components/ThemedText";
import { TextInputField } from "../components/TextInputField";
import { Avatar } from "../components/Avatar";
import { AuthStackParamList } from "../navigation/AuthNavigator";
import { useAuth } from "../hooks/useAuth";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";
import { Feather } from "@expo/vector-icons";

type RoutePropType = RouteProp<AuthStackParamList, "ProfileSetup">;

export default function ProfileSetupScreen() {
  const route = useRoute<RoutePropType>();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const { login } = useAuth();
  const [name, setName] = useState("");
  const [about, setAbout] = useState("");

  const handleComplete = async () => {
    if (name.trim()) {
      await login(
        {
          id: Math.random().toString(36).substring(7),
          phone: route.params.phone,
          name: name.trim(),
          about: about.trim() || "Hey there! I am using ChatApp",
        },
        "mock-token-" + Date.now()
      );
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={styles.content}>
        <View style={[{ paddingTop: insets.top + Spacing["3xl"] }]}>
          <ThemedText style={styles.title}>Profile setup</ThemedText>
          <ThemedText style={styles.subtitle}>
            Help your friends recognize you
          </ThemedText>

          <Pressable style={styles.avatarContainer}>
            <Avatar name={name || "User"} size={100} />
            <View style={[styles.editIcon, { backgroundColor: theme.primary }]}>
              <Feather name="camera" size={20} color="#FFFFFF" />
            </View>
          </Pressable>

          <TextInputField
            value={name}
            onChangeText={setName}
            placeholder="Display name"
            autoFocus
            style={styles.input}
          />

          <TextInputField
            value={about}
            onChangeText={setAbout}
            placeholder="About (optional)"
            multiline
            style={[styles.input, styles.aboutInput]}
          />
        </View>
      </View>

      <View style={[styles.footer, { paddingBottom: insets.bottom + Spacing.xl }]}>
        <Pressable
          onPress={handleComplete}
          disabled={!name.trim()}
          style={({ pressed }) => [
            styles.button,
            {
              backgroundColor: name.trim() ? theme.primary : theme.gray,
              opacity: pressed ? 0.9 : 1,
            },
          ]}
        >
          <Text style={styles.buttonText}>Complete</Text>
        </Pressable>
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
    paddingHorizontal: Spacing.xl,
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
  avatarContainer: {
    alignSelf: "center",
    marginBottom: Spacing["3xl"],
    position: "relative",
  },
  editIcon: {
    position: "absolute",
    bottom: 0,
    right: 0,
    width: 36,
    height: 36,
    borderRadius: 18,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 3,
    borderColor: "#FFFFFF",
  },
  input: {
    marginBottom: Spacing.lg,
  },
  aboutInput: {
    minHeight: 80,
    textAlignVertical: "top",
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
