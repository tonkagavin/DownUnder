import type { AnalyticsMetric } from '@downunder/types';
import { tokens } from '@downunder/ui';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';
import { useSession } from '../src/session';
import { Body, Card, Eyebrow, Muted, PrimaryButton, Screen, SecondaryButton, Title } from '../src/ui';

export default function Admin() {
  const { api } = useSession();
  const router = useRouter();
  const [metrics, setMetrics] = useState<AnalyticsMetric[]>([]);
  const [note, setNote] = useState('');
  const [extractNote, setExtractNote] = useState('');
  const [retention, setRetention] = useState<90 | 180 | 365>(90);
  const [retentionNote, setRetentionNote] = useState<string | null>(null);
  const [showSignoff, setShowSignoff] = useState(false);
  const [showGold, setShowGold] = useState(false);

  useEffect(() => {
    api
      .analytics()
      .then((data) => {
        setMetrics(data.metrics);
        setNote(data.note);
      })
      .catch(() => undefined);
  }, [api]);

  return (
    <Screen wide>
      <Eyebrow>Student health director</Eyebrow>
      <Title>What this campus is asking</Title>
      <Body>
        These counts are a sample campus, not a live tally of the clicks in this demo. Use them for staff time and next
        year’s budget. Anything under 10 is hidden so one student cannot be picked out. You never see a name.
      </Body>
      {metrics.map((row) => (
        <View key={row.metric} style={{ backgroundColor: tokens.color.surface, padding: 12, borderRadius: 12 }}>
          <Text style={{ fontWeight: '700' }}>
            {row.metric === 'checksThisWeek'
              ? 'Checks this week'
              : row.metric === 'knownInteractionFlags'
                ? 'Known interaction flags'
                : row.metric === 'possibleInteractionFlags'
                  ? 'Possible interaction flags'
                  : row.metric === 'noneKnownInSources'
                    ? 'No known interaction in our sources'
                    : row.metric === 'insufficientInformation'
                      ? 'Not enough information'
                      : row.metric === 'abstentionRatePct'
                        ? 'Abstention rate %'
                        : row.metric}
          </Text>
          <Text>{row.suppressed ? 'Suppressed (<10)' : row.value}</Text>
        </View>
      ))}
      <Muted>{note}</Muted>
      <Card>
        <Body>Rules version 2026.11. An advisor signature is required before a campus uses a version.</Body>
        <SecondaryButton label={showSignoff ? 'Hide sign-off' : 'Show sign-off'} onPress={() => setShowSignoff(!showSignoff)} />
        {showSignoff ? <Muted>Not signed yet. A row cannot ship until the advisor marks it signed. The record is who owns the tables.</Muted> : null}
      </Card>
      <Card>
        <Body>The launch gate is a pharmacist-labeled set with zero dangerous misses.</Body>
        <SecondaryButton label={showGold ? 'Hide the gold set' : 'Show the gold set'} onPress={() => setShowGold(!showGold)} />
        {showGold ? <Muted>The gate is 150 to 300 pairs and zero dangerous misses. This demo is 50 pairs. It is not a live score.</Muted> : null}
      </Card>
      <Card>
        <Body>How long this campus keeps a check. Encryption in transit and at rest. The HECVAT packet is what IT reviews before launch.</Body>
        {([90, 180, 365] as const).map((days) => (
          <SecondaryButton
            key={days}
            label={retention === days ? `Keep ${days} days` : `${days} days`}
            onPress={() => {
              setRetention(days);
              setRetentionNote(`Retention set to ${days} days for this campus. Checks older than that are removed. Audit records the law requires can remain, without a medicine name.`);
            }}
          />
        ))}
        {retentionNote ? <Muted>{retentionNote}</Muted> : null}
      </Card>
      <PrimaryButton
        label="Run label extraction on rifampin"
        onPress={async () => {
          try {
            const data = await api.runExtraction('9384');
            setExtractNote(
              data.statements.length === 0
                ? 'The cached rifampin label produced no birth-control sentence. That does not override a guideline.'
                : `${data.statements.length} statement(s) from the cached label. A model can only add “possible interaction.” It never sees a student’s chart.`
            );
          } catch {
            setExtractNote('The label model did not run. That does not change a guideline result, and it does not see a student’s chart.');
          }
        }}
      />
      {extractNote ? <Muted>{extractNote}</Muted> : null}
      <Pressable onPress={() => router.push('/planned')} accessibilityRole="button" accessibilityLabel="What comes after day one">
        <Muted>What comes after day one</Muted>
      </Pressable>
    </Screen>
  );
}
