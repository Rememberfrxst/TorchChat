import { StyleSheet, View, ScrollView, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import { ThemedText } from "../components/ThemedText";
import { Avatar } from "../components/Avatar";
import { useAuth } from "../hooks/useAuth";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";

export default function StatusScreen() {
  const { user } = useAuth();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <ThemedText style={styles.title}>Status</ThemedText>
        <View style={styles.headerActions}>
          <Pressable style={styles.iconButton}>
            <Feather name="settings" size={22} color={theme.text} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Feather name="more-vertical" size={22} color={theme.text} />
          </Pressable>
        </View>
      </View>

      <ScrollView
        contentContainerStyle={[
          styles.content,
          {
            paddingBottom: tabBarHeight + Spacing.xl,
          },
        ]}
      >
        <View style={styles.section}>
          <Pressable style={styles.myStatusCard}>
            <Avatar name={user?.name || "Me"} size={48} />
            <View style={styles.statusInfo}>
              <ThemedText style={styles.statusName}>My Status</ThemedText>
              <ThemedText style={[styles.statusTime, { color: theme.gray }]}>
                Tap to add status update
              </ThemedText>
            </View>
            <View style={[styles.addIcon, { backgroundColor: theme.primary }]}>
              <Feather name="plus" size={20} color="#FFFFFF" />
            </View>
          </Pressable>
        </View>

        <View style={styles.section}>
          <ThemedText style={[styles.sectionTitle, { color: theme.gray }]}>
            Recent updates
          </ThemedText>
          <ThemedText style={[styles.emptyState, { color: theme.gray }]}>
            No recent updates
          </ThemedText>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  title: {
    ...Typography.title,
    fontSize: 28,
  },
  headerActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  iconButton: {
    padding: Spacing.sm,
  },
  content: {
    paddingTop: Spacing.md,
  },
  section: {
    marginBottom: Spacing.xl,
  },
  myStatusCard: {
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
  },
  statusInfo: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  statusName: {
    ...Typography.headline,
    marginBottom: Spacing.xs,
  },
  statusTime: {
    ...Typography.subheadline,
  },
  addIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    justifyContent: "center",
    alignItems: "center",
  },
  sectionTitle: {
    ...Typography.subheadline,
    fontWeight: "600",
    textTransform: "uppercase",
    paddingHorizontal: Spacing.lg,
    marginBottom: Spacing.md,
  },
  emptyState: {
    ...Typography.body,
    textAlign: "center",
    paddingVertical: Spacing["3xl"],
  },
});
