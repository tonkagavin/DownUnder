import { tokens } from '@downunder/ui';
import type { ReactNode } from 'react';
import { Text, View } from 'react-native';

const ink = tokens.color.ink;
const muted = tokens.color.muted;
const line = 'rgba(107, 58, 88, 0.28)';

const Frame = ({ kicker, children }: { kicker: string; children: ReactNode }) => (
  <View
    style={{
      borderRadius: 28,
      borderWidth: 1,
      borderColor: line,
      backgroundColor: 'rgba(255,255,255,0.62)',
      padding: 16,
      gap: 12,
      overflow: 'hidden'
    }}
  >
    <View style={{ height: 2, borderRadius: 2, backgroundColor: tokens.color.accent, opacity: 0.85 }} />
    <Text style={{ color: tokens.color.secondary, fontSize: 11, fontWeight: '700', letterSpacing: 1.4 }}>{kicker}</Text>
    {children}
  </View>
);

const Row = ({ title, detail, mark }: { title: string; detail?: string; mark?: string }) => (
  <View
    style={{
      minHeight: 48,
      borderRadius: 16,
      borderWidth: 1,
      borderColor: line,
      backgroundColor: tokens.color.surface,
      paddingHorizontal: 12,
      paddingVertical: 10,
      flexDirection: 'row',
      alignItems: 'center',
      justifyContent: 'space-between',
      gap: 8
    }}
  >
    <View style={{ flex: 1, gap: 2 }}>
      <Text style={{ color: ink, fontWeight: '700', fontSize: 15 }}>{title}</Text>
      {detail ? <Text style={{ color: muted, fontSize: 13 }}>{detail}</Text> : null}
    </View>
    {mark ? <Text style={{ color: tokens.color.accent, fontWeight: '700', fontSize: 12 }}>{mark}</Text> : null}
  </View>
);

const Chip = ({ label }: { label: string }) => (
  <View style={{ borderRadius: 999, backgroundColor: tokens.color.surface, borderWidth: 1, borderColor: line, paddingHorizontal: 10, paddingVertical: 6 }}>
    <Text style={{ color: ink, fontSize: 12, fontWeight: '700' }}>{label}</Text>
  </View>
);

export const FutureSketch = ({ id }: { id: string }) => {
  if (id === 'missed-dose') {
    return (
      <Frame kicker="LATER · MAYA">
        <Row title="Missed one combined pill" detail="Yesterday" mark="1" />
        <Row title="Take it when you remember" detail="No extra method for one missed pill" />
        <Row title="Reminder" detail="Off until she turns it on" mark="Opt in" />
      </Frame>
    );
  }
  if (id === 'needs-contraception') {
    return (
      <Frame kicker="LATER · ISOTRETINOIN">
        <Row title="Isotretinoin" detail="A reliable method is required" mark="Act" />
        <Row title="Source" detail="iPLEDGE" />
        <Row title="Her method" detail="Combined pill · still on the profile" />
      </Frame>
    );
  }
  if (id === 'pilot-measures') {
    return (
      <Frame kicker="LATER · DIRECTOR">
        <Row title="Confirmed flags" detail="This month, for the write-up" mark="11" />
        <Row title="Minutes saved" detail="Against her own baseline" />
        <Row title="Repeat checks" detail="Within 90 days" />
      </Frame>
    );
  }
  if (id === 'sso') {
    return (
      <Frame kicker="LATER · CAMPUS SIGN-IN">
        <Row title="Dr. Reyes" detail="Worklist" mark="On" />
        <Row title="Director" detail="Counts only" mark="On" />
        <Row title="Students" detail="Not on this roster" mark="Off" />
      </Frame>
    );
  }
  if (id === 'ehr-note') {
    return (
      <Frame kicker="LATER · CHART NOTE">
        <Row title="Rifampin × combined pill" detail="Known interaction · FSRH" />
        <Row title="Advised" detail="Copy. The chart is not written from here." />
      </Frame>
    );
  }
  if (id === 'pharmacist') {
    return (
      <Frame kicker="LATER · NO STUDENT ACCOUNT">
        <Row title="Method" detail="Combined pill" />
        <Row title="Medicine" detail="Rifampin" mark="Act" />
        <Row title="Hand-out" detail="Same four outcomes, ready to print" />
      </Frame>
    );
  }
  if (id === 'spanish') {
    return (
      <Frame kicker="LATER · ESPAÑOL">
        <Row title="Interacción conocida" detail="Actúe" mark="!" />
        <Row title="Etiqueta de la FDA" detail="The quoted sentence stays in English" />
      </Frame>
    );
  }
  if (id === 'rules-log') {
    return (
      <Frame kicker="LATER · RULES">
        <Row title="rifampin × combined pill" detail="Version 2026.11 · signed" />
        <Row title="What changed" detail="Backup method, 28 days · advisor" />
        <Row title="Old checks" detail="Left on the version that made them" />
      </Frame>
    );
  }
  if (id === 'partner-api') {
    return (
      <Frame kicker="LATER · ONE CALL">
        <Row title="POST /check" detail="Method, medicine" />
        <Row title="Back" detail="Outcome, sentence, source" mark="200" />
      </Frame>
    );
  }
  if (id === 'fhir') {
    return (
      <Frame kicker="PLATFORM · FROM THE CHART">
        <Row title="Opened from her record" detail="Only if she agrees" />
        <Row title="Flag back" detail="A note. Not an order." />
      </Frame>
    );
  }
  if (id === 'alumni') {
    return (
      <Frame kicker="PLATFORM · AFTER GRADUATION">
        <Row title="Personal account" detail="Email and a passkey" mark="Hers" />
        <Row title="Campus access" detail="Clinician and director" mark="Off" />
        <Row title="Count my checks" detail="Opt in. Off unless she turns it on." mark="Off" />
      </Frame>
    );
  }
  if (id === 'hormonal-conditions') {
    return (
      <Frame kicker="PLATFORM · SECOND QUESTION">
        <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>
          <Chip label="PCOS" />
          <Chip label="Endometriosis" />
          <Chip label="Hormonal acne" />
        </View>
        <Row title="Same engine" detail="The new medicine, the condition, and her method" />
      </Frame>
    );
  }
  if (id === 'pregnancy') {
    return (
      <Frame kicker="PLATFORM · WIDER QUESTION">
        <Row title="Planning a pregnancy" mark="On" />
        <Row title="Breastfeeding" mark="Off" />
        <Row title="Source" detail="LactMed and the label. Not a diagnosis." />
      </Frame>
    );
  }
  if (id === 'menopause') {
    return (
      <Frame kicker="PLATFORM · LATER LIFE">
        <Row title="Hormone therapy" detail="Checked against her other medicines" />
        <Row title="Record" detail="The one she started at 20" />
      </Frame>
    );
  }
  if (id === 'preventive') {
    return (
      <Frame kicker="PLATFORM · OPT IN">
        <Row title="Cervical screening" mark="On" />
        <Row title="HPV vaccination" mark="Off" />
        <Row title="Lock screen" detail="No reason shown" />
      </Frame>
    );
  }
  if (id === 'cohort') {
    return (
      <Frame kicker="PLATFORM · TOTALS ONLY">
        <Row title="Pill × inducers" detail="Known interaction" mark="40" />
        <Row title="A smaller cell" detail="Dropped" mark="<10" />
        <Row title="Name, medicine list" mark="Never" />
      </Frame>
    );
  }
  return (
    <Frame kicker="PREVIEW">
      <Row title="This screen is a sketch" detail="The check behind it does not run" />
    </Frame>
  );
};
