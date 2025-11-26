import { StyleSheet, FlatList, View, Pressable } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ChatListItem } from "../components/ChatListItem";
import { FloatingActionButton } from "../components/FloatingActionButton";
import { ThemedText } from "../components/ThemedText";
import { RootStackParamList } from "../navigation/RootNavigator";
import { MOCK_CHATS, getContactById, formatTimestamp } from "../utils/mockData";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useTheme } from "../hooks/useTheme";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function ChatsScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  const handleChatPress = (chatId: string) => {
    const chat = MOCK_CHATS.find((c) => c.id === chatId);
    if (chat) {
      const contact = getContactById(chat.contactId);
      if (contact) {
        navigation.navigate("Chat", {
          chatId: chat.id,
          contactName: contact.name,
          contactAvatar: contact.avatar,
        });
      }
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <ThemedText style={styles.title}>Chats</ThemedText>
        <View style={styles.headerActions}>
          <Pressable style={styles.iconButton}>
            <Feather name="search" size={22} color={theme.text} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Feather name="more-vertical" size={22} color={theme.text} />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={MOCK_CHATS}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => {
          const contact = getContactById(item.contactId);
          return contact ? (
            <ChatListItem
              id={item.id}
              name={contact.name}
              avatar={contact.avatar}
              lastMessage={item.lastMessage}
              timestamp={formatTimestamp(item.timestamp)}
              unreadCount={item.unreadCount}
              onPress={() => handleChatPress(item.id)}
            />
          ) : null;
        }}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: tabBarHeight + 80 },
        ]}
      />

      <FloatingActionButton
        icon="edit"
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
  headerActions: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  iconButton: {
    padding: Spacing.sm,
  },
  listContent: {
    paddingTop: Spacing.sm,
  },
});
