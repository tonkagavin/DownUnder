import { tokens } from '@downunder/ui';
import { useState } from 'react';
import { Pressable, Text } from 'react-native';
import { Body, Card, Muted, PrimaryButton, Screen, Title } from '../src/ui';

export default function Account() {
  const [mode, setMode] = useState<'guest' | 'passkey'>('guest');
  const [saved, setSaved] = useState<string | null>(null);

  return (
    <Screen tabs>
      <Title>Sign in</Title>
      <Body>On day one she can check with no account, or save the profile with a passkey. The campus cannot see either one unless she shares a check.</Body>
      <Pressable
        onPress={() => {
          setMode('guest');
          setSaved(null);
        }}
        accessibilityRole="button"
        accessibilityState={{ selected: mode === 'guest' }}
        style={{
          minHeight: 48,
          borderRadius: 16,
          borderWidth: 2,
          borderColor: mode === 'guest' ? tokens.color.accent : tokens.color.line,
          padding: 12
        }}
      >
        <Text style={{ fontWeight: '700', color: tokens.color.ink }}>Check without an account</Text>
        <Muted>The list stays on this device. She can delete it from the privacy center.</Muted>
      </Pressable>
      <Pressable
        onPress={() => {
          setMode('passkey');
          setSaved(null);
        }}
        accessibilityRole="button"
        accessibilityState={{ selected: mode === 'passkey' }}
        style={{
          minHeight: 48,
          borderRadius: 16,
          borderWidth: 2,
          borderColor: mode === 'passkey' ? tokens.color.accent : tokens.color.line,
          padding: 12
        }}
      >
        <Text style={{ fontWeight: '700', color: tokens.color.ink }}>Save with a passkey</Text>
        <Muted>No password. The same list is there when she comes back. This demo uses the role switcher in place of the phone prompt.</Muted>
      </Pressable>
      <PrimaryButton
        label={mode === 'passkey' ? 'Use a passkey' : 'Continue without an account'}
        onPress={() =>
          setSaved(
            mode === 'passkey'
              ? 'Passkey noted. In the shipped app her phone asks her to confirm. This demo stays on the role switcher.'
              : 'Continuing without an account. Nothing was sent to the campus.'
          )
        }
      />
      {saved ? (
        <Card>
          <Body>{saved}</Body>
        </Card>
      ) : null}
    </Screen>
  );
}
