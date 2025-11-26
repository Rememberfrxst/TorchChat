import { useState } from "react";
import { StyleSheet, FlatList, View, Pressable } from "react-native";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { MessageBubble } from "../components/MessageBubble";
import { TextInputField } from "../components/TextInputField";
import { Avatar } from "../components/Avatar";
import { ThemedText } from "../components/ThemedText";
import { RootStackParamList } from "../navigation/RootNavigator";
import { MOCK_MESSAGES, formatMessageTime } from "../utils/mockData";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";

type RoutePropType = RouteProp<RootStackParamList, "Chat">;
type NavigationProp = NativeStackNavigationProp<RootStackParamList, "Chat">;

export default function ChatScreen() {
  const route = useRoute<RoutePropType>();
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const [message, setMessage] = useState("");

  const messages = MOCK_MESSAGES[route.params.chatId] || [];

  const handleSend = () => {
    if (message.trim()) {
      setMessage("");
    }
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundDefault }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.sm, backgroundColor: theme.backgroundRoot }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="arrow-left" size={24} color={theme.text} />
        </Pressable>
        <Avatar name={route.params.contactName} avatar={route.params.contactAvatar} size={36} />
        <View style={styles.headerInfo}>
          <ThemedText style={styles.contactName}>{route.params.contactName}</ThemedText>
          <ThemedText style={[styles.status, { color: theme.gray }]}>online</ThemedText>
        </View>
        <View style={styles.headerActions}>
          <Pressable style={styles.iconButton}>
            <Feather name="phone" size={20} color={theme.text} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Feather name="video" size={20} color={theme.text} />
          </Pressable>
          <Pressable style={styles.iconButton}>
            <Feather name="more-vertical" size={20} color={theme.text} />
          </Pressable>
        </View>
      </View>

      <FlatList
        data={messages}
        keyExtractor={(item) => item.id}
        inverted
        renderItem={({ item }) => (
          <MessageBubble
            text={item.text}
            isSent={item.senderId === "me"}
            timestamp={formatMessageTime(item.timestamp)}
            status={item.status}
          />
        )}
        contentContainerStyle={styles.messageList}
      />

      <View style={[styles.composer, { paddingBottom: insets.bottom + Spacing.sm, backgroundColor: theme.backgroundRoot }]}>
        <Pressable style={styles.composerButton}>
          <Feather name="smile" size={24} color={theme.gray} />
        </Pressable>
        <TextInputField
          value={message}
          onChangeText={setMessage}
          placeholder="Message"
          multiline
          variant="rounded"
          style={styles.input}
        />
        <Pressable style={styles.composerButton}>
          <Feather name="paperclip" size={24} color={theme.gray} />
        </Pressable>
        <Pressable
          onPress={handleSend}
          style={[
            styles.sendButton,
            {
              backgroundColor: message.trim() ? theme.primary : theme.gray,
            },
          ]}
        >
          <Feather name={message.trim() ? "send" : "mic"} size={20} color="#FFFFFF" />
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
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.md,
    paddingBottom: Spacing.sm,
  },
  backButton: {
    padding: Spacing.sm,
    marginRight: Spacing.xs,
  },
  headerInfo: {
    flex: 1,
    marginLeft: Spacing.sm,
  },
  contactName: {
    ...Typography.headline,
  },
  status: {
    ...Typography.caption,
  },
  headerActions: {
    flexDirection: "row",
    gap: Spacing.xs,
  },
  iconButton: {
    padding: Spacing.sm,
  },
  messageList: {
    paddingVertical: Spacing.md,
  },
  composer: {
    flexDirection: "row",
    alignItems: "flex-end",
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    gap: Spacing.sm,
  },
  composerButton: {
    padding: Spacing.sm,
    paddingBottom: Spacing.md,
  },
  input: {
    flex: 1,
    maxHeight: 100,
  },
  sendButton: {
    width: 44,
    height: 44,
    borderRadius: 22,
    justifyContent: "center",
    alignItems: "center",
    marginBottom: Spacing.xs,
  },
});
