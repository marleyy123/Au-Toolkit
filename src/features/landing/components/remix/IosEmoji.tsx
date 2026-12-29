import React, { useState } from 'react';
import cryingPng from 'emoji-datasource-apple/img/apple/64/1f62d.png';
import pleadingPng from 'emoji-datasource-apple/img/apple/64/1f97a.png';
import purpleHeartPng from 'emoji-datasource-apple/img/apple/64/1f49c.png';
import whiteHeartPng from 'emoji-datasource-apple/img/apple/64/1f90d.png';
import redHeartPng from 'emoji-datasource-apple/img/apple/64/2764-fe0f.png';
import sparklesPng from 'emoji-datasource-apple/img/apple/64/2728.png';

export type IosEmojiName =
  | 'crying'
  | 'pleading'
  | 'purple_heart'
  | 'white_heart'
  | 'red_heart'
  | 'sparkles';

const EMOJI_ASSETS: Record<IosEmojiName, { src: string; char: string }> = {
  crying: { src: cryingPng, char: '😭' },
  pleading: { src: pleadingPng, char: '🥺' },
  purple_heart: { src: purpleHeartPng, char: '💜' },
  white_heart: { src: whiteHeartPng, char: '🤍' },
  red_heart: { src: redHeartPng, char: '❤️' },
  sparkles: { src: sparklesPng, char: '✨' },
};

interface IosEmojiProps {
  name: IosEmojiName;
  size?: number;
  className?: string;
}

export function IosEmoji({ name, size = 16, className = '' }: IosEmojiProps) {
  const [failed, setFailed] = useState(false);
  const asset = EMOJI_ASSETS[name];

  if (failed) {
    return (
      <span
        aria-hidden="true"
        style={{ fontSize: `${size}px`, lineHeight: 1 }}
        className={`inline-block align-[-0.1em] select-none ${className}`}
      >
        {asset.char}
      </span>
    );
  }

  return (
    <img
      src={asset.src}
      alt={asset.char}
      width={size}
      height={size}
      draggable={false}
      onError={() => setFailed(true)}
      style={{ width: `${size}px`, height: `${size}px` }}
      className={`inline-block shrink-0 align-[-0.2em] select-none object-contain ${className}`}
    />
  );
}

const TOKEN_REGEX =
  /(:ios_crying:|:ios_pleading:|:ios_purple_heart:|:ios_white_heart:|:ios_red_heart:|:ios_sparkles:)/g;

const TOKEN_MAP: Record<string, IosEmojiName> = {
  ':ios_crying:': 'crying',
  ':ios_pleading:': 'pleading',
  ':ios_purple_heart:': 'purple_heart',
  ':ios_white_heart:': 'white_heart',
  ':ios_red_heart:': 'red_heart',
  ':ios_sparkles:': 'sparkles',
};

export function RichIosText({
  text,
  emojiSize = 15,
}: {
  text: string;
  emojiSize?: number;
}) {
  const parts = text.split(TOKEN_REGEX);

  return (
    <>
      {parts.map((part, idx) => {
        const emojiName = TOKEN_MAP[part];
        if (emojiName) {
          return <IosEmoji key={`${part}-${idx}`} name={emojiName} size={emojiSize} />;
        }
        return <React.Fragment key={idx}>{part}</React.Fragment>;
      })}
    </>
  );
}
