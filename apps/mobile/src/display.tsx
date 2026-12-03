import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';

export type TextSize = 'default' | 'larger' | 'largest';
export type Contrast = 'standard' | 'higher';
export type Motion = 'full' | 'reduced';

type Display = {
  text: TextSize;
  contrast: Contrast;
  motion: Motion;
  setText: (text: TextSize) => void;
  setContrast: (contrast: Contrast) => void;
  setMotion: (motion: Motion) => void;
};

const KEY = 'downunder.display';
const DisplayContext = createContext<Display | null>(null);

const read = (): Pick<Display, 'text' | 'contrast' | 'motion'> => {
  try {
    const raw = globalThis.localStorage?.getItem(KEY);
    if (!raw) return { text: 'default', contrast: 'standard', motion: 'full' };
    const parsed = JSON.parse(raw) as Partial<Display>;
    return {
      text: parsed.text === 'larger' || parsed.text === 'largest' ? parsed.text : 'default',
      contrast: parsed.contrast === 'higher' ? 'higher' : 'standard',
      motion: parsed.motion === 'reduced' ? 'reduced' : 'full'
    };
  } catch {
    return { text: 'default', contrast: 'standard', motion: 'full' };
  }
};

export const DisplayProvider = ({ children }: { children: React.ReactNode }) => {
  const initial = read();
  const [text, setText] = useState<TextSize>(initial.text);
  const [contrast, setContrast] = useState<Contrast>(initial.contrast);
  const [motion, setMotion] = useState<Motion>(initial.motion);

  useEffect(() => {
    try {
      globalThis.localStorage?.setItem(KEY, JSON.stringify({ text, contrast, motion }));
    } catch {
      // private mode: settings last for this view only
    }
  }, [text, contrast, motion]);

  const value = useMemo(
    () => ({ text, contrast, motion, setText, setContrast, setMotion }),
    [text, contrast, motion]
  );

  return <DisplayContext.Provider value={value}>{children}</DisplayContext.Provider>;
};

export const useDisplay = (): Display => {
  const value = useContext(DisplayContext);
  if (!value) {
    return {
      text: 'default',
      contrast: 'standard',
      motion: 'full',
      setText: () => undefined,
      setContrast: () => undefined,
      setMotion: () => undefined
    };
  }
  return value;
};

export const textScale = (text: TextSize): number => (text === 'largest' ? 1.3 : text === 'larger' ? 1.15 : 1);
