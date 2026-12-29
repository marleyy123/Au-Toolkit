import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  ArrowRight,
  Bell,
  Bookmark,
  Check,
  CheckCheck,
  ChevronLeft,
  Coffee,
  Heart,
  LayoutGrid,
  MessageCircle,
  Mic,
  MoreHorizontal,
  Phone,
  Play,
  Plus,
  RotateCcw,
  Send,
  Share2,
  Upload,
  User,
  Video,
  X,
} from 'lucide-react';
import { SiteContent } from '../../data/remixLandingContent';
import igFeedCafeImg from '../../assets/images/ig_feed_cafe_au_1795401808432.jpg';
import { IosEmoji, RichIosText } from './IosEmoji';
import { ScrollRevealTitle } from './ScrollRevealTitle';

interface HeroSectionProps {
  content: SiteContent['hero'];
  onStartCreating: () => void;
  onExplorePremium: () => void;
}

type PreviewFormat = 'chat' | 'social' | 'tiktok';

function AvatarImage({
  src,
  alt,
  initials,
  className = '',
  fallbackBg = '#F3E8FF',
  fallbackText = '#7015A8',
}: {
  src: string;
  alt: string;
  initials?: string;
  className?: string;
  fallbackBg?: string;
  fallbackText?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex items-center justify-center overflow-hidden font-bold ${className}`}
        style={{ backgroundColor: fallbackBg, color: fallbackText }}
      >
        {initials ? (
          <span className="text-[9px]">{initials}</span>
        ) : (
          <User className="h-[60%] w-[60%]" aria-hidden="true" />
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={`object-cover ${className}`}
    />
  );
}

interface WaTheme {
  id: string;
  label: string;
  swatch: string;
  outerBorder: string;
  headerBg: string;
  headerBorder: string;
  headerText: string;
  statusText: string;
  iconColor: string;
  avatarBg: string;
  wallpaperBg: string;
  incomingBg: string;
  incomingText: string;
  outgoingBg: string;
  outgoingText: string;
  metaText: string;
  checkColor: string;
  inputBg: string;
  inputBorder: string;
}

const WA_THEMES: WaTheme[] = [
  {
    id: 'classic',
    label: 'Classic',
    swatch: '#D9D0BE',
    outerBorder: '#E2DFDA',
    headerBg: '#F6F6F7',
    headerBorder: '#E5E5E7',
    headerText: '#111827',
    statusText: '#6B7280',
    iconColor: '#007AFF',
    avatarBg: '#C7CCD4',
    wallpaperBg: '#EAE3D5',
    incomingBg: '#FFFFFF',
    incomingText: '#111827',
    outgoingBg: '#E1FEC6',
    outgoingText: '#111827',
    metaText: '#788078',
    checkColor: '#34B7F1',
    inputBg: '#FFFFFF',
    inputBorder: '#DCDCE0',
  },
  {
    id: 'purple',
    label: 'Purple',
    swatch: '#901ED4',
    outerBorder: '#E5D5F7',
    headerBg: '#FAF5FF',
    headerBorder: '#E9D5FF',
    headerText: '#252033',
    statusText: '#7E699A',
    iconColor: '#901ED4',
    avatarBg: '#C084FC',
    wallpaperBg: '#F3E8FF',
    incomingBg: '#FFFFFF',
    incomingText: '#252033',
    outgoingBg: '#E9D5FF',
    outgoingText: '#252033',
    metaText: '#6D5A88',
    checkColor: '#901ED4',
    inputBg: '#FFFFFF',
    inputBorder: '#E9D5FF',
  },
  {
    id: 'blue',
    label: 'Blue',
    swatch: '#2563EB',
    outerBorder: '#CFE5FA',
    headerBg: '#F0F7FF',
    headerBorder: '#DBEAFE',
    headerText: '#0F172A',
    statusText: '#64748B',
    iconColor: '#2563EB',
    avatarBg: '#93C5FD',
    wallpaperBg: '#E0F2FE',
    incomingBg: '#FFFFFF',
    incomingText: '#0F172A',
    outgoingBg: '#BAE6FD',
    outgoingText: '#0F172A',
    metaText: '#475569',
    checkColor: '#0284C7',
    inputBg: '#FFFFFF',
    inputBorder: '#BFDBFE',
  },
  {
    id: 'pink',
    label: 'Pink',
    swatch: '#EC4899',
    outerBorder: '#F8D4E6',
    headerBg: '#FFF1F5',
    headerBorder: '#FCE7F3',
    headerText: '#3B1424',
    statusText: '#9D5B76',
    iconColor: '#DB2777',
    avatarBg: '#F9A8D4',
    wallpaperBg: '#FCE7F3',
    incomingBg: '#FFFFFF',
    incomingText: '#3B1424',
    outgoingBg: '#FBCFE8',
    outgoingText: '#3B1424',
    metaText: '#884764',
    checkColor: '#DB2777',
    inputBg: '#FFFFFF',
    inputBorder: '#FBCFE8',
  },
  {
    id: 'orange',
    label: 'Orange',
    swatch: '#F97316',
    outerBorder: '#FADAC0',
    headerBg: '#FFF7ED',
    headerBorder: '#FFEDD5',
    headerText: '#3B1D0A',
    statusText: '#9A6340',
    iconColor: '#EA580C',
    avatarBg: '#FDBA74',
    wallpaperBg: '#FFEDD5',
    incomingBg: '#FFFFFF',
    incomingText: '#3B1D0A',
    outgoingBg: '#FED7AA',
    outgoingText: '#3B1D0A',
    metaText: '#855333',
    checkColor: '#EA580C',
    inputBg: '#FFFFFF',
    inputBorder: '#FED7AA',
  },
  {
    id: 'dark',
    label: 'Dark',
    swatch: '#1F2C34',
    outerBorder: '#2A3942',
    headerBg: '#1F2C34',
    headerBorder: '#2A3942',
    headerText: '#F3F4F6',
    statusText: '#9CA3AF',
    iconColor: '#53BDEB',
    avatarBg: '#374151',
    wallpaperBg: '#0B141A',
    incomingBg: '#202C33',
    incomingText: '#F3F4F6',
    outgoingBg: '#005C4B',
    outgoingText: '#F3F4F6',
    metaText: '#9CA3AF',
    checkColor: '#53BDEB',
    inputBg: '#2A3942',
    inputBorder: '#374151',
  },
];

export function HeroSection({
  content,
  onStartCreating,
  onExplorePremium,
}: HeroSectionProps) {
  const prefersReducedMotion = useReducedMotion();
  const [activeFormat, setActiveFormat] = useState<PreviewFormat>('chat');
  const [visibleCount, setVisibleCount] = useState<number>(1);
  const [replaySeed, setReplaySeed] = useState<number>(0);
  const [waThemeIndex, setWaThemeIndex] = useState<number>(0);
  const [waAutoTheme, setWaAutoTheme] = useState<boolean>(true);

  // Automated Instagram Feed Post states
  const [socialReplaySeed, setSocialReplaySeed] = useState<number>(0);
  const [igLiked, setIgLiked] = useState(false);
  const [igShowBurst, setIgShowBurst] = useState(false);
  const [igSaved, setIgSaved] = useState(false);
  const [igLikesCount, setIgLikesCount] = useState<number>(1);
  const [igCommentsOpen, setIgCommentsOpen] = useState<boolean>(false);
  const [visibleCommentsCount, setVisibleCommentsCount] = useState<number>(0);
  const [igImageFailed, setIgImageFailed] = useState(false);

  // Automated TikTok Profile Upload states
  const [tiktokReplaySeed, setTiktokReplaySeed] = useState<number>(0);
  const [tiktokVisibleCount, setTiktokVisibleCount] = useState<number>(3);
  const [tiktokUploading, setTiktokUploading] = useState<boolean>(false);
  const [tiktokUploadProgress, setTiktokUploadProgress] = useState<number>(0);

  const totalMessages = content.chatSample.messages.length;
  const totalComments = content.socialSample.comments.length;
  const totalTiktokPosts = content.tiktokSample.posts.length;

  useEffect(() => {
    if (activeFormat !== 'chat') {
      return;
    }

    if (prefersReducedMotion) {
      setVisibleCount(totalMessages);
      return;
    }

    setVisibleCount(1);
    if (waAutoTheme) {
      setWaThemeIndex(replaySeed % WA_THEMES.length);
    }
    const timeouts: number[] = [];

    for (let i = 2; i <= totalMessages; i += 1) {
      const t = window.setTimeout(() => {
        setVisibleCount(i);
        if (waAutoTheme) {
          setWaThemeIndex((replaySeed + i - 1) % WA_THEMES.length);
        }
      }, (i - 1) * 820);
      timeouts.push(t);
    }

    const darkShowcaseTimer = window.setTimeout(() => {
      if (waAutoTheme) {
        setWaThemeIndex((replaySeed + totalMessages) % WA_THEMES.length);
      }
    }, totalMessages * 820 + 650);
    timeouts.push(darkShowcaseTimer);

    const loopTimer = window.setTimeout(() => {
      setReplaySeed((prev) => prev + 1);
    }, totalMessages * 820 + 2600);
    timeouts.push(loopTimer);

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [activeFormat, totalMessages, replaySeed, prefersReducedMotion, waAutoTheme]);

  useEffect(() => {
    if (activeFormat !== 'social') {
      return;
    }

    if (prefersReducedMotion) {
      setIgLiked(true);
      setIgLikesCount(100);
      setIgCommentsOpen(true);
      setVisibleCommentsCount(totalComments);
      return;
    }

    let rafId = 0;
    const timeouts: number[] = [];

    setIgLiked(false);
    setIgShowBurst(false);
    setIgLikesCount(1);
    setIgCommentsOpen(false);
    setVisibleCommentsCount(0);

    const likeTimer = window.setTimeout(() => {
      setIgLiked(true);
      setIgShowBurst(true);
      const hideBurst = window.setTimeout(() => setIgShowBurst(false), 700);
      timeouts.push(hideBurst);

      const startTime = performance.now();
      const duration = 1350;

      const stepCounter = (now: number) => {
        const progress = Math.min(1, (now - startTime) / duration);
        const eased = 1 - Math.pow(1 - progress, 2.2);
        const currentValue = Math.max(1, Math.round(1 + eased * 99));
        setIgLikesCount(currentValue);
        if (progress < 1) {
          rafId = window.requestAnimationFrame(stepCounter);
        }
      };

      rafId = window.requestAnimationFrame(stepCounter);
    }, 750);
    timeouts.push(likeTimer);

    const openCommentsTimer = window.setTimeout(() => {
      setIgCommentsOpen(true);
    }, 2550);
    timeouts.push(openCommentsTimer);

    for (let i = 1; i <= totalComments; i += 1) {
      const commentTimer = window.setTimeout(() => {
        setVisibleCommentsCount(i);
      }, 2850 + (i - 1) * 520);
      timeouts.push(commentTimer);
    }

    const closeCommentsTimer = window.setTimeout(() => {
      setIgCommentsOpen(false);
    }, 6900);
    timeouts.push(closeCommentsTimer);

    const loopTimer = window.setTimeout(() => {
      setSocialReplaySeed((prev) => prev + 1);
    }, 7550);
    timeouts.push(loopTimer);

    return () => {
      window.cancelAnimationFrame(rafId);
      timeouts.forEach((id) => window.clearTimeout(id));
    };
  }, [activeFormat, socialReplaySeed, totalComments, prefersReducedMotion]);

  useEffect(() => {
    if (activeFormat !== 'tiktok') {
      return;
    }

    if (prefersReducedMotion) {
      setTiktokVisibleCount(totalTiktokPosts);
      setTiktokUploading(false);
      setTiktokUploadProgress(100);
      return;
    }

    const timeouts: number[] = [];
    const intervals: number[] = [];

    const initialCount = 3;
    setTiktokVisibleCount(initialCount);
    setTiktokUploading(false);
    setTiktokUploadProgress(0);

    const stepsCount = totalTiktokPosts - initialCount;
    for (let step = 0; step < stepsCount; step += 1) {
      const uploadStartAt = 700 + step * 1750;
      const publishAt = uploadStartAt + 1150;

      const startTimer = window.setTimeout(() => {
        setTiktokUploading(true);
        setTiktokUploadProgress(12);
        const startedAt = performance.now();
        const progInterval = window.setInterval(() => {
          const pct = Math.min(100, Math.round(((performance.now() - startedAt) / 1050) * 100));
          setTiktokUploadProgress(pct);
          if (pct >= 100) {
            window.clearInterval(progInterval);
          }
        }, 60);
        intervals.push(progInterval);
      }, uploadStartAt);
      timeouts.push(startTimer);

      const finishTimer = window.setTimeout(() => {
        setTiktokUploading(false);
        setTiktokUploadProgress(0);
        setTiktokVisibleCount(initialCount + step + 1);
      }, publishAt);
      timeouts.push(finishTimer);
    }

    const loopTimer = window.setTimeout(() => {
      setTiktokReplaySeed((prev) => prev + 1);
    }, 700 + stepsCount * 1750 + 2000);
    timeouts.push(loopTimer);

    return () => {
      timeouts.forEach((id) => window.clearTimeout(id));
      intervals.forEach((id) => window.clearInterval(id));
    };
  }, [activeFormat, tiktokReplaySeed, totalTiktokPosts, prefersReducedMotion]);

  const handleReplay = () => {
    if (activeFormat === 'social') {
      setSocialReplaySeed((prev) => prev + 1);
      return;
    }
    if (activeFormat === 'tiktok') {
      setTiktokReplaySeed((prev) => prev + 1);
      return;
    }
    setReplaySeed((prev) => prev + 1);
  };

  const handleSelectWaTheme = (idx: number) => {
    setWaAutoTheme(false);
    setWaThemeIndex(idx);
  };

  const handleToggleAutoWaTheme = () => {
    setWaAutoTheme(true);
    setReplaySeed((prev) => prev + 1);
  };

  const currentWaTheme = WA_THEMES[waThemeIndex] ?? WA_THEMES[0];
  const formattedLikes = igLikesCount.toLocaleString('id-ID');
  const tiktokLikesDisplay = `${(
    (content.tiktokSample.baseLikes + Math.max(0, tiktokVisibleCount - 3) * 400) /
    1000
  ).toFixed(1)}K`;

  return (
    <section
      id="home"
      className="relative overflow-hidden bg-gradient-to-b from-[#FAF7FF] via-[#F7F0FF] to-white pt-14 pb-20 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-[420px] w-[420px] rounded-full bg-[#901ED4]/[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-24 h-[340px] w-[340px] rounded-full bg-[#F3E8FF] blur-3xl"
      />

      <div className="relative w-full px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <p className="text-xs font-semibold tracking-[0.14em] uppercase text-[#7015A8]">
              {content.eyebrow}
            </p>

            <ScrollRevealTitle
              as="h1"
              triggerOnMount
              text={content.headlinePrefix}
              highlightText={content.headlineHighlight}
              highlightClassName="text-[#901ED4]"
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[#252033] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08] [text-wrap:balance]"
            />

            <p className="mt-4 font-display text-xl font-medium text-[#252033]/90 sm:text-2xl [text-wrap:balance]">
              {content.supportingHeadline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-[#777184] sm:text-lg">
              {content.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={onStartCreating}
                className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#901ED4] px-6 py-3 text-sm font-semibold text-white shadow-[0_8px_22px_rgba(144,30,212,0.25)] transition-all duration-150 hover:bg-[#7015A8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{content.ctaPrimary}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={onExplorePremium}
                className="inline-flex min-h-[46px] items-center justify-center rounded-xl border border-[#DFD3F2] bg-white px-6 py-3 text-sm font-semibold text-[#252033] transition-colors duration-150 hover:border-[#901ED4]/40 hover:bg-[#FAF7FF] hover:text-[#7015A8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#901ED4] whitespace-nowrap shrink-0 cursor-pointer"
              >
                {content.ctaSecondary}
              </button>
            </div>

            <motion.div
              whileHover={{ y: -3, transition: { duration: 0.18, ease: [0.16, 1, 0.3, 1] } }}
              className="mt-7 inline-flex flex-wrap items-center gap-3.5 rounded-2xl border border-[#E5DDF2] bg-white/90 px-4 py-3 shadow-[0_6px_20px_rgba(144,30,212,0.07)] transition-shadow duration-200 hover:shadow-[0_12px_28px_rgba(144,30,212,0.12)]"
            >
              <div className="flex -space-x-2" aria-hidden="true">
                {['N', 'R', 'B', 'C'].map((initial, idx) => (
                  <span
                    key={initial}
                    className={`inline-flex h-8 w-8 items-center justify-center rounded-full border-2 border-white text-xs font-bold ${
                      idx % 2 === 0
                        ? 'bg-[#901ED4] text-white'
                        : 'bg-[#F3E8FF] text-[#7015A8]'
                    }`}
                  >
                    {initial}
                  </span>
                ))}
              </div>
              <div className="text-sm">
                <span className="font-display font-bold text-[#252033]">
                  {content.trustLabel}
                </span>{' '}
                <span className="font-semibold text-[#901ED4]">
                  {content.trustSub}
                </span>
              </div>
            </motion.div>

            <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-[#777184]">
              {content.highlights.map((item) => (
                <span key={item} className="inline-flex items-center gap-1.5">
                  <Check className="h-4 w-4 text-[#901ED4]" aria-hidden="true" />
                  {item}
                </span>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6"
          >
            <motion.div
              whileHover={{ y: -4, transition: { duration: 0.22, ease: [0.16, 1, 0.3, 1] } }}
              className="rounded-2xl border border-[#E7DCF7] bg-white p-4 sm:p-5 shadow-[0_20px_50px_rgba(37,32,51,0.08)] transition-shadow duration-200 hover:shadow-[0_26px_60px_rgba(144,30,212,0.12)]"
            >
              <div className="flex items-center justify-center border-b border-[#F1EBF9] pb-3.5">
                <div
                  className="inline-flex flex-wrap items-center justify-center gap-1 rounded-xl bg-[#FAF7FF] p-1 border border-[#EDE7F6]"
                  role="tablist"
                  aria-label="Format switcher"
                >
                  {content.previewTabs.map((tab) => {
                    const selected = activeFormat === tab.id;
                    return (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={selected}
                        onClick={() => setActiveFormat(tab.id)}
                        className={`rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] ${
                          selected
                            ? 'bg-white text-[#7015A8] shadow-sm'
                            : 'text-[#777184] hover:text-[#252033]'
                        }`}
                      >
                        {tab.label}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="mt-4">
                {activeFormat === 'chat' && (
                  <div className="space-y-2.5">
                    <div
                      className="overflow-hidden rounded-xl border shadow-[0_4px_18px_rgba(37,32,51,0.08)] transition-colors duration-500"
                      style={{
                        borderColor: currentWaTheme.outerBorder,
                        backgroundColor: currentWaTheme.wallpaperBg,
                      }}
                    >
                      {/* iOS WhatsApp Header */}
                      <div
                        className="flex items-center justify-between border-b px-3 py-2.5 transition-colors duration-500"
                        style={{
                          backgroundColor: currentWaTheme.headerBg,
                          borderColor: currentWaTheme.headerBorder,
                        }}
                      >
                        <div className="flex items-center gap-2">
                          <ChevronLeft
                            className="h-5 w-5 transition-colors duration-500"
                            style={{ color: currentWaTheme.iconColor }}
                            strokeWidth={2.2}
                            aria-hidden="true"
                          />
                          <AvatarImage
                            src={content.chatSample.avatarUrl}
                            alt={content.chatSample.contactName}
                            initials="K"
                            fallbackBg={currentWaTheme.avatarBg}
                            fallbackText="#FFFFFF"
                            className="h-8 w-8 rounded-full transition-colors duration-500"
                          />
                          <div className="leading-tight">
                            <p
                              className="text-sm font-semibold transition-colors duration-500"
                              style={{ color: currentWaTheme.headerText }}
                            >
                              {content.chatSample.contactName}
                            </p>
                            <p
                              className="text-[11px] transition-colors duration-500"
                              style={{ color: currentWaTheme.statusText }}
                            >
                              {content.chatSample.status}
                            </p>
                          </div>
                        </div>

                        <div
                          className="flex items-center gap-3.5 pr-1 transition-colors duration-500"
                          style={{ color: currentWaTheme.iconColor }}
                        >
                          <Video className="h-5 w-5" strokeWidth={1.8} aria-hidden="true" />
                          <Phone className="h-[18px] w-[18px]" strokeWidth={1.8} aria-hidden="true" />
                        </div>
                      </div>

                      {/* WhatsApp Chat Wallpaper & Sequential Bubbles */}
                      <div
                        className="h-[275px] overflow-hidden px-4 py-4 flex flex-col gap-2 transition-colors duration-500"
                        style={{ backgroundColor: currentWaTheme.wallpaperBg }}
                      >
                        {content.chatSample.messages.slice(0, visibleCount).map((msg) => {
                          const isRight = msg.side === 'right';
                          const bubbleBg = isRight
                            ? currentWaTheme.outgoingBg
                            : currentWaTheme.incomingBg;
                          const bubbleText = isRight
                            ? currentWaTheme.outgoingText
                            : currentWaTheme.incomingText;
                          return (
                            <motion.div
                              key={`${replaySeed}-${msg.id}`}
                              initial={prefersReducedMotion ? false : { opacity: 0, y: 8, scale: 0.97 }}
                              animate={{ opacity: 1, y: 0, scale: 1 }}
                              transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
                              style={{
                                backgroundColor: bubbleBg,
                                color: bubbleText,
                              }}
                              className={`relative max-w-[82%] rounded-[18px] px-3.5 py-2 text-[13px] leading-snug shadow-[0_1px_1.5px_rgba(0,0,0,0.08)] transition-colors duration-500 ${
                                isRight ? 'ml-auto' : 'mr-auto'
                              } ${
                                msg.hasTail && !isRight ? 'rounded-bl-[4px]' : ''
                              } ${
                                msg.hasTail && isRight ? 'rounded-br-[4px]' : ''
                              }`}
                            >
                              {msg.hasTail && !isRight && (
                                <svg
                                  aria-hidden="true"
                                  viewBox="0 0 12 16"
                                  style={{ fill: bubbleBg }}
                                  className="pointer-events-none absolute -left-[7px] -bottom-[1.5px] h-[16px] w-[12px] transition-[fill] duration-500"
                                >
                                  <path d="M7 1 C7 7.5 4.2 12.2 0.8 14.5 C0.2 14.9 0.6 15.8 1.5 15.6 C4.8 15 7.6 13.8 11 13.8 L11 1 Z" />
                                </svg>
                              )}
                              {msg.hasTail && isRight && (
                                <svg
                                  aria-hidden="true"
                                  viewBox="0 0 12 16"
                                  style={{ fill: bubbleBg }}
                                  className="pointer-events-none absolute -right-[7px] -bottom-[1.5px] h-[16px] w-[12px] transition-[fill] duration-500"
                                >
                                  <path d="M5 1 C5 7.5 7.8 12.2 11.2 14.5 C11.8 14.9 11.4 15.8 10.5 15.6 C7.2 15 4.4 13.8 1 13.8 L1 1 Z" />
                                </svg>
                              )}

                              <div className="flex flex-wrap items-end gap-x-2">
                                <span>
                                  <RichIosText text={msg.text} emojiSize={15} />
                                </span>
                                <span
                                  className="ml-auto inline-flex items-center gap-0.5 text-[10px] leading-none tabular-nums transition-colors duration-500"
                                  style={{ color: currentWaTheme.metaText }}
                                >
                                  <span>{msg.time}</span>
                                  {isRight && (
                                    <CheckCheck
                                      className="h-3.5 w-3.5 transition-colors duration-500"
                                      style={{ color: currentWaTheme.checkColor }}
                                      strokeWidth={2.2}
                                      aria-hidden="true"
                                    />
                                  )}
                                </span>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      {/* iOS WhatsApp Bottom Input Bar */}
                      <div
                        className="flex items-center gap-2.5 border-t px-3 py-2 transition-colors duration-500"
                        style={{
                          backgroundColor: currentWaTheme.headerBg,
                          borderColor: currentWaTheme.headerBorder,
                        }}
                      >
                        <Plus
                          className="h-5 w-5 shrink-0 transition-colors duration-500"
                          style={{ color: currentWaTheme.iconColor }}
                          strokeWidth={2}
                          aria-hidden="true"
                        />
                        <div
                          className="flex h-8 flex-1 items-center justify-end rounded-full border px-2.5 transition-colors duration-500"
                          style={{
                            backgroundColor: currentWaTheme.inputBg,
                            borderColor: currentWaTheme.inputBorder,
                          }}
                        >
                          <svg
                            aria-hidden="true"
                            viewBox="0 0 24 24"
                            fill="none"
                            style={{ color: currentWaTheme.iconColor }}
                            className="h-[17px] w-[17px] transition-colors duration-500"
                          >
                            <path
                              d="M14.5 20H7.5C5.29086 20 3.5 18.2091 3.5 16V8C3.5 5.79086 5.29086 4 7.5 4H16.5C18.7091 4 20.5 5.79086 20.5 8V14M14.5 20L20.5 14M14.5 20V16.5C14.5 15.1193 15.6193 14 17 14H20.5"
                              stroke="currentColor"
                              strokeWidth="1.9"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </div>
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="none"
                          style={{ color: currentWaTheme.iconColor }}
                          className="h-5 w-5 shrink-0 transition-colors duration-500"
                        >
                          <path
                            d="M4 8.5C4 7.39543 4.89543 6.5 6 6.5H8.17157C8.70201 6.5 9.21071 6.28929 9.58579 5.91421L10.4142 5.08579C10.7893 4.71071 11.298 4.5 11.8284 4.5H12.1716C12.702 4.5 13.2107 4.71071 13.5858 5.08579L14.4142 5.91421C14.7893 6.28929 15.298 6.5 15.8284 6.5H18C19.1046 6.5 20 7.39543 20 8.5V17.5C20 18.6046 19.1046 19.5 18 19.5H6C4.89543 19.5 4 18.6046 4 17.5V8.5Z"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            strokeLinejoin="round"
                          />
                          <circle
                            cx="12"
                            cy="13"
                            r="3.2"
                            stroke="currentColor"
                            strokeWidth="1.8"
                          />
                          <circle cx="17.2" cy="9.4" r="1" fill="currentColor" />
                        </svg>
                        <Mic
                          className="h-5 w-5 shrink-0 transition-colors duration-500"
                          style={{ color: currentWaTheme.iconColor }}
                          strokeWidth={1.8}
                          aria-hidden="true"
                        />
                      </div>
                    </div>

                    {/* Theme Swatch Bar */}
                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#EDE7F6] bg-[#FAF7FF] px-3 py-2">
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={handleToggleAutoWaTheme}
                          className={`rounded-md px-2 py-1 text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                            waAutoTheme
                              ? 'bg-[#901ED4] text-white'
                              : 'bg-white text-[#777184] border border-[#DFD3F2] hover:text-[#252033]'
                          }`}
                        >
                          Auto
                        </button>
                        <span className="text-xs font-medium text-[#252033]">
                          {currentWaTheme.label}
                        </span>
                      </div>

                      <div className="flex items-center gap-1.5" role="group" aria-label="WhatsApp theme colors">
                        {WA_THEMES.map((theme, idx) => {
                          const isSelected = waThemeIndex === idx;
                          return (
                            <button
                              key={theme.id}
                              type="button"
                              onClick={() => handleSelectWaTheme(idx)}
                              title={theme.label}
                              aria-label={theme.label}
                              aria-pressed={isSelected}
                              style={{ backgroundColor: theme.swatch }}
                              className={`h-5 w-5 rounded-full border transition-transform cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] ${
                                isSelected
                                  ? 'scale-110 border-[#252033] ring-2 ring-[#901ED4]/40'
                                  : 'border-black/15 hover:scale-105'
                              }`}
                            />
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}

                {activeFormat === 'social' && (
                  <div className="relative overflow-hidden rounded-xl border border-[#EAE4F2] bg-white shadow-[0_4px_16px_rgba(37,32,51,0.05)]">
                    {/* Instagram Feed Post Header */}
                    <div className="flex items-center justify-between px-3.5 py-2.5">
                      <div className="flex items-center gap-2.5">
                        <div className="rounded-full bg-gradient-to-tr from-[#F59E0B] via-[#EC4899] to-[#901ED4] p-[2px]">
                          <AvatarImage
                            src={content.socialSample.avatarUrl}
                            alt={content.socialSample.username}
                            initials="NA"
                            className="h-7 w-7 rounded-full border-2 border-white"
                          />
                        </div>
                        <div className="leading-tight">
                          <p className="text-xs font-semibold text-[#111827]">
                            {content.socialSample.username}
                          </p>
                          <p className="text-[11px] text-[#6B7280]">
                            {content.socialSample.location}
                          </p>
                        </div>
                      </div>
                      <MoreHorizontal className="h-4 w-4 text-[#252033]" aria-hidden="true" />
                    </div>

                    {/* Instagram Feed Photo Frame */}
                    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#F3E8FF]">
                      {!igImageFailed ? (
                        <img
                          src={igFeedCafeImg}
                          alt={content.socialSample.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() => setIgImageFailed(true)}
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-[#F3E8FF] to-[#E5D4FA] text-[#7015A8]">
                          <Coffee className="h-8 w-8" aria-hidden="true" />
                          <p className="mt-2 text-xs font-medium">{content.socialSample.location}</p>
                        </div>
                      )}

                      <AnimatePresence>
                        {igShowBurst && (
                          <motion.div
                            initial={{ opacity: 0, scale: 0.4 }}
                            animate={{ opacity: 1, scale: 1.15 }}
                            exit={{ opacity: 0, scale: 1.35 }}
                            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                            className="pointer-events-none absolute inset-0 flex items-center justify-center drop-shadow-[0_6px_18px_rgba(0,0,0,0.35)]"
                          >
                            <IosEmoji name="red_heart" size={50} />
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>

                    {/* Instagram Action Icons + Animated Likes + Caption */}
                    <div className="px-3.5 py-2.5">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3.5">
                          <motion.button
                            type="button"
                            onClick={() => {
                              setIgLiked((prev) => {
                                const next = !prev;
                                setIgLikesCount((c) =>
                                  next ? Math.max(2, c + 1) : Math.max(0, c - 1)
                                );
                                return next;
                              });
                            }}
                            animate={igLiked ? { scale: [1, 1.28, 1] } : { scale: 1 }}
                            transition={{ duration: 0.3 }}
                            aria-label="Toggle like"
                            aria-pressed={igLiked}
                            className="cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] rounded"
                          >
                            <Heart
                              className={`h-5 w-5 transition-colors ${
                                igLiked
                                  ? 'fill-[#EF4444] text-[#EF4444]'
                                  : 'text-[#111827] hover:text-[#6B7280]'
                              }`}
                              strokeWidth={1.9}
                            />
                          </motion.button>
                          <button
                            type="button"
                            onClick={() => {
                              setIgCommentsOpen((prev) => !prev);
                              setVisibleCommentsCount(totalComments);
                            }}
                            aria-label={content.socialSample.commentsTitle}
                            aria-expanded={igCommentsOpen}
                            className="cursor-pointer transition-transform active:scale-90 focus-visible:outline-2 focus-visible:outline-[#901ED4] rounded"
                          >
                            <MessageCircle
                              className="h-5 w-5 text-[#111827]"
                              strokeWidth={1.9}
                              aria-hidden="true"
                            />
                          </button>
                          <Send
                            className="h-[19px] w-[19px] text-[#111827]"
                            strokeWidth={1.9}
                            aria-hidden="true"
                          />
                        </div>
                        <button
                          type="button"
                          onClick={() => setIgSaved((prev) => !prev)}
                          aria-label="Toggle save"
                          aria-pressed={igSaved}
                          className="transition-transform active:scale-90 cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] rounded"
                        >
                          <Bookmark
                            className={`h-5 w-5 transition-colors ${
                              igSaved
                                ? 'fill-[#111827] text-[#111827]'
                                : 'text-[#111827] hover:text-[#6B7280]'
                            }`}
                            strokeWidth={1.9}
                          />
                        </button>
                      </div>

                      <div className="mt-2 flex items-center gap-2 text-xs text-[#111827]">
                        <div className="flex -space-x-1.5" aria-hidden="true">
                          <AvatarImage
                            src={content.socialSample.likedByAvatar1}
                            alt="Kai"
                            initials="K"
                            className="h-4 w-4 rounded-full border border-white"
                          />
                          <AvatarImage
                            src={content.socialSample.likedByAvatar2}
                            alt="Rara"
                            initials="R"
                            className="h-4 w-4 rounded-full border border-white"
                          />
                        </div>
                        <p className="leading-snug">
                          {content.socialSample.likedByPrefix}{' '}
                          <span className="font-semibold">
                            {content.socialSample.likedByName}
                          </span>{' '}
                          {content.socialSample.likedByAnd}{' '}
                          <span className="font-semibold tabular-nums">
                            {formattedLikes}
                          </span>{' '}
                          {content.socialSample.likedBySuffix}
                        </p>
                      </div>

                      <p className="mt-1.5 text-xs leading-relaxed text-[#111827]">
                        <span className="font-semibold mr-1.5">
                          {content.socialSample.username}
                        </span>
                        <span>
                          <RichIosText text={content.socialSample.caption} emojiSize={14} />
                        </span>
                      </p>

                      <button
                        type="button"
                        onClick={() => {
                          setIgCommentsOpen(true);
                          setVisibleCommentsCount(totalComments);
                        }}
                        className="mt-1 text-[11px] text-[#6B7280] hover:text-[#111827] cursor-pointer"
                      >
                        {content.socialSample.commentsText}
                      </button>
                      <p className="mt-0.5 text-[10px] uppercase tracking-wide text-[#9CA3AF]">
                        {content.socialSample.timeAgo}
                      </p>
                    </div>

                    {/* Auto-Opening Instagram Comments Drawer */}
                    <AnimatePresence>
                      {igCommentsOpen && (
                        <motion.div
                          initial={prefersReducedMotion ? false : { y: '100%' }}
                          animate={{ y: 0 }}
                          exit={{ y: '100%' }}
                          transition={{ duration: 0.34, ease: [0.16, 1, 0.3, 1] }}
                          className="absolute inset-x-0 bottom-0 z-10 flex h-[68%] flex-col rounded-t-2xl border-t border-[#E5E7EB] bg-white shadow-[0_-10px_28px_rgba(17,24,39,0.12)]"
                        >
                          <div className="flex flex-col items-center border-b border-[#F3F4F6] px-3.5 pt-2 pb-2">
                            <span
                              aria-hidden="true"
                              className="mb-1.5 h-1 w-9 rounded-full bg-[#D1D5DB]"
                            />
                            <div className="flex w-full items-center justify-between">
                              <span className="w-5" aria-hidden="true" />
                              <p className="text-xs font-semibold text-[#111827]">
                                {content.socialSample.commentsTitle}
                              </p>
                              <button
                                type="button"
                                onClick={() => setIgCommentsOpen(false)}
                                aria-label={content.socialSample.closeCommentsLabel}
                                className="inline-flex h-5 w-5 items-center justify-center rounded-full text-[#6B7280] hover:bg-[#F3F4F6] hover:text-[#111827] cursor-pointer"
                              >
                                <X className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="flex-1 overflow-y-auto px-3.5 py-2.5 space-y-2.5">
                            {content.socialSample.comments
                              .slice(0, visibleCommentsCount)
                              .map((comment) => (
                                <motion.div
                                  key={`${socialReplaySeed}-${comment.id}`}
                                  initial={
                                    prefersReducedMotion
                                      ? false
                                      : { opacity: 0, y: 8 }
                                  }
                                  animate={{ opacity: 1, y: 0 }}
                                  transition={{
                                    duration: 0.24,
                                    ease: [0.16, 1, 0.3, 1],
                                  }}
                                  className="flex items-start justify-between gap-2.5"
                                >
                                  <div className="flex items-start gap-2.5">
                                    <AvatarImage
                                      src={comment.avatarUrl}
                                      alt={comment.user}
                                      initials={comment.initials}
                                      className="h-6 w-6 shrink-0 rounded-full"
                                    />
                                    <div className="text-xs leading-snug">
                                      <div className="flex items-center gap-1.5">
                                        <span className="font-semibold text-[#111827]">
                                          {comment.user}
                                        </span>
                                        <span className="text-[10px] text-[#9CA3AF]">
                                          {comment.time}
                                        </span>
                                      </div>
                                      <p className="mt-0.5 text-[#374151]">
                                        <RichIosText text={comment.text} emojiSize={14} />
                                      </p>
                                    </div>
                                  </div>
                                  <div className="flex flex-col items-center pt-0.5 text-[#9CA3AF]">
                                    <Heart
                                      className="h-3 w-3"
                                      strokeWidth={1.8}
                                      aria-hidden="true"
                                    />
                                    <span className="mt-0.5 text-[9px] tabular-nums">
                                      {comment.likes}
                                    </span>
                                  </div>
                                </motion.div>
                              ))}
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                )}

                {activeFormat === 'tiktok' && (
                  <div className="overflow-hidden rounded-xl border border-[#EAE4F2] bg-white shadow-[0_4px_16px_rgba(37,32,51,0.05)]">
                    {/* TikTok Top Profile Bar */}
                    <div className="flex items-center justify-between border-b border-[#F3F4F6] px-3.5 py-2.5">
                      <ChevronLeft className="h-4 w-4 text-[#111827]" aria-hidden="true" />
                      <p className="text-xs font-semibold text-[#111827]">
                        <RichIosText text={content.tiktokSample.displayName} emojiSize={13} />
                      </p>
                      <div className="flex items-center gap-2.5 text-[#111827]">
                        <Bell className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                        <Share2 className="h-4 w-4" strokeWidth={1.9} aria-hidden="true" />
                      </div>
                    </div>

                    {/* Profile Avatar, Stats & Bio */}
                    <div className="px-4 pt-3 pb-2.5 text-center">
                      <AvatarImage
                        src={content.tiktokSample.avatarUrl}
                        alt={content.tiktokSample.handle}
                        initials="NA"
                        className="mx-auto h-14 w-14 rounded-full border border-[#E5E7EB]"
                      />
                      <p className="mt-1.5 text-xs font-semibold text-[#111827]">
                        {content.tiktokSample.handle}
                      </p>

                      <div className="mt-2.5 grid grid-cols-3 divide-x divide-[#F3F4F6] text-center">
                        <div>
                          <p className="text-xs font-bold text-[#111827] tabular-nums">
                            {content.tiktokSample.followingCount}
                          </p>
                          <p className="text-[10px] text-[#6B7280]">
                            {content.tiktokSample.followingLabel}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#111827] tabular-nums">
                            {content.tiktokSample.followersCount}
                          </p>
                          <p className="text-[10px] text-[#6B7280]">
                            {content.tiktokSample.followersLabel}
                          </p>
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#111827] tabular-nums">
                            {tiktokLikesDisplay}
                          </p>
                          <p className="text-[10px] text-[#6B7280]">
                            {content.tiktokSample.likesLabel}
                          </p>
                        </div>
                      </div>

                      <div className="mt-2.5 flex items-center justify-center gap-1.5">
                        <span className="rounded-md bg-[#F1F1F2] px-3 py-1.5 text-[11px] font-semibold text-[#111827]">
                          {content.tiktokSample.editProfileLabel}
                        </span>
                        <span className="rounded-md bg-[#F1F1F2] px-3 py-1.5 text-[11px] font-semibold text-[#111827]">
                          {content.tiktokSample.shareLabel}
                        </span>
                      </div>

                      <p className="mt-2 text-[11px] leading-snug text-[#4B5563]">
                        <RichIosText text={content.tiktokSample.bio} emojiSize={13} />
                      </p>
                    </div>

                    {/* Profile Video Tab Underline */}
                    <div className="grid grid-cols-3 border-t border-b border-[#F3F4F6] text-[#9CA3AF]">
                      <div className="flex justify-center border-b-2 border-[#111827] py-1.5 text-[#111827]">
                        <LayoutGrid className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="flex justify-center py-1.5">
                        <Bookmark className="h-4 w-4" aria-hidden="true" />
                      </div>
                      <div className="flex justify-center py-1.5">
                        <Heart className="h-4 w-4" aria-hidden="true" />
                      </div>
                    </div>

                    {/* Self-Animating Video Post Upload Grid */}
                    <div className="grid grid-cols-3 gap-0.5 bg-white p-0.5 min-h-[210px]">
                      {content.tiktokSample.posts
                        .slice(0, tiktokVisibleCount)
                        .map((post) => (
                          <motion.div
                            key={`${tiktokReplaySeed}-${post.id}`}
                            initial={
                              prefersReducedMotion
                                ? false
                                : { opacity: 0, scale: 0.92 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            transition={{
                              duration: 0.28,
                              ease: [0.16, 1, 0.3, 1],
                            }}
                            className="relative aspect-[3/4] overflow-hidden bg-[#F3E8FF]"
                          >
                            <img
                              src={post.imageUrl}
                              alt={post.alt}
                              referrerPolicy="no-referrer"
                              className="h-full w-full object-cover"
                            />
                            <div
                              aria-hidden="true"
                              className="pointer-events-none absolute inset-x-0 bottom-0 h-10 bg-gradient-to-t from-black/70 to-transparent"
                            />
                            {post.pinned && (
                              <span className="absolute top-1.5 left-1.5 rounded bg-[#FE2C55] px-1.5 py-0.5 text-[9px] font-semibold text-white">
                                {content.tiktokSample.pinnedLabel}
                              </span>
                            )}
                            <span className="absolute bottom-1.5 left-1.5 inline-flex items-center gap-0.5 text-[10px] font-semibold text-white tabular-nums">
                              <Play className="h-2.5 w-2.5 fill-white" aria-hidden="true" />
                              {post.views}
                            </span>
                          </motion.div>
                        ))}

                      {tiktokUploading && (
                        <motion.div
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="relative flex aspect-[3/4] flex-col items-center justify-center border border-dashed border-[#901ED4]/45 bg-[#FAF7FF] px-2 text-center"
                        >
                          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#F3E8FF] text-[#7015A8]">
                            <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                          </div>
                          <p className="mt-1.5 text-[10px] font-semibold text-[#7015A8]">
                            {content.tiktokSample.uploadingLabel}
                          </p>
                          <div className="mt-1.5 h-1.5 w-4/5 overflow-hidden rounded-full bg-[#E5D5F7]">
                            <div
                              className="h-full rounded-full bg-[#901ED4] transition-all duration-75"
                              style={{ width: `${tiktokUploadProgress}%` }}
                            />
                          </div>
                          <span className="mt-1 text-[9px] font-medium text-[#777184] tabular-nums">
                            {tiktokUploadProgress}%
                          </span>
                        </motion.div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="mt-3.5 flex items-center justify-end px-1 text-xs text-[#777184]">
                <button
                  type="button"
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#7015A8] hover:text-[#901ED4] transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-[#901ED4] rounded"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{content.replayLabel}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
