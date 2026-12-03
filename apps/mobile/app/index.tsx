import { disclaimers } from '@downunder/ui';
import { useRouter } from 'expo-router';
import { View } from 'react-native';
import { useSession } from '../src/session';
import { Body, BrandMark, Disclaimer, Eyebrow, Muted, PrimaryButton, Screen, Title } from '../src/ui';

export default function DemoHub() {
  const router = useRouter();
  const { setRole } = useSession();
  return (
    <Screen>
      <BrandMark />
      <Eyebrow>One visit</Eyebrow>
      <Title>Maya was just prescribed rifampin.</Title>
      <Body>
        She is 20, on the combined pill, and already takes sertraline. The question is whether she can start rifampin
        without her pill failing. Follow that visit: her check, then the nurse practitioner who reviews it, then the
        student health director who sees the count.
      </Body>
      <PrimaryButton
        label="Start with Maya"
        onPress={() => {
          setRole('patient');
          router.replace('/home');
        }}
      />
      <View style={{ gap: 6 }}>
        <Disclaimer />
        <Muted>{disclaimers.neverSafe}</Muted>
      </View>
    </Screen>
  );
}
