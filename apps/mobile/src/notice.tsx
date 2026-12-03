import { tokens } from '@downunder/ui';
import React, { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { Pressable, Text, View } from 'react-native';

type Notice = { ok: boolean; message: string } | null;

const NoticeContext = createContext<(ok: boolean, message: string) => void>(() => undefined);

export const useNotice = () => useContext(NoticeContext);

export const NoticeProvider = ({ children }: { children: React.ReactNode }) => {
  const [notice, setNotice] = useState<Notice>(null);

  const show = useCallback((ok: boolean, message: string) => {
    setNotice({ ok, message: message || (ok ? 'Done.' : 'That did not complete.') });
  }, []);

  useEffect(() => {
    if (!notice?.ok) return;
    const timer = setTimeout(() => setNotice(null), 1200);
    return () => clearTimeout(timer);
  }, [notice]);

  return (
    <NoticeContext.Provider value={show}>
      {children}
      {notice ? (
        <View
          accessibilityLiveRegion="polite"
          style={{
            position: 'absolute',
            left: 16,
            right: 16,
            bottom: 88,
            backgroundColor: tokens.color.surface,
            borderRadius: 18,
            borderWidth: 1,
            borderColor: tokens.color.line,
            padding: 16,
            gap: 8,
            flexDirection: 'row',
            alignItems: 'center'
          }}
        >
          <Text style={{ fontSize: 28, fontWeight: '800', color: notice.ok ? '#2F6B4F' : '#8A3210' }}>{notice.ok ? '✓' : '✕'}</Text>
          <Text style={{ flex: 1, color: tokens.color.ink, fontSize: 16, lineHeight: 22 }}>{notice.message}</Text>
          <Pressable onPress={() => setNotice(null)} accessibilityRole="button" accessibilityLabel="Close confirmation">
            <Text style={{ color: tokens.color.accent, fontWeight: '700' }}>Close</Text>
          </Pressable>
        </View>
      ) : null}
    </NoticeContext.Provider>
  );
};
