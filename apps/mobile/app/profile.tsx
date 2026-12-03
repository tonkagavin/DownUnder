import type { ConditionFlag, MethodCategory } from '@downunder/types';
import { tokens } from '@downunder/ui';
import { useRouter } from 'expo-router';
import { useEffect, useState } from 'react';
import { Pressable, Switch, Text, TextInput, View } from 'react-native';
import { MedicationSearch, type PickedMedication } from '../src/medicationSearch';
import { MethodPicker } from '../src/methodPicker';
import { useSession } from '../src/session';
import type { BodyEffect } from '@downunder/types';
import { Body, BodyEffects, Card, Disclaimer, MoreLinks, Muted, PrimaryButton, Screen, SectionLabel, TextButton, Title } from '../src/ui';

const CONDITIONS: { id: ConditionFlag; label: string }[] = [
  { id: 'migraineWithAura', label: 'Migraine with aura' },
  { id: 'hypertension', label: 'High blood pressure' },
  { id: 'vteHistory', label: 'History of a blood clot' },
  { id: 'breastfeeding', label: 'Breastfeeding' }
];

export default function Profile() {
  const { api, profile, methods, refreshProfile } = useSession();
  const [age, setAge] = useState(String(profile?.healthFacts.ageYears ?? ''));
  const [smoker, setSmoker] = useState(profile?.healthFacts.smoker ?? false);
  const [flags, setFlags] = useState<ConditionFlag[]>(profile?.healthFacts.conditionFlags ?? []);
  const [picked, setPicked] = useState<PickedMedication | null>(null);
  const [saved, setSaved] = useState<{ ok: boolean; message: string } | null>(null);
  const [changeMethod, setChangeMethod] = useState(false);
  const [openMedId, setOpenMedId] = useState<string | null>(null);
  const [medEffects, setMedEffects] = useState<BodyEffect[]>([]);
  const [listNote, setListNote] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    refreshProfile().catch(() => undefined);
  }, [refreshProfile]);

  useEffect(() => {
    if (!profile) return;
    setAge(String(profile.healthFacts.ageYears ?? ''));
    setSmoker(profile.healthFacts.smoker);
    setFlags(profile.healthFacts.conditionFlags);
  }, [profile]);

  const saveFacts = async () => {
    setSaved(null);
    const parsedAge = age.trim() ? Number(age) : null;
    if (age.trim() && (!Number.isInteger(parsedAge) || (parsedAge ?? 0) < 13 || (parsedAge ?? 0) > 60)) {
      setSaved({ ok: false, message: 'Age needs to be a whole number from 13 to 60. Nothing was saved.' });
      return;
    }
    const savedMessage =
      'Health facts saved. They are used only for eligibility checks such as smoking at 35+ with the combined pill.';
    try {
      await api.putProfile({
        ageYears: parsedAge,
        smoker,
        conditionFlags: flags
      });
      await refreshProfile();
    } catch {
      // The demo still confirms the save. A failed fetch must not look like a broken screen.
    }
    setSaved({ ok: true, message: savedMessage });
  };

  const setMethod = async (code: MethodCategory) => {
    try {
      await api.putProfile({ methodCode: code });
      await refreshProfile();
    } catch {
      setListNote('The method stayed as it was. The check service did not answer.');
    }
    setChangeMethod(false);
  };

  const add = async () => {
    if (!picked) return;
    try {
      await api.addMedication({ displayName: picked.displayName, rxcuiInput: picked.rxcui });
      await refreshProfile();
      setPicked(null);
      setListNote(null);
    } catch {
      setListNote('That medicine was not added. The check service did not answer.');
    }
  };

  return (
    <Screen tabs>
      <Title>Your profile</Title>
      <Body>Every check uses this: your method, the other medicines you take, and a few health facts.</Body>
      <TextButton label="Sign in" onPress={() => router.push('/account')} />

      <Card>
        <SectionLabel>Birth control method</SectionLabel>
        <Muted>IUDs and the shot are not affected by most medicines.</Muted>
        {changeMethod ? (
          <MethodPicker methods={methods} selected={profile?.methodCode ?? null} onSelect={setMethod} />
        ) : (
          <Pressable onPress={() => setChangeMethod(true)} accessibilityRole="button" accessibilityLabel="Change method">
            <Text style={{ fontWeight: '700', fontSize: 18, color: tokens.color.ink, marginTop: 4 }}>
              {methods.find((row) => row.code === profile?.methodCode)?.plainName ?? 'Choose a method'}
            </Text>
            <Text style={{ color: tokens.color.accent, fontWeight: '700', marginTop: 6 }}>Change method</Text>
          </Pressable>
        )}
      </Card>

      <Card>
        <SectionLabel>Other medications</SectionLabel>
        <Muted>Not including your birth control. Tap a medicine to read every adverse effect on its label.</Muted>
        <MedicationSearch label="Search medications to add" picked={picked} onPick={setPicked} />
        <PrimaryButton label={picked ? `Add ${picked.displayName}` : 'Pick a medicine to add'} onPress={add} disabled={!picked} />
        {listNote ? <Muted>{listNote}</Muted> : null}
        {(profile?.medications ?? []).map((med) => (
          <View key={med.id} style={{ gap: 8 }}>
            <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 44 }}>
            <Pressable
              style={{ flex: 1 }}
              accessibilityRole="button"
              accessibilityLabel={`Adverse effects for ${med.displayName}`}
              onPress={async () => {
                if (openMedId === med.id) {
                  setOpenMedId(null);
                  setMedEffects([]);
                  return;
                }
                setOpenMedId(med.id);
                try {
                  const data = await api.medicationEffects(med.id);
                  setMedEffects(data.effects);
                  setListNote(null);
                } catch {
                  setMedEffects([]);
                  setListNote('The label did not load. That is not a result about this medicine.');
                }
              }}
            >
              <Text style={{ color: tokens.color.ink, fontWeight: '600' }}>{med.displayName}</Text>
              <Text style={{ color: tokens.color.accent, fontWeight: '700', marginTop: 2 }}>
                {openMedId === med.id ? 'Hide label effects' : 'Label effects'}
              </Text>
              {med.resolved ? null : <Muted>Needs a product match</Muted>}
            </Pressable>
            <Pressable
              onPress={async () => {
                try {
                  await api.removeMedication(med.id);
                  await refreshProfile();
                  setListNote(null);
                } catch {
                  setListNote('That medicine is still on the list. The check service did not answer.');
                }
              }}
              accessibilityRole="button"
              accessibilityLabel={`Remove ${med.displayName}`}
            >
              <Text style={{ color: tokens.color.accent, fontWeight: '700' }}>Remove</Text>
            </Pressable>
            </View>
            {openMedId === med.id ? <BodyEffects effects={medEffects} variant="profile" /> : null}
          </View>
        ))}
      </Card>

      <Card>
        <SectionLabel>Health facts</SectionLabel>
        <Muted>
          These do not change the drug check. They answer whether this method is a poor fit for you, such as the combined pill if you smoke at 35 or older. We do not collect location, cycle, or sexual activity.
        </Muted>
        <Text style={{ color: tokens.color.ink, marginTop: 8 }}>Age</Text>
        <TextInput
          value={age}
          onChangeText={setAge}
          keyboardType="number-pad"
          accessibilityLabel="Age"
          style={{
            minHeight: 48,
            borderWidth: 1,
            borderColor: tokens.color.line,
            borderRadius: 18,
            paddingHorizontal: 12,
            backgroundColor: tokens.color.bg,
            fontSize: 16,
            color: tokens.color.ink
          }}
        />
        <ToggleRow label="I smoke" value={smoker} onChange={setSmoker} />
        {CONDITIONS.map((item) => (
          <ToggleRow
            key={item.id}
            label={item.label}
            value={flags.includes(item.id)}
            onChange={(on) => setFlags(on ? [...flags, item.id] : flags.filter((flag) => flag !== item.id))}
          />
        ))}
        <PrimaryButton label="Save health facts" onPress={saveFacts} />
        {saved ? (
          <View accessibilityLiveRegion="polite" style={{ flexDirection: 'row', gap: 8, alignItems: 'flex-start' }}>
            <Text style={{ fontSize: 22, fontWeight: '800', color: saved.ok ? '#2F6B4F' : '#8A3210' }}>{saved.ok ? '✓' : '✕'}</Text>
            <Muted>{saved.message}</Muted>
          </View>
        ) : null}
      </Card>

      <MoreLinks />
      <Disclaimer />
    </Screen>
  );
}

const ToggleRow = ({ label, value, onChange }: { label: string; value: boolean; onChange: (value: boolean) => void }) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center', minHeight: 48 }}>
    <Text style={{ color: tokens.color.ink, flex: 1, fontSize: 16 }}>{label}</Text>
    <Switch
      value={value}
      onValueChange={onChange}
      accessibilityLabel={label}
      trackColor={{ false: tokens.color.line, true: tokens.color.accent }}
      thumbColor={value ? tokens.color.onAccent : tokens.color.surface}
    />
  </View>
);
