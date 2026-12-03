import { useRouter } from 'expo-router';
import { Pressable, Text } from 'react-native';
import { plannedFeatures } from '../../src/planned';
import { Body, Card, Muted, Screen, SectionLabel, Title } from '../../src/ui';
import { tokens } from '@downunder/ui';

export default function PlannedIndex() {
  const router = useRouter();
  const groups = ['Now', 'Pilot', 'Platform'] as const;
  return (
    <Screen tabs>
      <Title>What comes after day one</Title>
      <Body>
        Day one is the visit you already ran. Each row opens a sketch of a later screen. The check behind it does not run.
      </Body>
      {groups.filter((horizon) => horizon !== 'Now').map((horizon) => (
        <Card key={horizon}>
          <SectionLabel>{horizon === 'Pilot' ? 'The next year' : 'The platform'}</SectionLabel>
          {plannedFeatures
            .filter((feature) => feature.horizon === horizon)
            .map((feature) => (
              <Pressable
                key={feature.id}
                onPress={() => router.push(`/planned/${feature.id}`)}
                accessibilityRole="button"
                accessibilityLabel={feature.title}
                style={{ minHeight: 44, justifyContent: 'center' }}
              >
                <Text style={{ color: tokens.color.ink, fontWeight: '700', fontSize: 16 }}>{feature.title}</Text>
                <Muted>{feature.who}</Muted>
              </Pressable>
            ))}
        </Card>
      ))}
    </Screen>
  );
}
