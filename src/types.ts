import type { CSSProperties } from "react";

export type SprigTrackArtwork = Readonly<{
  src: string;
  alt: string;
}>;

export type SprigTrack = Readonly<{
  id: string;
  title: string;
  artist: string;
  audioSrc: string;
  duration?: number;
  artwork?: SprigTrackArtwork;
}>;

export type SprigPlayerStorage =
  | Readonly<{ mode: "none" }>
  | Readonly<{ mode: "local" | "session"; key: string }>;

export type SprigCompanionDialogue = Readonly<{
  paused?: string;
  playing?: string;
  unavailable?: string;
}>;

export type SprigCompanionEffects = Readonly<{
  notes?: boolean;
  trackChangeConfetti?: boolean;
}>;

export type SprigCompanionMotion = Readonly<{
  idle?: "gentle-bob" | "still";
  dance?: "sprig-bounce" | "dj-bounce";
}>;

export type SprigCompanionImageLayout = Readonly<{
  desktopSize?: string;
  desktopLeft?: string;
  desktopBottom?: string;
  mobileSize?: string;
  mobileLeft?: string;
  mobileBottom?: string;
  compactSize?: string;
  compactLeft?: string;
  compactBottom?: string;
  objectFit?: "contain" | "cover";
  transformOrigin?: string;
}>;

type SprigCompanionBase = Readonly<{
  name?: string;
  imageAlt?: string;
  dialogue?: SprigCompanionDialogue;
  effects?: SprigCompanionEffects;
  motion?: SprigCompanionMotion;
  imageLayout?: SprigCompanionImageLayout;
}>;

export type BuiltInSprigCompanion = SprigCompanionBase &
  Readonly<{
    type: "sprig";
    imageSrc?: string;
  }>;

export type CustomImageSprigCompanion = SprigCompanionBase &
  Readonly<{
    type: "custom-image";
    name: string;
    imageSrc: string;
    imageAlt: string;
  }>;

export type SprigCompanion = BuiltInSprigCompanion | CustomImageSprigCompanion;

export type SprigPlayerColors = Readonly<{
  ink?: string;
  accent?: string;
  accentStrong?: string;
  lavender?: string;
  mint?: string;
  cream?: string;
  focus?: string;
}>;

export type SprigPlayerLayout = Readonly<{
  desktopMaxWidth?: string;
  desktopBottom?: string;
  desktopClearance?: string;
  mobileBottom?: string;
  mobileClearance?: string;
  reservePageSpace?: boolean;
}>;

export type SprigPlayerAnimation = Readonly<{
  intensity?: "gentle" | "medium" | "energetic";
  restDuration?: string;
  danceDuration?: string;
  confettiDuration?: string;
}>;

export type SprigPlayerFeatures = Readonly<{
  artwork?: boolean;
  playlist?: boolean;
  volume?: boolean;
}>;

export type SprigConfettiPiece = Readonly<{
  color: string;
  x: string;
  y: string;
  delay: string;
  rotation: string;
}>;

export type SprigPlayerConfig = Readonly<{
  theme?: string;
  position?: "bottom";
  storage?: SprigPlayerStorage;
  defaultVolume?: number;
  companion?: SprigCompanion;
  colors?: SprigPlayerColors;
  layout?: SprigPlayerLayout;
  animation?: SprigPlayerAnimation;
  features?: SprigPlayerFeatures;
  musicalNotes?: readonly string[];
  confetti?: readonly SprigConfettiPiece[];
  tracks: readonly SprigTrack[];
}>;

export type ResolvedSprigCompanion = Readonly<{
  type: "sprig" | "custom-image";
  name: string;
  imageSrc: string;
  imageAlt: string;
  dialogue: Readonly<{
    paused: string;
    playing: string;
    unavailable: string;
  }>;
  effects: Readonly<{
    notes: boolean;
    trackChangeConfetti: boolean;
  }>;
  motion: Readonly<{
    idle: "gentle-bob" | "still";
    dance: "sprig-bounce" | "dj-bounce";
  }>;
  imageLayout: Required<SprigCompanionImageLayout>;
}>;

export type ResolvedSprigPlayerConfig = Readonly<{
  theme: string;
  position: "bottom";
  storage: SprigPlayerStorage;
  defaultVolume: number;
  companion: ResolvedSprigCompanion;
  colors: Required<SprigPlayerColors>;
  layout: Required<SprigPlayerLayout>;
  animation: Required<SprigPlayerAnimation>;
  features: Required<SprigPlayerFeatures>;
  musicalNotes: readonly string[];
  confetti: readonly SprigConfettiPiece[];
  tracks: readonly SprigTrack[];
}>;

export type SprigPlayerError = Readonly<{
  kind: "audio";
  message: string;
  track: SprigTrack;
}>;

export type SprigPlayerProps = Readonly<{
  config: SprigPlayerConfig;
  className?: string;
  style?: CSSProperties;
  onPlaybackChange?: (isPlaying: boolean, track: SprigTrack) => void;
  onTrackChange?: (track: SprigTrack, index: number) => void;
  onError?: (error: SprigPlayerError) => void;
}>;
