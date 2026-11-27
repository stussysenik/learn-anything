import { Stack } from "expo-router";
import { palette } from "@/theme";

export default function Layout() {
  return (
    <Stack
      screenOptions={{
        headerStyle: { backgroundColor: palette.paper },
        headerTintColor: palette.ink,
        headerTitleStyle: { fontWeight: "600" },
        headerShadowVisible: false,
        contentStyle: { backgroundColor: palette.paper },
      }}
    >
      <Stack.Screen name="index" options={{ title: "Forma" }} />
      <Stack.Screen name="study/[id]" options={{ title: "Study" }} />
    </Stack>
  );
}
