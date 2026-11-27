import { useState, type ComponentProps } from "react";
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
import { focusRing, layout, palette, radius, spacing, type } from "@/theme";

type InteractionProps = Pick<
  ComponentProps<typeof Pressable>,
  "onFocus" | "onBlur" | "onHoverIn" | "onHoverOut"
>;

// Keyboard focus and pointer hover both need a visible state on web; native
// Pressable only exposes pressed, so track the other two explicitly.
function useInteraction() {
  const [focused, setFocused] = useState(false);
  const [hovered, setHovered] = useState(false);
  const interactionProps: InteractionProps = {
    onFocus: () => setFocused(true),
    onBlur: () => setFocused(false),
    onHoverIn: () => setHovered(true),
    onHoverOut: () => setHovered(false),
  };
  return { focused, hovered, interactionProps };
}

export function ThemedText({
  variant = "body",
  header,
  level,
  style,
  ...props
}: TextProps & { variant?: keyof typeof type; header?: boolean; level?: 2 | 3 }) {
  return (
    <Text
      accessibilityRole={header ? "header" : undefined}
      {...(level ? ({ "aria-level": level } as unknown as TextProps) : {})}
      style={[type[variant] as TextStyle, style]}
      {...props}
    />
  );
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
  const { focused, hovered, interactionProps } = useInteraction();
  return (
    <Pressable
      {...interactionProps}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 44,
        justifyContent: "center",
        paddingVertical: spacing.sm,
        paddingHorizontal: spacing.md,
        borderRadius: radius.md,
        borderCurve: "continuous",
        borderWidth: 1,
        borderColor: selected || focused ? palette.accent : hovered ? palette.control : palette.line,
        backgroundColor: selected ? palette.accentTint : hovered ? palette.paper : palette.surface,
        boxShadow: focused ? focusRing : undefined,
        opacity: pressed ? 0.65 : 1,
      })}
    >
      <ThemedText variant="headline" style={{ color: selected ? palette.accent : palette.ink }}>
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
    <View
      style={{
        flexDirection: "row",
        borderWidth: 1,
        borderColor: palette.control,
        borderRadius: radius.md,
        borderCurve: "continuous",
        overflow: "hidden",
      }}
    >
      {options.map((option, index) => (
        <SegmentOption
          key={option}
          option={option}
          selected={option === value}
          first={index === 0}
          onPress={() => onChange(option)}
        />
      ))}
    </View>
  );
}

function SegmentOption({
  option,
  selected,
  first,
  onPress,
}: {
  option: string;
  selected: boolean;
  first: boolean;
  onPress: () => void;
}) {
  const { focused, hovered, interactionProps } = useInteraction();
  return (
    <Pressable
      {...interactionProps}
      accessibilityRole="button"
      accessibilityState={{ selected }}
      accessibilityLabel={option}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: 44,
        justifyContent: "center",
        paddingVertical: spacing.sm,
        alignItems: "center",
        backgroundColor: selected ? palette.ink : hovered ? palette.accentTint : palette.surface,
        boxShadow: focused ? focusRing : undefined,
        opacity: pressed ? 0.7 : 1,
        borderLeftWidth: first ? 0 : 1,
        borderLeftColor: palette.control,
      })}
    >
      <ThemedText
        variant="headline"
        style={{ color: selected ? palette.surface : palette.ink, textTransform: "capitalize" }}
      >
        {option}
      </ThemedText>
    </Pressable>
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
  const { focused, hovered, interactionProps } = useInteraction();
  return (
    <Pressable
      {...interactionProps}
      accessibilityRole="button"
      accessibilityLabel={label}
      accessibilityState={{ disabled: !!disabled }}
      disabled={disabled}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 52,
        justifyContent: "center",
        backgroundColor: hovered ? palette.accent : palette.ink,
        borderRadius: radius.md,
        borderCurve: "continuous",
        paddingVertical: spacing.md,
        alignItems: "center",
        boxShadow: focused ? focusRing : undefined,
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
  const { focused, hovered, interactionProps } = useInteraction();
  return (
    <Pressable
      {...interactionProps}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        flex: 1,
        minHeight: 44,
        justifyContent: "center",
        paddingVertical: spacing.sm,
        alignItems: "center",
        borderWidth: 1,
        borderColor: focused ? palette.accent : hovered ? palette.control : palette.line,
        borderRadius: radius.md,
        borderCurve: "continuous",
        boxShadow: focused ? focusRing : undefined,
        opacity: pressed ? 0.6 : 1,
      })}
    >
      <ThemedText variant="headline" style={{ color: palette.ink, textTransform: "capitalize" }}>
        {label}
      </ThemedText>
    </Pressable>
  );
}

export function RowButton({
  label,
  onPress,
  children,
}: {
  label: string;
  onPress: () => void;
  children: React.ReactNode;
}) {
  const { focused, hovered, interactionProps } = useInteraction();
  return (
    <Pressable
      {...interactionProps}
      accessibilityRole="button"
      accessibilityLabel={label}
      onPress={onPress}
      style={({ pressed }) => ({
        minHeight: 44,
        justifyContent: "center",
        paddingVertical: spacing.sm,
        backgroundColor: hovered ? palette.accentTint : palette.paper,
        boxShadow: focused ? focusRing : undefined,
        opacity: pressed ? 0.55 : 1,
      })}
    >
      {children}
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
        {detail ? <ThemedText variant="subhead" selectable>{detail}</ThemedText> : null}
      </View>
    </View>
  );
}
