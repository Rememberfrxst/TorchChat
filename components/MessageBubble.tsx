import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { Feather } from "@expo/vector-icons";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, Typography } from "@/constants/theme";

interface MessageBubbleProps {
    text: string;
    isSent: boolean;
    timestamp: string;
    status?: "pending" | "sent" | "delivered" | "read";
    showTail?: boolean;
}

export function MessageBubble({
    text,
    isSent,
    timestamp,
    status = "sent",
    showTail = true,
}: MessageBubbleProps) {
    const { theme } = useTheme();

    const bubbleStyle = {
        backgroundColor: isSent ? "#DCF8C6" : theme.backgroundSecondary,
        alignSelf: isSent ? ("flex-end" as const) : ("flex-start" as const),
        borderTopLeftRadius: isSent || !showTail ? 12 : 4,
        borderTopRightRadius: !isSent || !showTail ? 12 : 4,
        borderBottomLeftRadius: 12,
        borderBottomRightRadius: 12,
    };

    const textStyle = {
        color: isSent ? "#000000" : theme.text,
    };

    const renderStatus = () => {
        if (!isSent) return null;

        let iconName: keyof typeof Feather.glyphMap = "check";
        let iconColor = "#8E8E93";

        switch (status) {
            case "pending":
                iconName = "clock";
                iconColor = "#8E8E93";
                break;
            case "sent":
                iconName = "check";
                iconColor = "#8E8E93";
                break;
            case "delivered":
                iconName = "check";
                iconColor = "#8E8E93";
                break;
            case "read":
                iconName = "check";
                iconColor = "#34B7F1";
                break;
        }

        return (
            <View style={styles.statusContainer}>
                <Feather name={iconName} size={12} color={iconColor} />
                {(status === "delivered" || status === "read") && (
                    <Feather
                        name="check"
                        size={12}
                        color={iconColor}
                        style={styles.doubleCheck}
                    />
                )}
            </View>
        );
    };

    return (
        <View style={[styles.container, { alignSelf: bubbleStyle.alignSelf }]}>
            <View style={[styles.bubble, bubbleStyle]}>
                <Text style={[styles.text, textStyle]}>{text}</Text>
                <View style={styles.footer}>
                    <Text style={[styles.timestamp, { color: isSent ? "#666666" : theme.gray }]}>
                        {timestamp}
                    </Text>
                    {renderStatus()}
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        paddingHorizontal: Spacing.md,
        paddingVertical: Spacing.xs,
        maxWidth: "75%",
    },
    bubble: {
        paddingHorizontal: 12,
        paddingVertical: 8,
        shadowColor: "#000000",
        shadowOffset: { width: 0, height: 1 },
        shadowOpacity: 0.05,
        shadowRadius: 2,
        elevation: 1,
    },
    text: {
        ...Typography.body,
        marginBottom: 2,
    },
    footer: {
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "flex-end",
        marginTop: 2,
    },
    timestamp: {
        ...Typography.caption,
        fontSize: 11,
    },
    statusContainer: {
        flexDirection: "row",
        alignItems: "center",
        marginLeft: 4,
    },
    doubleCheck: {
        marginLeft: -6,
    },
});
