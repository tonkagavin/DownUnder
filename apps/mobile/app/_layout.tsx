import { tokens } from '@downunder/ui';
import { Slot, usePathname, useRouter } from 'expo-router';
import { useEffect } from 'react';
import { Platform, Pressable, Text, View } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import { DisplayProvider } from '../src/display';
import { DisplayControls, ServiceNotice } from '../src/ui';
import React from 'react';
import { SessionProvider, useSession, type Role } from '../src/session';

const Switcher = () => {
  const { role, setRole } = useSession();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (pathname.startsWith('/clinic')) setRole('clinician');
    else if (pathname.startsWith('/admin')) setRole('admin');
    else if (pathname !== '/') setRole('patient');
  }, [pathname, setRole]);

  const go = (next: Role) => {
    setRole(next);
    if (next === 'clinician') router.push('/clinic');
    else if (next === 'admin') router.push('/admin');
    else router.push('/home');
  };

  return (
    <View style={{ backgroundColor: tokens.color.bg, alignItems: 'center' }}>
      <View
        style={{
          width: '100%',
          maxWidth: 430,
          height: 46,
          paddingHorizontal: 20,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'space-between',
          borderBottomWidth: 1,
          borderBottomColor: 'rgba(107, 58, 88, 0.13)'
        }}
      >
        <Text style={{ color: tokens.color.ink, fontSize: 11, fontWeight: '700', letterSpacing: 1 }}>CAMPUS DEMO</Text>
        <View style={{ flexDirection: 'row', gap: 3, padding: 3, backgroundColor: '#F2E2E8', borderRadius: 999 }}>
          {(['patient', 'clinician', 'admin'] as Role[]).map((item) => (
            <Pressable
              key={item}
              onPress={() => go(item)}
              accessibilityRole="button"
              accessibilityLabel={`Switch to ${item}`}
              style={{
                paddingHorizontal: 8,
                paddingVertical: 4,
                borderRadius: 999,
                backgroundColor: role === item ? '#FFFFFF' : 'transparent'
              }}
            >
              <Text style={{ color: role === item ? tokens.color.ink : tokens.color.muted, fontSize: 11, fontWeight: '600' }}>{item}</Text>
            </Pressable>
          ))}
        </View>
      </View>
    </View>
  );
};

class ScreenBoundary extends React.Component<{ children: React.ReactNode }, { message: string | null }> {
  state = { message: null as string | null };
  static getDerivedStateFromError(error: unknown) {
    const message = error instanceof Error && error.message ? error.message : 'This screen hit a problem.';
    return { message };
  }
  render() {
    if (!this.state.message) return this.props.children;
    return (
      <View style={{ flex: 1, padding: 24, gap: 12, justifyContent: 'center' }}>
        <Text style={{ fontSize: 28, color: '#8A3210' }}>✕</Text>
        <Text style={{ fontSize: 16, lineHeight: 24, color: tokens.color.ink }}>
          {this.state.message} This is not a medical result. Close this and continue the visit.
        </Text>
        <Pressable onPress={() => this.setState({ message: null })} accessibilityRole="button" accessibilityLabel="Close the problem message">
          <Text style={{ color: tokens.color.accent, fontWeight: '700', fontSize: 16 }}>Close</Text>
        </Pressable>
      </View>
    );
  }
}

const useDemoFont = () => {
  useEffect(() => {
    if (Platform.OS !== 'web' || typeof document === 'undefined') return;
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap';
    document.head.appendChild(link);
    const style = document.createElement('style');
    style.textContent =
      'html, body, #root { height: 100%; margin: 0; background: #ffffff; } html, body, #root, input, textarea, button { font-family: "DM Sans", Arial, sans-serif; }';
    document.head.appendChild(style);
  }, []);
};

const Phone = ({ children }: { children: React.ReactNode }) => {
  if (Platform.OS !== 'web') return <>{children}</>;
  return (
    <View style={styles.stage}>
      <View style={styles.phone}>
        <View style={styles.island} />
        <View style={styles.screen}>{children}</View>
      </View>
    </View>
  );
};

const styles = {
  stage: {
    position: 'absolute' as const,
    top: 0,
    right: 0,
    bottom: 0,
    left: 0,
    backgroundColor: '#ffffff',
    alignItems: 'center' as const,
    justifyContent: 'center' as const
  },
  phone: {
    width: 400,
    maxWidth: '94%' as const,
    height: 844,
    maxHeight: '94%' as const,
    backgroundColor: '#1A1014',
    borderRadius: 48,
    padding: 12,
    paddingTop: 36,
    boxShadow: '0 28px 70px rgba(60, 8, 28, 0.45)'
  },
  island: {
    position: 'absolute' as const,
    top: 10,
    alignSelf: 'center' as const,
    width: 108,
    height: 22,
    borderRadius: 20,
    backgroundColor: '#1A1014',
    zIndex: 2
  },
  screen: {
    flex: 1,
    borderRadius: 36,
    overflow: 'hidden' as const,
    backgroundColor: tokens.color.bg
  }
};

export default function Layout() {
  useDemoFont();
  return (
    <DisplayProvider>
      <SessionProvider>
        <SafeAreaProvider>
          <Phone>
            <SafeAreaView style={{ flex: 1, backgroundColor: tokens.color.bg }}>
              <Switcher />
              <ServiceNotice />
              <DisplayControls />
              <ScreenBoundary>
                <Slot />
              </ScreenBoundary>
            </SafeAreaView>
          </Phone>
        </SafeAreaProvider>
      </SessionProvider>
    </DisplayProvider>
  );
}
