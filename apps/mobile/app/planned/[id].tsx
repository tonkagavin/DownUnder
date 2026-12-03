import { useLocalSearchParams, useRouter } from 'expo-router';
import { plannedFeatures } from '../../src/planned';
import { FutureSketch } from '../../src/futureSketch';
import { Muted, Screen, SecondaryButton, Title } from '../../src/ui';

export default function PlannedFeature() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const feature = plannedFeatures.find((item) => item.id === id);

  if (!feature) {
    return (
      <Screen tabs>
        <Title>Not on the list</Title>
        <SecondaryButton label="Back to planned features" onPress={() => router.replace('/planned')} />
      </Screen>
    );
  }

  const when = feature.horizon === 'Platform' ? 'Platform' : feature.horizon === 'Now' ? 'Day one' : 'The next year';

  return (
    <Screen tabs>
      <Muted>
        {when} · sketch
      </Muted>
      <Title>{feature.title}</Title>
      <FutureSketch id={feature.id} />
      <Muted>A picture of the later screen. The check does not run.</Muted>
      <SecondaryButton label="Back to the list" onPress={() => router.back()} />
    </Screen>
  );
}
