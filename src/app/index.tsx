import { useCallback, useState } from "react";
import { Keyboard, TextInput, View } from "react-native";
import { router, useFocusEffect } from "expo-router";
import {
  ActionButton,
  Choice,
  Page,
  RowButton,
  Rule,
  SectionLabel,
  Segmented,
  StepRow,
  ThemedText,
} from "@/components/ui";
import {
  DEPTHS,
  LENSES,
  MAX_LENSES,
  compose,
  type Depth,
  type LensId,
} from "@/lib/compose";
import { releaseFocus } from "@/lib/release-focus";
import { recentStudies, saveStudy } from "@/lib/store";
import { palette, spacing, type } from "@/theme";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [lenses, setLenses] = useState<LensId[]>(["feynman", "first-principles"]);
  const [depth, setDepth] = useState<Depth>("working");
  const [, setRevision] = useState(0);

  useFocusEffect(
    useCallback(() => {
      setRevision((value) => value + 1);
    }, []),
  );

  const recent = recentStudies();
  const ready = topic.trim().length > 0 && lenses.length > 0;

  const toggleLens = (id: LensId) =>
    setLenses((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : current.length >= MAX_LENSES
          ? current
          : [...current, id],
    );

  const makeStudy = () => {
    if (!ready) return;
    Keyboard.dismiss();
    releaseFocus();
    const study = compose(topic, lenses, depth);
    saveStudy(study);
    router.push(`/study/${study.id}`);
  };

  return (
    <Page>
      <View style={{ gap: spacing.sm }}>
        <View style={{ flexDirection: "row", justifyContent: "space-between" }}>
          <ThemedText variant="caption" style={{ color: palette.ink }}>
            Forma
          </ThemedText>
          <ThemedText variant="caption">Local · Offline</ThemedText>
        </View>
        <Rule />
      </View>

      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="display" header level={2}>A shape for any topic</ThemedText>
        <ThemedText variant="subhead">
          One topic, up to three lenses, up to twelve recall cards. No searching, no wandering.
        </ThemedText>
      </View>

      <View style={{ gap: spacing.sm }}>
        <SectionLabel title="Topic" value={`${topic.trim().length} characters`} />
        <TextInput
          testID="topic-input"
          nativeID="topic-input"
          accessibilityLabel="Topic"
          autoComplete="off"
          value={topic}
          onChangeText={setTopic}
          placeholder="e.g. how neural networks learn…"
          placeholderTextColor={palette.muted}
          multiline
          maxLength={160}
          style={[
            type.title,
            {
              minHeight: 72,
              paddingVertical: spacing.sm,
              borderBottomWidth: 1,
              borderBottomColor: palette.control,
            },
          ]}
        />
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionLabel title="Lenses" value={`${lenses.length} / ${MAX_LENSES}`} />
        <View style={{ flexDirection: "row", flexWrap: "wrap", gap: spacing.sm }}>
          {LENSES.map((lens) => (
            <Choice
              key={lens.id}
              label={lens.name}
              selected={lenses.includes(lens.id)}
              onPress={() => toggleLens(lens.id)}
            />
          ))}
        </View>
      </View>

      <View style={{ gap: spacing.sm }}>
        <SectionLabel title="Depth" />
        <Segmented options={DEPTHS} value={depth} onChange={setDepth} />
      </View>

      <ActionButton label="Compose" onPress={makeStudy} disabled={!ready} />

      <View style={{ gap: spacing.md }}>
        <SectionLabel title="Recent" value={`${recent.length} / 3`} />
        {recent.length === 0 ? (
          <ThemedText variant="subhead">No studies this session</ThemedText>
        ) : (
          <View style={{ gap: spacing.xs }}>
            {recent.map((study) => (
              <RowButton
                key={study.id}
                label={study.topic}
                onPress={() => {
                  releaseFocus();
                  router.push(`/study/${study.id}`);
                }}
              >
                <View style={{ flexDirection: "row", justifyContent: "space-between", gap: spacing.md }}>
                  <ThemedText variant="body" numberOfLines={1} style={{ flex: 1 }}>
                    {study.topic}
                  </ThemedText>
                  <ThemedText variant="count">
                    {study.cards.length} · {study.depth}
                  </ThemedText>
                </View>
                <Rule style={{ marginTop: spacing.sm }} />
              </RowButton>
            ))}
          </View>
        )}
      </View>

      <View style={{ gap: spacing.md }}>
        <Rule />
        <StepRow number={1} title="Shape" detail="The engine decomposes one topic into lenses, cards and a path." />
        <StepRow number={2} title="Recall" detail="Cards use fixed intervals: ten minutes, one day, three days." />
        <StepRow number={3} title="Return" detail="The composite is the product. Open it tomorrow and keep the score." />
        <ThemedText variant="caption">Deterministic frames · No account · No network</ThemedText>
      </View>
    </Page>
  );
}
