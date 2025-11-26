import React from "react";
import { TextInput, StyleSheet, TextInputProps } from "react-native";
import { BorderRadius, Spacing, Typography } from "@/constants/theme";
import { useTheme } from "@/hooks/useTheme";

interface TextInputFieldProps extends TextInputProps {
  variant?: "default" | "rounded";
}

export function TextInputField({ variant = "default", style, ...props }: TextInputFieldProps) {
  const { theme } = useTheme();

  return (
    <TextInput
      style={[
        styles.input,
        {
          backgroundColor: theme.backgroundDefault,
          color: theme.text,
          borderRadius: variant === "rounded" ? BorderRadius.full : BorderRadius.xs,
        },
        style,
      ]}
      placeholderTextColor={theme.gray}
      {...props}
    />
  );
}

const styles = StyleSheet.create({
  input: {
    ...Typography.body,
    paddingHorizontal: Spacing.lg,
    paddingVertical: Spacing.md,
    minHeight: 48,
  },
});
