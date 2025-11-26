import { Platform } from "react-native";

const whatsappGreen = "#25D366";
const whatsappTeal = "#075E54";

export const Colors = {
  light: {
    text: "#303030",
    buttonText: "#FFFFFF",
    tabIconDefault: "#8E8E93",
    tabIconSelected: whatsappGreen,
    link: "#34B7F1",
    backgroundRoot: "#FFFFFF",
    backgroundDefault: "#F0F0F0",
    backgroundSecondary: "#E5DDD5",
    backgroundTertiary: "#DCF8C6",
    primary: whatsappGreen,
    teal: whatsappTeal,
    lightGreen: "#DCF8C6",
    blue: "#34B7F1",
    red: "#FF3B30",
    yellow: "#FFC107",
    gray: "#8E8E93",
    lightGray: "#F0F0F0",
    darkGray: "#303030",
    messageBubbleOutgoing: "#DCF8C6",
    messageBubbleIncoming: "#FFFFFF",
  },
  dark: {
    text: "#ECEDEE",
    buttonText: "#FFFFFF",
    tabIconDefault: "#8E8E93",
    tabIconSelected: whatsappGreen,
    link: "#34B7F1",
    backgroundRoot: "#0B141A",
    backgroundDefault: "#1F2C34",
    backgroundSecondary: "#2A3942",
    backgroundTertiary: "#005C4B",
    primary: whatsappGreen,
    teal: whatsappTeal,
    lightGreen: "#005C4B",
    blue: "#34B7F1",
    red: "#FF3B30",
    yellow: "#FFC107",
    gray: "#8E8E93",
    lightGray: "#2A3942",
    darkGray: "#ECEDEE",
    messageBubbleOutgoing: "#005C4B",
    messageBubbleIncoming: "#1F2C34",
  },
};

export const Spacing = {
  xs: 4,
  sm: 8,
  md: 12,
  lg: 16,
  xl: 20,
  "2xl": 24,
  "3xl": 32,
  "4xl": 40,
  "5xl": 48,
  inputHeight: 48,
  buttonHeight: 52,
};

export const BorderRadius = {
  xs: 8,
  sm: 12,
  md: 18,
  lg: 24,
  xl: 30,
  "2xl": 40,
  "3xl": 50,
  full: 9999,
};

export const Typography = {
  title: {
    fontSize: 20,
    fontWeight: "700" as const,
  },
  headline: {
    fontSize: 17,
    fontWeight: "600" as const,
  },
  body: {
    fontSize: 16,
    fontWeight: "400" as const,
  },
  subheadline: {
    fontSize: 14,
    fontWeight: "400" as const,
  },
  caption: {
    fontSize: 12,
    fontWeight: "400" as const,
  },
};

export const Fonts = Platform.select({
  ios: {
    /** iOS `UIFontDescriptorSystemDesignDefault` */
    sans: "system-ui",
    /** iOS `UIFontDescriptorSystemDesignSerif` */
    serif: "ui-serif",
    /** iOS `UIFontDescriptorSystemDesignRounded` */
    rounded: "ui-rounded",
    /** iOS `UIFontDescriptorSystemDesignMonospaced` */
    mono: "ui-monospace",
  },
  default: {
    sans: "normal",
    serif: "serif",
    rounded: "normal",
    mono: "monospace",
  },
  web: {
    sans: "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif",
    serif: "Georgia, 'Times New Roman', serif",
    rounded:
      "'SF Pro Rounded', 'Hiragino Maru Gothic ProN', Meiryo, 'MS PGothic', sans-serif",
    mono: "SFMono-Regular, Menlo, Monaco, Consolas, 'Liberation Mono', 'Courier New', monospace",
  },
});
