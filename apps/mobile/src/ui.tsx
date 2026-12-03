import type { BodyEffect, Outcome } from '@downunder/types';
import { disclaimers, methodVisual, tokens } from '@downunder/ui';
import { usePathname, useRouter } from 'expo-router';
import React, { useState, type ReactNode } from 'react';
import { Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { textScale, useDisplay, type Contrast, type Motion, type TextSize } from './display';
import { useSession } from './session';

export const Screen = ({
  children,
  tabs = false,
  wide = false
}: {
  children: ReactNode;
  tabs?: boolean;
  wide?: boolean;
}) => (
  <View style={styles.shell}>
    <ScrollView contentContainerStyle={[styles.screen, tabs && styles.screenTabs]} accessibilityRole="scrollbar">
      <View style={[styles.frame, wide && styles.frameWide]}>{children}</View>
    </ScrollView>
    {tabs ? (
      <View style={styles.tabDock} pointerEvents="box-none">
        <TabBar />
      </View>
    ) : null}
  </View>
);

const useReadable = () => {
  const { text, contrast } = useDisplay();
  const scale = textScale(text);
  return {
    scale,
    ink: contrast === 'higher' ? '#1A1014' : tokens.color.ink,
    muted: contrast === 'higher' ? '#2C1822' : tokens.color.muted,
    line: contrast === 'higher' ? '#6B3A58' : tokens.color.line
  };
};

export const Title = ({ children }: { children: ReactNode }) => {
  const { scale, ink } = useReadable();
  return (
    <Text style={[styles.title, { fontSize: Math.round(tokens.type.display * scale), color: ink }]} accessibilityRole="header">
      {children}
    </Text>
  );
};

export const Body = ({ children }: { children: ReactNode }) => {
  const { scale, ink } = useReadable();
  return <Text style={[styles.body, { fontSize: Math.round(tokens.type.body * scale), color: ink }]}>{children}</Text>;
};
export const Muted = ({ children }: { children: ReactNode }) => {
  const { scale, muted } = useReadable();
  return <Text style={[styles.muted, { fontSize: Math.round(tokens.type.small * scale), color: muted }]}>{children}</Text>;
};
export const Card = ({ children }: { children: ReactNode }) => {
  const { line } = useReadable();
  return <View style={[styles.card, { borderColor: line }]}>{children}</View>;
};
export const SectionLabel = ({ children }: { children: ReactNode }) => {
  const { scale } = useReadable();
  return <Text style={[styles.sectionLabel, { fontSize: Math.round(13 * scale) }]}>{children}</Text>;
};

export const Eyebrow = ({ children }: { children: ReactNode }) => (
  <View style={styles.eyebrowWrap}>
    <Text style={styles.eyebrow}>{children}</Text>
  </View>
);

export const BrandMark = ({ compact = false }: { compact?: boolean }) => (
  <View style={styles.brandRow}>
    <View style={[styles.mark, compact && styles.markCompact]}>
      <Text style={styles.markText}>DU</Text>
    </View>
    <Text style={styles.brandName}>DownUnder</Text>
  </View>
);

export const PrimaryButton = ({
  label,
  onPress,
  disabled
}: {
  label: string;
  onPress: () => void | Promise<void>;
  disabled?: boolean;
}) => {
  const { motion } = useDisplay();
  return (
    <Pressable
      onPress={() => {
        Promise.resolve(onPress()).catch(() => undefined);
      }}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={label}
      style={({ pressed }) => [styles.primary, disabled && styles.disabled, pressed && motion === 'full' && styles.pressed]}
    >
      <PrimaryLabel label={label} />
    </Pressable>
  );
};

export const SecondaryButton = ({ label, onPress, disabled }: { label: string; onPress: () => void | Promise<void>; disabled?: boolean }) => (
  <Pressable
    onPress={() => {
      Promise.resolve(onPress()).catch(() => undefined);
    }}
    disabled={disabled}
    accessibilityRole="button"
    accessibilityLabel={label}
    style={({ pressed }) => [styles.secondary, disabled && styles.disabled, pressed && styles.pressed]}
  >
    <Text style={styles.secondaryLabel}>{label}</Text>
  </Pressable>
);

export const TextButton = ({ label, onPress }: { label: string; onPress: () => void | Promise<void> }) => (
  <Pressable
    onPress={() => {
      Promise.resolve(onPress()).catch(() => undefined);
    }}
    accessibilityRole="button"
    accessibilityLabel={label}
    style={styles.textButton}
  >
    <Text style={styles.textButtonLabel}>{label}</Text>
  </Pressable>
);

export const Disclaimer = () => <Text style={styles.disclaimer}>{disclaimers.notMedicalAdvice}</Text>;

export const OutcomeChip = ({ outcome }: { outcome: Outcome }) => {
  const token = tokens.color.outcome[outcome];
  return (
    <View style={[styles.chip, { backgroundColor: token.bg }]} accessibilityLabel={token.label}>
      <Text style={[styles.chipIcon, { color: token.ink, borderColor: token.ink }]}>{token.icon}</Text>
      <Text style={[styles.chipLabel, { color: token.ink }]}>{token.label}</Text>
    </View>
  );
};

export const ProgressTrack = ({ step }: { step: 1 | 2 | 3 }) => {
  const labels = ['Identifying medication', 'Reading the label and adverse effects', 'Applying guidelines'];
  return (
    <View accessibilityLiveRegion="polite" style={styles.progress}>
      <View style={styles.progressRow}>
        {[1, 2, 3].map((item) => (
          <View key={item} style={[styles.progressDot, item <= step ? styles.progressDotOn : null]} />
        ))}
      </View>
      <Body>{labels[step - 1]}…</Body>
    </View>
  );
};

export const MethodGlyph = ({ code, size = 40 }: { code: string; size?: number }) => {
  const visual = methodVisual[code] ?? { glyph: '·', short: '' };
  return (
    <View
      style={{
        width: size,
        height: size,
        borderRadius: size / 2,
        backgroundColor: tokens.color.surfaceMuted,
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <Text style={{ color: tokens.color.accentDeep, fontWeight: '800', fontSize: size < 36 ? 11 : 13 }}>{visual.glyph}</Text>
    </View>
  );
};

const TabGlyph = ({ name, color }: { name: 'home' | 'check' | 'profile' | 'ask'; color: string }) => {
  if (name === 'home') {
    return (
      <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'flex-end' }}>
        <View
          style={{
            width: 0,
            height: 0,
            borderLeftWidth: 11,
            borderRightWidth: 11,
            borderBottomWidth: 9,
            borderLeftColor: 'transparent',
            borderRightColor: 'transparent',
            borderBottomColor: color,
            marginBottom: -1
          }}
        />
        <View style={{ width: 16, height: 12, borderWidth: 2, borderTopWidth: 0, borderColor: color }} />
      </View>
    );
  }
  if (name === 'check') {
    return (
      <View style={{ width: 24, height: 24 }}>
        <View
          style={{
            width: 14,
            height: 14,
            borderRadius: 7,
            borderWidth: 2.2,
            borderColor: color,
            marginTop: 2,
            marginLeft: 2
          }}
        />
        <View
          style={{
            position: 'absolute',
            width: 9,
            height: 2.2,
            backgroundColor: color,
            borderRadius: 1,
            right: 1,
            bottom: 5,
            transform: [{ rotate: '45deg' }]
          }}
        />
      </View>
    );
  }
  if (name === 'profile') {
    return (
      <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'flex-end', paddingBottom: 1 }}>
        <View style={{ width: 8, height: 8, borderRadius: 4, backgroundColor: color }} />
        <View style={{ width: 16, height: 9, borderTopLeftRadius: 8, borderTopRightRadius: 8, backgroundColor: color, marginTop: 2 }} />
      </View>
    );
  }
  return (
    <View style={{ width: 24, height: 24, alignItems: 'center', justifyContent: 'center' }}>
      <View style={{ width: 18, height: 13, borderRadius: 6, borderWidth: 2.2, borderColor: color }} />
      <View
        style={{
          width: 0,
          height: 0,
          borderLeftWidth: 4,
          borderRightWidth: 4,
          borderTopWidth: 5,
          borderLeftColor: 'transparent',
          borderRightColor: 'transparent',
          borderTopColor: color,
          alignSelf: 'flex-start',
          marginLeft: 6,
          marginTop: -2
        }}
      />
    </View>
  );
};

const PrimaryLabel = ({ label }: { label: string }) => {
  const { scale } = useReadable();
  return <Text style={[styles.primaryLabel, { fontSize: Math.round(16 * scale) }]}>{label}</Text>;
};

export const ServiceNotice = () => {
  const { serviceDown, retryService } = useSession();
  if (!serviceDown) return null;
  return (
    <View accessibilityLiveRegion="polite" style={styles.serviceBanner}>
      <Text style={styles.serviceText}>
        The check service is not running. That does not mean a combination is fine. Start the API, then try again.
      </Text>
      <Pressable onPress={() => retryService().catch(() => undefined)} accessibilityRole="button" accessibilityLabel="Try the check service again">
        <Text style={styles.serviceAction}>Try again</Text>
      </Pressable>
    </View>
  );
};

const Choice = ({ label, selected, onPress }: { label: string; selected: boolean; onPress: () => void }) => (
  <Pressable
    onPress={onPress}
    accessibilityRole="button"
    accessibilityState={{ selected }}
    style={{
      minHeight: 36,
      paddingHorizontal: 10,
      borderRadius: 999,
      justifyContent: 'center',
      backgroundColor: selected ? tokens.color.secondary : tokens.color.surfaceMuted
    }}
  >
    <Text style={{ color: selected ? tokens.color.onAccent : tokens.color.secondary, fontSize: 12, fontWeight: '700' }}>{label}</Text>
  </Pressable>
);

export const DisplayControls = () => {
  const { text, contrast, motion, setText, setContrast, setMotion } = useDisplay();
  const [open, setOpen] = useState(false);
  return (
    <View style={{ gap: 8, paddingHorizontal: 16, paddingBottom: 8, backgroundColor: tokens.color.bg }}>
      <Pressable onPress={() => setOpen(!open)} accessibilityRole="button" accessibilityLabel="Display settings" style={{ alignSelf: 'flex-end' }}>
        <Text style={{ color: tokens.color.secondary, fontWeight: '600', fontSize: 13, textDecorationLine: 'underline' }}>
          {open ? 'Hide display' : 'Display'}
        </Text>
      </Pressable>
      {open ? (
        <View style={{ gap: 8 }}>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <Text style={{ color: tokens.color.muted, fontSize: 12, fontWeight: '700' }}>Text</Text>
            {(['default', 'larger', 'largest'] as TextSize[]).map((item) => (
              <Choice key={item} label={item} selected={text === item} onPress={() => setText(item)} />
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <Text style={{ color: tokens.color.muted, fontSize: 12, fontWeight: '700' }}>Contrast</Text>
            {(['standard', 'higher'] as Contrast[]).map((item) => (
              <Choice key={item} label={item} selected={contrast === item} onPress={() => setContrast(item)} />
            ))}
          </View>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
            <Text style={{ color: tokens.color.muted, fontSize: 12, fontWeight: '700' }}>Motion</Text>
            {(['full', 'reduced'] as Motion[]).map((item) => (
              <Choice key={item} label={item} selected={motion === item} onPress={() => setMotion(item)} />
            ))}
          </View>
        </View>
      ) : null}
    </View>
  );
};

export const TabBar = () => {
  const pathname = usePathname();
  const router = useRouter();
  const { role } = useSession();
  if (role !== 'patient') return null;
  const tabs = [
    { href: '/home', label: 'Home', icon: 'home' as const },
    { href: '/check', label: 'Check', icon: 'check' as const },
    { href: '/profile', label: 'Profile', icon: 'profile' as const },
    { href: '/ask', label: 'Ask', icon: 'ask' as const }
  ];
  return (
    <View style={styles.tabBar} accessibilityRole="tablist">
      {tabs.map((tab) => {
        const active = pathname === tab.href || pathname.startsWith(`${tab.href}/`);
        const color = active ? tokens.color.accent : '#987381';
        return (
          <Pressable
            key={tab.href}
            onPress={() => router.push(tab.href)}
            accessibilityRole="tab"
            accessibilityState={{ selected: active }}
            accessibilityLabel={tab.label}
            style={styles.tabItem}
          >
            <TabGlyph name={tab.icon} color={color} />
            {active ? <View style={styles.tabDot} /> : <View style={styles.tabDotOff} />}
          </Pressable>
        );
      })}
    </View>
  );
};

export const BodyEffects = ({
  effects,
  variant = 'check'
}: {
  effects: BodyEffect[] | undefined;
  variant?: 'check' | 'profile';
}) => {
  const groups = (effects ?? []).filter((group) => group.effects.length > 0);
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <View style={{ gap: 12 }}>
      <SectionLabel>{variant === 'check' ? 'Because of your birth control' : 'Adverse effects on the label'}</SectionLabel>
      <Muted>
        {variant === 'check'
          ? 'Only effects the label ties to your method. The rest of the label is not shown here. Open the medicine on your profile to read it. Nothing listed is not the same as safe.'
          : 'Everything the label lists for this medicine, including effects that have nothing to do with birth control. This is not a prediction of what will happen to you.'}
      </Muted>
      {groups.length === 0 && variant === 'check' ? (
        <Muted>No adverse effect tied to your method showed up for this check.</Muted>
      ) : null}
      {groups.map((group) => {
        const key = `${group.medicationName}-${group.section}`;
        const showAll = open[key] ?? false;
        const visible = showAll ? group.effects : group.effects.slice(0, 5);
        return (
          <Card key={key}>
            <Text style={{ fontWeight: '700', color: tokens.color.ink, fontSize: 16 }}>
              {group.medicationName} · {group.section}
            </Text>
            <Muted>{group.source}</Muted>
            {visible.map((effect, index) => (
              <Body key={`${key}-${index}`}>{effect}</Body>
            ))}
            {group.effects.length > 5 ? (
              <TextButton
                label={showAll ? 'Show fewer' : `Show all ${group.effects.length} from this section`}
                onPress={() => setOpen((current) => ({ ...current, [key]: !showAll }))}
              />
            ) : null}
            <Muted>{group.note}</Muted>
          </Card>
        );
      })}
    </View>
  );
};

const Chevron = () => <Text style={{ color: tokens.color.muted, fontSize: 18, fontWeight: '600' }}>›</Text>;

export const MoreLinks = () => {
  const router = useRouter();
  const links = [
    { label: 'Privacy center', href: '/privacy' },
    { label: 'How DownUnder decides', href: '/how' },
    { label: 'Find a pharmacist', href: '/help' }
  ];
  return (
    <View>
      {links.map((link) => (
        <Pressable
          key={link.href}
          onPress={() => router.push(link.href)}
          accessibilityRole="button"
          accessibilityLabel={link.label}
          style={styles.linkRow}
        >
          <Text style={styles.linkLabel}>{link.label}</Text>
          <Chevron />
        </Pressable>
      ))}
    </View>
  );
};

const font = 'DM Sans';

const styles = StyleSheet.create({
  shell: { flex: 1, backgroundColor: tokens.color.bg },
  screen: { flexGrow: 1, backgroundColor: tokens.color.bg, padding: 20 },
  screenTabs: { paddingBottom: 88 },
  frame: { width: '100%', maxWidth: 430, alignSelf: 'center', gap: 24, paddingBottom: 24 },
  frameWide: { maxWidth: 720 },
  title: {
    fontFamily: font,
    fontSize: 36,
    color: tokens.color.ink,
    fontWeight: '700',
    letterSpacing: -1.2,
    lineHeight: 38
  },
  body: { fontFamily: font, fontSize: tokens.type.body, color: tokens.color.ink, lineHeight: 24 },
  muted: { fontFamily: font, fontSize: tokens.type.small, color: tokens.color.muted, lineHeight: 21 },
  sectionLabel: {
    fontSize: 11,
    fontWeight: '700',
    color: tokens.color.muted,
    letterSpacing: 1.3,
    textTransform: 'uppercase'
  },
  card: {
    backgroundColor: tokens.color.surface,
    borderRadius: tokens.radius.md,
    padding: 16,
    gap: 8,
    borderWidth: 1,
    borderColor: tokens.color.line
  },
  eyebrowWrap: { alignSelf: 'flex-start' },
  eyebrow: { color: tokens.color.muted, fontSize: 11, fontWeight: '700', letterSpacing: 1.3, textTransform: 'uppercase' },
  brandRow: { flexDirection: 'row', alignItems: 'center', gap: 10 },
  mark: {
    width: 34,
    height: 34,
    borderRadius: 10,
    backgroundColor: tokens.color.accent,
    alignItems: 'center',
    justifyContent: 'center'
  },
  markCompact: { width: 34, height: 34, borderRadius: 10 },
  markText: { color: tokens.color.onAccent, fontWeight: '700', fontSize: 11, letterSpacing: 0.2 },
  brandName: { fontSize: 17, fontWeight: '700', color: tokens.color.ink, letterSpacing: -0.3 },
  primary: {
    minHeight: tokens.target,
    backgroundColor: tokens.color.accent,
    borderRadius: tokens.radius.pill,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16
  },
  primaryLabel: { color: tokens.color.onAccent, fontSize: 15, fontWeight: '700' },
  secondary: {
    minHeight: tokens.target,
    borderRadius: tokens.radius.pill,
    borderWidth: 1.5,
    borderColor: tokens.color.secondary,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
    backgroundColor: tokens.color.surface
  },
  secondaryLabel: { color: tokens.color.secondary, fontSize: 15, fontWeight: '700' },
  textButton: { minHeight: 44, justifyContent: 'center' },
  textButtonLabel: { color: tokens.color.accent, fontSize: 16, fontWeight: '700' },
  pressed: { opacity: 0.88 },
  disabled: { opacity: 0.45 },
  disclaimer: {
    fontSize: 12,
    color: tokens.color.muted,
    lineHeight: 19,
    borderLeftWidth: 2,
    borderLeftColor: tokens.color.line,
    paddingLeft: 14
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 7,
    borderRadius: tokens.radius.pill,
    paddingVertical: 7,
    paddingLeft: 7,
    paddingRight: 11,
    alignSelf: 'flex-start'
  },
  chipIcon: {
    width: 19,
    height: 19,
    borderRadius: 10,
    borderWidth: 1,
    textAlign: 'center',
    lineHeight: 17,
    fontSize: 11,
    fontWeight: '700',
    overflow: 'hidden'
  },
  chipLabel: { fontSize: 12, fontWeight: '700', flexShrink: 1 },
  progress: { gap: 8, paddingVertical: 4 },
  progressRow: { flexDirection: 'row', gap: 8 },
  progressDot: { flex: 1, height: 6, borderRadius: 99, backgroundColor: tokens.color.line },
  progressDotOn: { backgroundColor: tokens.color.accent },
  tabDock: { position: 'absolute', left: 0, right: 0, bottom: 14, alignItems: 'center' },
  tabBar: {
    width: '92%',
    maxWidth: 410,
    height: 68,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    borderWidth: 1,
    borderColor: tokens.color.line,
    borderRadius: 24,
    backgroundColor: 'rgba(255,255,255,0.94)'
  },
  tabItem: { width: 44, height: 56, alignItems: 'center', justifyContent: 'center', gap: 6 },
  tabDot: { width: 6, height: 6, borderRadius: 3, backgroundColor: tokens.color.accent },
  tabDotOff: { width: 6, height: 6 },
  linkRow: {
    minHeight: 48,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderBottomWidth: 1,
    borderBottomColor: tokens.color.line,
    paddingVertical: 12
  },
  linkLabel: { color: tokens.color.ink, fontSize: 14, fontWeight: '600' },
  serviceBanner: {
    backgroundColor: '#F8D9C8',
    paddingHorizontal: 16,
    paddingVertical: 10,
    gap: 6
  },
  serviceText: { color: '#8A3210', fontSize: 14, lineHeight: 20 },
  serviceAction: { color: '#8A3210', fontWeight: '700', fontSize: 16, minHeight: 44 }
});
