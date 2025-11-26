import { StyleSheet, FlatList, View, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { CallListItem } from "../components/CallListItem";
import { FloatingActionButton } from "../components/FloatingActionButton";
import { ThemedText } from "../components/ThemedText";
import { RootStackParamList } from "../navigation/RootNavigator";
import { MOCK_CALLS, getContactById, formatTimestamp } from "../utils/mockData";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function CallsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  const handleCallPress = (call: typeof MOCK_CALLS[0]) => {
    const contact = getContactById(call.contactId);
    if (contact) {
      navigation.navigate("ActiveCall", {
        callId: call.id,
        contactName: contact.name,
        isVideo: call.isVideo,
      });
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <ThemedText style={styles.title}>Calls</ThemedText>
        <Pressable style={styles.iconButton}>
          <Feather name="more-vertical" size={22} color={theme.text} />
        </Pressable>
      </View>

      <FlatList
        data={MOCK_CALLS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const contact = getContactById(item.contactId);
          return contact ? (
            <CallListItem
              id={item.id}
              name={contact.name}
              avatar={contact.avatar}
              callType={item.callType}
              isVideo={item.isVideo}
              timestamp={formatTimestamp(item.timestamp)}
              onPress={() => handleCallPress(item)}
              onInfoPress={() => {}}
            />
          ) : null;
        }}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: tabBarHeight + Spacing.xl },
        ]}
      />

      <FloatingActionButton
        icon="phone"
        onPress={() => navigation.navigate("ContactPicker")}
      />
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
  iconButton: {
    padding: Spacing.sm,
  },
  listContent: {
    paddingTop: Spacing.sm,
  },
});
