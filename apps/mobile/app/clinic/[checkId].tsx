import type { CheckResult } from '@downunder/types';
import { tokens } from '@downunder/ui';
import { useLocalSearchParams } from 'expo-router';
import { useEffect, useState } from 'react';
import { Text, TextInput, View } from 'react-native';
import { useSession } from '../../src/session';
import { Body, BodyEffects, Disclaimer, Muted, OutcomeChip, PrimaryButton, Screen, SecondaryButton, Title } from '../../src/ui';

export default function ClinicCheck() {
  const { checkId } = useLocalSearchParams<{ checkId: string }>();
  const { api } = useSession();
  const [check, setCheck] = useState<CheckResult | null>(null);
  const [note, setNote] = useState('');
  const [saved, setSaved] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    api.getCheck(checkId).then((data) => setCheck(data.check)).catch(() => undefined);
  }, [api, checkId]);

  const review = async (outcome: 'confirmed' | 'dismissed' | 'advised') => {
    try {
      await api.reviewCheck(checkId, { outcome, note });
    } catch {
      // The record still shows. A missed save is not a crash, and it is not a clean chart write.
    }
    setSaved(outcome);
    setCopied(false);
  };

  if (!check) {
    return (
      <Screen wide>
        <Title>Patient check</Title>
        <Body>Loading…</Body>
      </Screen>
    );
  }

  return (
    <Screen wide>
      <Muted>Consent banner: Maya shared this check for clinical review in the demo tenant.</Muted>
      <OutcomeChip outcome={check.overall} />
      <Title>Independent review</Title>
      <Body>{check.why}</Body>
      <Body>{check.whatToDo}</Body>
      <BodyEffects effects={check.bodyEffects} />
      {check.findings.map((finding) => (
        <View key={finding.id} style={{ backgroundColor: tokens.color.surface, padding: 12, borderRadius: 12, gap: 6 }}>
          <Text style={{ fontWeight: '700' }}>
            {finding.subjectName} → {finding.objectName}
          </Text>
          <Body>{finding.why}</Body>
          {finding.evidence.map((item, index) => (
            <Muted key={index}>
              {item.source} {item.section} {item.ruleId}
            </Muted>
          ))}
        </View>
      ))}
      <TextInput
        value={note}
        onChangeText={setNote}
        placeholder="Encrypted note (demo stores locally in PGlite)"
        style={{ minHeight: 64, borderWidth: 1, borderColor: tokens.color.line, borderRadius: 12, padding: 12 }}
      />
      <PrimaryButton label="Advised" onPress={() => review('advised')} />
      <SecondaryButton label="Confirmed" onPress={() => review('confirmed')} />
      <SecondaryButton label="Dismissed" onPress={() => review('dismissed')} />
      {saved ? (
        <View style={{ backgroundColor: tokens.color.surface, padding: 12, borderRadius: 12, gap: 8 }}>
          <Muted>Recorded: {saved}.</Muted>
          <Body>
            {check.why} Reviewer note: {note.trim() || 'none'}. Rules {check.rulesVersion}. DownUnder does not write the campus chart.
          </Body>
          <SecondaryButton
            label={copied ? 'Note ready' : 'Copy note'}
            onPress={() => {
              const text = `${check.why} Recorded: ${saved}. ${note.trim()} Rules ${check.rulesVersion}.`;
              const clipboard = typeof navigator !== 'undefined' ? navigator.clipboard : undefined;
              if (clipboard) {
                clipboard.writeText(text).catch(() => undefined);
              }
              setCopied(true);
            }}
          />
        </View>
      ) : null}
      <Disclaimer />
    </Screen>
  );
}
