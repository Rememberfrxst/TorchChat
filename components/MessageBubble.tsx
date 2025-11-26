import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { Typography, Spacing, BorderRadius } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface MessageBubbleProps {
  text: string;
  isSent: boolean;
  timestamp: string;
  status?: "pending" | "sent" | "delivered" | "read";
}

export function MessageBubble({ text, isSent, timestamp, status = "sent" }: MessageBubbleProps) {
  const { theme } = useTheme();

  const getStatusIcon = () => {
    if (!isSent) return null;
    
    switch (status) {
      case "pending":
        return <Feather name="clock" size={14} color={theme.gray} />;
      case "sent":
        return <Feather name="check" size={14} color={theme.gray} />;
      case "delivered":
        return (
          <View style={{ flexDirection: "row", marginLeft: -6 }}>
            <Feather name="check" size={14} color={theme.gray} />
            <Feather name="check" size={14} color={theme.gray} />
          </View>
        );
      case "read":
        return (
          <View style={{ flexDirection: "row", marginLeft: -6 }}>
            <Feather name="check" size={14} color={theme.blue} />
            <Feather name="check" size={14} color={theme.blue} />
          </View>
        );
    }
  };

  return (
    <View
      style={[
        styles.container,
        isSent ? styles.sentContainer : styles.receivedContainer,
      ]}
    >
      <View
        style={[
          styles.bubble,
          {
            backgroundColor: isSent
              ? theme.messageBubbleOutgoing
              : theme.messageBubbleIncoming,
          },
        ]}
      >
        <Text style={[styles.text, { color: theme.text }]}>{text}</Text>
        <View style={styles.footer}>
          <Text style={[styles.timestamp, { color: theme.gray }]}>{timestamp}</Text>
          {getStatusIcon()}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    marginVertical: Spacing.xs,
    paddingHorizontal: Spacing.md,
  },
  sentContainer: {
    justifyContent: "flex-end",
  },
  receivedContainer: {
    justifyContent: "flex-start",
  },
  bubble: {
    maxWidth: "75%",
    borderRadius: BorderRadius.sm,
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
  },
  text: {
    ...Typography.body,
    marginBottom: Spacing.xs,
  },
  footer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-end",
    gap: 4,
  },
  timestamp: {
    ...Typography.caption,
  },
});
