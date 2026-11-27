import {
  Pressable,
  ScrollView,
  Text,
  View,
  type StyleProp,
  type TextProps,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import { layout, palette, radius, spacing, type } from "@/theme";

export function ThemedText({
  variant = "body",
  style,
  ...props
}: TextProps & { variant?: keyof typeof type }) {
  return <Text style={[type[variant] as TextStyle, style]} {...props} />;
}

export function Page({ children }: { children: React.ReactNode }) {
  return (
    <View style={{ flex: 1, backgroundColor: palette.paper }}>
      <ScrollView
        contentInsetAdjustmentBehavior="automatic"
        keyboardShouldPersistTaps="handled"
        contentContainerStyle={{
          alignItems: "center",
          paddingHorizontal: spacing.lg,
          paddingTop: spacing.lg,
          paddingBottom: spacing.xxxl,
        }}
      >
        <View style={{ width: "100%", maxWidth: layout.maxWidth, gap: spacing.xl }}>{children}</View>
      </ScrollView>
    </View>
  );
}

export function Rule({ style }: { style?: StyleProp<ViewStyle> }) {
  return <View style={[{ height: 1, backgroundColor: palette.line }, style]} />;
}

export function SectionLabel({ title, value }: { title: string; value?: string }) {
  return (
    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between" }}>
      <ThemedText variant="caption">{title}</ThemedText>
      {value ? <ThemedText variant="count">{value}</ThemedText> : null}
    </View>
  );
}

export function Choice({
  label,
  selected,
  onPress,
}: {
  label: string;
  selected: boolean;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        borderCurve: "continuous",
        borderWidth: 1,
        borderColor: selected ? palette.accent : palette.line,
        backgroundColor: selected ? palette.accentTint : palette.surface,
        opacity: pressed ? 0.65 : 1,
      })}
    >
      <ThemedText
        variant="headline"
        style={{ color: selected ? palette.accent : palette.muted }}
      >
        {label}
      </ThemedText>
    </Pressable>
  );
}

export function Segmented<T extends string>({
  options,
  value,
  onChange,
}: {
  options: readonly T[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <View style={{ flexDirection: "row", borderWidth: 1, borderColor: palette.line, borderRadius: radius.md, borderCurve: "continuous", overflow: "hidden" }}>
      {options.map((option, index) => (
        <Pressable
          key={option}
          accessibilityRole="button"
          accessibilityState={{ selected: option === value }}
          accessibilityLabel={option}
          onPress={() => onChange(option)}
          style={({ pressed }) => ({
            flex: 1,
            paddingVertical: spacing.sm,
            alignItems: "center",
            backgroundColor: option === value ? palette.ink : palette.surface,
            opacity: pressed ? 0.7 : 1,
            borderLeftWidth: index === 0 ? 0 : 1,
            borderLeftColor: palette.line,
          })}
        >
          <ThemedText
            variant="headline"
            style={{
              color: option === value ? palette.surface : palette.muted,
              textTransform: "capitalize",
            }}
          >
            {option}
          </ThemedText>
        </Pressable>
      ))}
    </View>
  );
}

export function ActionButton({
  label,
  onPress,
  disabled,
}: {
  label: string;
  onPress: () => void;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        backgroundColor: palette.ink,
        borderRadius: radius.md,
        borderCurve: "continuous",
        paddingVertical: spacing.md,
        alignItems: "center",
        opacity: disabled ? 0.35 : pressed ? 0.75 : 1,
      })}
    >
      <ThemedText variant="headline" style={{ color: palette.onAccent }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

export function SoftButton({
  label,
  onPress,
}: {
  label: string;
  onPress: () => void;
}) {
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        paddingVertical: spacing.sm,
        alignItems: "center",
        borderWidth: 1,
        borderColor: palette.line,
        borderRadius: radius.md,
        borderCurve: "continuous",
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <ThemedText variant="headline" style={{ color: palette.muted, textTransform: "capitalize" }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

export function StepRow({ number, title, detail }: { number: number; title: string; detail: string }) {
  return (
    <View style={{ flexDirection: "row", gap: spacing.md }}>
      <ThemedText variant="count" style={{ width: 18 }}>
        {String(number).padStart(2, "0")}
      </ThemedText>
      <View style={{ flex: 1, gap: spacing.xs }}>
        <ThemedText variant="headline">{title}</ThemedText>
        <ThemedText variant="subhead" selectable>
          {detail}
        </ThemedText>
      </View>
    </View>
  );
}
