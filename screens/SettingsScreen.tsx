import { StyleSheet, View, ScrollView, Pressable, Alert } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "../components/ThemedText";
import { Avatar } from "../components/Avatar";
import { useAuth } from "../hooks/useAuth";
import { Spacing, Typography, BorderRadius } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";

interface SettingsItemProps {
  icon: keyof typeof Feather.glyphMap;
  label: string;
  onPress: () => void;
  destructive?: boolean;
}

function SettingsItem({ icon, label, onPress, destructive }: SettingsItemProps) {
  const { theme } = useTheme();
  
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.settingsItem,
        { backgroundColor: pressed ? theme.backgroundDefault : "transparent" },
      ]}
    >
      <Feather
        name={icon}
        size={20}
        color={destructive ? theme.red : theme.text}
      />
      <ThemedText
        style={[
          styles.settingsLabel,
          destructive ? { color: theme.red } : undefined,
        ]}
      >
        {label}
      </ThemedText>
      <Feather name="chevron-right" size={20} color={theme.gray} />
    </Pressable>
  );
}

export default function SettingsScreen() {
  const { user, logout } = useAuth();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  const handleLogout = () => {
    Alert.alert("Logout", "Are you sure you want to logout?", [
      { text: "Cancel", style: "cancel" },
      { text: "Logout", style: "destructive", onPress: logout },
    ]);
  };

  const handleDeleteAccount = () => {
    Alert.alert(
      "Delete Account",
      "This will permanently delete your account and all your data. This action cannot be undone.",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Delete",
          style: "destructive",
          onPress: () => {
            Alert.alert("Account Deleted", "Your account has been deleted.", [
              { text: "OK", onPress: logout },
            ]);
          },
        },
      ]
    );
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <ThemedText style={styles.title}>Settings</ThemedText>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          { paddingBottom: tabBarHeight + Spacing.xl },
        ]}
      >
        <Pressable style={styles.profileCard}>
          <Avatar name={user?.name || "User"} size={64} />
          <View style={styles.profileInfo}>
            <ThemedText style={styles.profileName}>{user?.name}</ThemedText>
            <ThemedText style={[styles.profileAbout, { color: theme.gray }]}>
              {user?.about || "Hey there!"}
            </ThemedText>
            <ThemedText style={[styles.profilePhone, { color: theme.gray }]}>
              {user?.phone}
            </ThemedText>
          </View>
          <Feather name="chevron-right" size={20} color={theme.gray} />
        </Pressable>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: theme.gray }]}>
            Account
          </ThemedText>
          <SettingsItem icon="lock" label="Privacy" onPress={() => {}} />
          <SettingsItem icon="shield" label="Security" onPress={() => {}} />
          <SettingsItem icon="key" label="Two-step verification" onPress={() => {}} />
          <SettingsItem icon="phone" label="Change number" onPress={() => {}} />
          <SettingsItem icon="trash-2" label="Delete account" onPress={handleDeleteAccount} destructive />
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: theme.gray }]}>
            Chats
          </ThemedText>
          <SettingsItem icon="image" label="Chat wallpaper" onPress={() => {}} />
          <SettingsItem icon="database" label="Chat backup" onPress={() => {}} />
          <SettingsItem icon="upload" label="Export chat" onPress={() => {}} />
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: theme.gray }]}>
            Notifications
          </ThemedText>
          <SettingsItem icon="bell" label="Message notifications" onPress={() => {}} />
          <SettingsItem icon="phone-call" label="Call notifications" onPress={() => {}} />
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: theme.gray }]}>
            Help
          </ThemedText>
          <SettingsItem icon="help-circle" label="FAQ" onPress={() => {}} />
          <SettingsItem icon="mail" label="Contact us" onPress={() => {}} />
          <SettingsItem icon="file-text" label="Terms and Privacy Policy" onPress={() => {}} />
        </View>

        <Pressable
          onPress={handleLogout}
          style={({ pressed }) => [
            styles.logoutButton,
            {
              backgroundColor: pressed ? theme.backgroundDefault : "transparent",
            },
          ]}>
          <ThemedText style={[styles.logoutText, { color: theme.red }]}>
            Logout
          </ThemedText>
        </Pressable>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    ...Typography.title,
    fontSize: 28,
  },
  content: {
    paddingTop: Spacing.md,
  },
  profileCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    marginBottom: Spacing.xl,
  },
  profileInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  profileName: {
    ...Typography.headline,
    marginBottom: Spacing.xs,
  },
  profileAbout: {
    ...Typography.subheadline,
    marginBottom: Spacing.xs,
  },
  profilePhone: {
    ...Typography.subheadline,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  sectionTitle: {
    ...Typography.subheadline,
    fontWeight: "600",
    textTransform: "uppercase",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.sm,
  },
  settingsItem: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    gap: Spacing.md,
  },
  settingsLabel: {
    ...Typography.body,
    flex: 1,
  },
  logoutButton: {
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.lg,
    alignItems: "center",
    marginTop: Spacing.xl,
  },
  logoutText: {
    ...Typography.headline,
  },
});
