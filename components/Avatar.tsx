import React from "react";
import { View, Text, StyleSheet, Image } from "react-native";
import { useTheme } from "@/hooks/useTheme";

interface AvatarProps {
    name: string;
    avatar?: string;
    size?: number;
    showBorder?: boolean;
}

// Generate consistent color from name
function getAvatarColor(name: string): string {
    const colors = [
        "#FF6B6B", // Red
        "#4ECDC4", // Teal
        "#45B7D1", // Blue
        "#FFA07A", // Light Salmon
        "#98D8C8", // Mint
        "#F7DC6F", // Yellow
        "#BB8FCE", // Purple
        "#85C1E2", // Sky Blue
        "#F8B739", // Orange
        "#52B788", // Green
    ];

    const charCode = name.charCodeAt(0) + name.charCodeAt(name.length - 1);
    return colors[charCode % colors.length];
}

// Get initials from name
function getInitials(name: string): string {
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
        return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.substring(0, 2).toUpperCase();
}

export function Avatar({ name, avatar, size = 48, showBorder = false }: AvatarProps) {
    const { theme } = useTheme();
    const backgroundColor = getAvatarColor(name);
    const initials = getInitials(name);

    const containerStyle = {
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: avatar ? "transparent" : backgroundColor,
        borderWidth: showBorder ? 2 : 0,
        borderColor: "#FFFFFF",
    };

    const textStyle = {
        fontSize: size * 0.4,
        color: "#FFFFFF",
        fontWeight: "600" as const,
    };

    if (avatar) {
        return (
            <View style={[styles.container, containerStyle]}>
                <Image
                    source={{ uri: avatar }}
                    style={[styles.image, { width: size, height: size, borderRadius: size / 2 }]}
                    resizeMode="cover"
                />
            </View>
        );
    }

    return (
        <View style={[styles.container, styles.placeholder, containerStyle]}>
            <Text style={textStyle}>{initials}</Text>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        overflow: "hidden",
    },
    placeholder: {
        justifyContent: "center",
        alignItems: "center",
    },
    image: {
        width: "100%",
        height: "100%",
    },
});
