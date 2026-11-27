import Head from "expo-router/head";
import { Stack } from "expo-router";
import { palette } from "@/theme";

export default function Layout() {
  return (
    <>
      <Head>
        <meta name="description" content="Turn one topic into frames, lens prompts, recall cards and a five-step study path. Local, offline, deterministic." />
        <meta name="theme-color" content={palette.paper} />
      </Head>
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
    </>
  );
}
