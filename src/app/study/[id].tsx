import { useState } from "react";
import { Pressable, View } from "react-native";
import { useLocalSearchParams } from "expo-router";
import {
  ActionButton,
  Page,
  Rule,
  SectionLabel,
  SoftButton,
  StepRow,
  ThemedText,
} from "@/components/ui";
import { dueLabel, type Grade } from "@/lib/compose";
import { getProgress, getStudy, gradeCard } from "@/lib/store";
import { palette, radius, spacing } from "@/theme";

export default function Study() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const study = getStudy(id);
  const [index, setIndex] = useState(0);
  const [revealed, setRevealed] = useState(false);
  const [done, setDone] = useState(false);
  const [, setRevision] = useState(0);

  if (!study) {
    return (
      <Page>
        <ThemedText variant="title">Study not found</ThemedText>
        <ThemedText variant="subhead">This session has no composition.</ThemedText>
      </Page>
    );
  }

  const card = study.cards[index];
  const total = study.cards.length;
  const progress = getProgress(study.id);

  const grade = (value: Grade) => {
    if (!card) return;
    gradeCard(study.id, card.id, value);
    setRevision((current) => current + 1);
    setRevealed(false);
    if (index + 1 >= total) setDone(true);
    else setIndex(index + 1);
  };

  return (
    <Page>
      <View style={{ gap: spacing.sm }}>
        <ThemedText variant="caption">Shape</ThemedText>
        <ThemedText variant="display" header level={2}>{study.topic}</ThemedText>
        <ThemedText variant="subhead" selectable>
          {study.summary}
        </ThemedText>
        <Rule />
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionLabel title="Recall" value={done ? "complete" : `${index + 1} / ${total}`} />
        {done ? (
          <View style={{ gap: spacing.md }}>
            <ThemedText variant="title" header level={3} accessibilityLiveRegion="polite">
              Round complete
            </ThemedText>
            <ThemedText variant="subhead">
              Cards hold their next interval for this session.
            </ThemedText>
            <ActionButton
              label="Restart"
              onPress={() => {
                setIndex(0);
                setRevealed(false);
                setDone(false);
              }}
            />
          </View>
        ) : (
          <View style={{ gap: spacing.md }}>
            <Pressable
              testID="flashcard"
              accessibilityRole="button"
              accessibilityLabel={revealed ? `${card.front} ${card.back}` : card.front}
              onPress={() => setRevealed((current) => !current)}
              style={({ pressed }) => ({
                minHeight: 150,
                padding: spacing.lg,
                backgroundColor: palette.surface,
                borderWidth: 1,
                borderColor: palette.line,
                borderRadius: radius.md,
                borderCurve: "continuous",
                opacity: pressed ? 0.85 : 1,
                gap: spacing.md,
              })}
            >
              <ThemedText variant="title" header level={3} selectable>
                {card.front}
              </ThemedText>
              {revealed ? (
                <>
                  <Rule />
                  <ThemedText variant="subhead" selectable>
                    {card.back}
                  </ThemedText>
                  <ThemedText variant="caption">
                    due {dueLabel(progress[card.id])} · {card.lens}
                  </ThemedText>
                </>
              ) : (
                <ThemedText variant="caption">Tap to reveal</ThemedText>
              )}
            </Pressable>

            {revealed ? (
              <View style={{ flexDirection: "row", gap: spacing.sm }}>
                <SoftButton label="Again" onPress={() => grade("again")} />
                <SoftButton label="Good" onPress={() => grade("good")} />
                <SoftButton label="Easy" onPress={() => grade("easy")} />
              </View>
            ) : (
              <ActionButton label="Reveal" onPress={() => setRevealed(true)} />
            )}
          </View>
        )}
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionLabel title="Map" value="3 frames" />
        {study.frames.map((frame, position) => (
          <StepRow key={frame.title} number={position + 1} title={frame.title} detail={frame.detail} />
        ))}
        <Rule />
        <ThemedText variant="caption">Prerequisites</ThemedText>
        {study.prerequisites.map((item, position) => (
          <StepRow key={item} number={position + 1} title={item} detail="" />
        ))}
      </View>

      <View style={{ gap: spacing.lg }}>
        <SectionLabel title="Lenses" value={`${study.lenses.length} / 3`} />
        {study.lenses.map((lens) => (
          <View key={lens.id} style={{ gap: spacing.sm }}>
            <ThemedText variant="headline">{lens.name}</ThemedText>
            <ThemedText variant="subhead">{lens.intent}</ThemedText>
            <Rule />
            {lens.prompts.map((prompt, position) => (
              <StepRow key={prompt} number={position + 1} title={prompt} detail="" />
            ))}
          </View>
        ))}
      </View>

      <View style={{ gap: spacing.md }}>
        <SectionLabel title="Sequence" value="5 steps" />
        {study.sequence.map((step, position) => (
          <StepRow key={step.title} number={position + 1} title={step.title} detail={step.detail} />
        ))}
      </View>

      <View style={{ gap: spacing.sm }}>
        <Rule />
        <ThemedText variant="caption">Local composition · No account · No network</ThemedText>
      </View>
    </Page>
  );
}
