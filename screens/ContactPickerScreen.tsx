import { StyleSheet, FlatList, View, Pressable } from "react-native";
import { useState } from "react";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";
import { ContactListItem } from "../components/ContactListItem";
import { TextInputField } from "../components/TextInputField";
import { ThemedText } from "../components/ThemedText";
import { RootStackParamList } from "../navigation/RootNavigator";
import { MOCK_CONTACTS } from "../utils/mockData";
import { Spacing, Typography } from "../constants/theme";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTheme } from "../hooks/useTheme";

type NavigationProp = NativeStackNavigationProp<RootStackParamList, "ContactPicker">;

export default function ContactPickerScreen() {
  const navigation = useNavigation<NavigationProp>();
  const insets = useSafeAreaInsets();
  const { theme } = useTheme();
  const [search, setSearch] = useState("");

  const filteredContacts = MOCK_CONTACTS.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase())
  );

  const handleContactPress = (contact: typeof MOCK_CONTACTS[0]) => {
    navigation.goBack();
    setTimeout(() => {
      navigation.navigate("Chat", {
        chatId: "new",
        contactName: contact.name,
        contactAvatar: contact.avatar,
      });
    }, 100);
  };

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <View style={[styles.header, { paddingTop: insets.top + Spacing.lg }]}>
        <Pressable onPress={() => navigation.goBack()} style={styles.backButton}>
          <Feather name="x" size={24} color={theme.text} />
        </Pressable>
        <ThemedText style={styles.title}>Select contact</ThemedText>
      </View>

      <View style={styles.searchContainer}>
        <TextInputField
          value={search}
          onChangeText={setSearch}
          placeholder="Search contacts..."
          style={styles.searchInput}
        />
      </View>

      <FlatList
        data={filteredContacts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <ContactListItem
            id={item.id}
            name={item.name}
            phone={item.phone}
            avatar={item.avatar}
            onPress={() => handleContactPress(item)}
          />
        )}
        contentContainerStyle={[
          styles.listContent,
          { paddingBottom: insets.bottom + Spacing.xl },
        ]}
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
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  backButton: {
    padding: Spacing.sm,
    marginRight: Spacing.sm,
  },
  title: {
    ...Typography.title,
  },
  searchContainer: {
    paddingHorizontal: Spacing.lg,
    paddingBottom: Spacing.md,
  },
  searchInput: {
    marginBottom: 0,
  },
  listContent: {
    paddingTop: Spacing.sm,
  },
});
