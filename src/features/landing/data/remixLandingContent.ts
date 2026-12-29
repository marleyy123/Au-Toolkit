import avatarBimaImg from '../assets/images/avatar_bima_1795402445711.jpg';
import avatarKaiImg from '../assets/images/avatar_kai_1795402445789.jpg';
import avatarNadiaImg from '../assets/images/avatar_nadia_1795402445514.jpg';
import avatarRaraImg from '../assets/images/avatar_rara_1795402445485.jpg';
import igFeedCafeImg from '../assets/images/ig_feed_cafe_au_1795401808432.jpg';
import tiktokThumbOneImg from '../assets/images/tiktok_thumb_one_1795402446143.jpg';
import tiktokThumbTwoImg from '../assets/images/tiktok_thumb_two_1795402445907.jpg';
import tiktokThumbThreeImg from '../assets/images/tiktok_thumb_three_1795402445048.jpg';
export type Language = 'en' | 'id';

export interface ProblemItem {
  id: string;
  title: string;
  description: string;
}

export interface SolutionStep {
  number: string;
  title: string;
  description: string;
}

export interface BenefitItem {
  id: string;
  title: string;
  description: string;
}

export interface FeatureCategory {
  id: string;
  title: string;
  summary: string;
  highlights: string[];
  previewLabel: string;
  previewTitle: string;
  previewNote: string;
}

export interface PromoCodeRule {
  discountPercent: number;
  label?: string;
}

/**
 * Daftar kode promo aktif (huruf besar semua).
 * Bebas tambah/ubah besaran diskon & kapan pun sesuai info di sosmed/Channel WA.
 * Contoh:
 * export const PROMO_CODES: Record<string, PromoCodeRule> = {
 *   NAMAKODE: { discountPercent: 15, label: 'Promo Sosmed' },
 * };
 */
export const PROMO_CODES: Record<string, PromoCodeRule> = {};

export interface PricingPlan {
  id: string;
  name: string;
  price: string;
  priceValue: number;
  months: number;
  days: number;
  originalPrice?: string;
  monthlyPrice: string;
  originalMonthlyPrice?: string;
  perDayPrice: string;
  perDayNote?: string;
  discountLabel?: string;
  savingsText?: string;
  slotsLeftLabel?: string;
  duration: string;
  isHighlighted?: boolean;
  description: string;
  benefits: string[];
}

export interface TimeSavingsContent {
  eyebrow: string;
  headline: string;
  description: string;
  periodLabel: string;
  periods: {
    id: '1m' | '6m' | '1y';
    label: string;
    weeks: number;
    planPriceValue: number;
    planPriceFormatted: string;
    planPerDayFormatted: string;
    planName: string;
  }[];
  hoursSliderLabel: string;
  hoursSliderHint: string;
  hoursUnit: string;
  sessionsSliderLabel: string;
  sessionsSliderHint: string;
  sessionsUnit: string;
  manualLabel: string;
  manualSubPrefix: string;
  toolkitLabel: string;
  toolkitSubPrefix: string;
  toolkitMinutesSuffix: string;
  savedLabel: string;
  savedEquivalentPrefix: string;
  savedDaysUnit: string;
  fasterBadgeSuffix: string;
  valueBridgePrefix: string;
  valueBridgeMiddle: string;
  valueBridgeSuffix: string;
  assumptionNote: string;
  ctaLabel: string;
  hoursShortUnit: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface TestimonialItem {
  id: string;
  name: string;
  quote: string;
}

export interface SiteContent {
  nav: {
    links: { label: string; href: string }[];
    signIn: string;
    getPremium: string;
    languageLabel: string;
    openMenu: string;
    closeMenu: string;
  };
  hero: {
    eyebrow: string;
    headlinePrefix: string;
    headlineHighlight: string;
    supportingHeadline: string;
    description: string;
    ctaPrimary: string;
    ctaSecondary: string;
    trustNumber: string;
    trustLabel: string;
    trustSub: string;
    highlights: string[];
    previewTabs: { id: 'chat' | 'social' | 'tiktok'; label: string }[];
    replayLabel: string;
    chatSample: {
      contactName: string;
      status: string;
      avatarUrl: string;
      messages: {
        id: string;
        side: 'left' | 'right';
        text: string;
        time: string;
        hasTail?: boolean;
      }[];
    };
    socialSample: {
      username: string;
      location: string;
      avatarUrl: string;
      likedByName: string;
      likedByAvatar1: string;
      likedByAvatar2: string;
      likedByPrefix: string;
      likedByAnd: string;
      likedBySuffix: string;
      caption: string;
      commentsText: string;
      commentsTitle: string;
      closeCommentsLabel: string;
      timeAgo: string;
      imageAlt: string;
      comments: {
        id: string;
        user: string;
        initials: string;
        avatarUrl: string;
        text: string;
        time: string;
        likes: number;
      }[];
    };
    tiktokSample: {
      displayName: string;
      handle: string;
      avatarUrl: string;
      bio: string;
      followingLabel: string;
      followersLabel: string;
      likesLabel: string;
      followingCount: string;
      followersCount: string;
      baseLikes: number;
      editProfileLabel: string;
      shareLabel: string;
      uploadingLabel: string;
      pinnedLabel: string;
      posts: {
        id: string;
        imageUrl: string;
        views: string;
        alt: string;
        pinned?: boolean;
      }[];
    };
  };
  problem: {
    headline: string;
    description: string;
    items: ProblemItem[];
    closing: string;
  };
  solution: {
    headline: string;
    description: string;
    steps: SolutionStep[];
  };
  beforeAfter: {
    headline: string;
    beforeEyebrow: string;
    beforeTitle: string;
    beforeItems: string[];
    afterEyebrow: string;
    afterTitle: string;
    afterItems: string[];
  };
  timeSavings: TimeSavingsContent;
  benefits: {
    headline: string;
    description: string;
    items: BenefitItem[];
  };
  features: {
    headline: string;
    description: string;
    workspaceLabel: string;
    platformsTitle: string;
    platforms: { id: string; name: string }[];
    categories: FeatureCategory[];
  };
  continuousDev: {
    headline: string;
    description: string;
    point1: string;
    point2: string;
  };
  testimonials: {
    trustStat: string;
    trustTitle: string;
    trustCta: string;
    headline: string;
    description: string;
    pauseLabel: string;
    resumeLabel: string;
    items: TestimonialItem[];
  };
  pricing: {
    headline: string;
    description: string;
    highlightedLabel: string;
    subscribeButton: string;
    perMonthSuffix: string;
    perDaySuffix: string;
    totalBilledPrefix: string;
    basePriceNote: string;
    promoQuota: {
      label: string;
      remainingLabel: string;
      filledPercent: number;
      note: string;
    };
    promoCodeInfo: {
      title: string;
      description: string;
      inputPlaceholder: string;
      applyLabel: string;
      clearLabel: string;
      emptyError: string;
      invalidPrefix: string;
      invalidSuffix: string;
      appliedPrefix: string;
      appliedSuffix: string;
      afterPromoLabel: string;
      ctaLabel: string;
    };
    plans: PricingPlan[];
  };
  faq: {
    headline: string;
    description: string;
    items: FaqItem[];
    stillQuestions: {
      title: string;
      description: string;
      whatsappLabel: string;
      whatsappDisplay: string;
      whatsappHref: string;
    };
  };
  socialCommunity: {
    eyebrow: string;
    headline: string;
    description: string;
    channels: {
      id: 'tiktok' | 'instagram' | 'youtube';
      name: string;
      handle: string;
      title: string;
      description: string;
      perks: string[];
      ctaLabel: string;
      href: string;
    }[];
    whatsappChannel: {
      eyebrow: string;
      name: string;
      title: string;
      description: string;
      ctaLabel: string;
      href: string;
    };
  };
  finalCta: {
    kicker: string;
    headline: string;
    description: string;
    button: string;
  };
  footer: {
    description: string;
    navTitle: string;
    legalTitle: string;
    socialTitle: string;
    privacy: string;
    terms: string;
    support: string;
  };
  modal: {
    closeAria: string;
    signIn: {
      eyebrow: string;
      title: string;
      body: string;
      secondaryBtn: string;
      primaryBtn: string;
    };
    startCreating: {
      eyebrow: string;
      title: string;
      body: string;
      secondaryBtn: string;
      primaryBtn: string;
    };
    subscribe: {
      eyebrow: string;
      titlePrefix: string;
      promoLabel: string;
      promoPlaceholder: string;
      promoApplyBtn: string;
      promoClearBtn: string;
      promoEmptyError: string;
      promoInvalidPrefix: string;
      promoInvalidSuffix: string;
      promoAppliedPrefix: string;
      promoAppliedSuffix: string;
      promoSocialLink: string;
      body: string;
      primaryBtn: string;
    };
    privacy: {
      title: string;
      p1: string;
      p2: string;
      primaryBtn: string;
    };
    terms: {
      title: string;
      p1: string;
      p2: string;
      primaryBtn: string;
    };
    contact: {
      title: string;
      intro: string;
      whatsappLabel: string;
      whatsappDisplay: string;
      whatsappHref: string;
      emailLabel: string;
      emailPlaceholder: string;
      messageLabel: string;
      messagePlaceholder: string;
      emailError: string;
      messageError: string;
      cancelBtn: string;
      submitBtn: string;
      successTitle: string;
      successBodyPrefix: string;
      successBodySuffix: string;
      doneBtn: string;
    };
  };
}

export const SITE_CONTENT: Record<Language, SiteContent> = {
  en: {
    nav: {
      links: [
        { label: 'Home', href: '#home' },
        { label: 'Benefits', href: '#benefits' },
        { label: 'Features', href: '#features' },
        { label: 'Pricing', href: '#pricing' },
        { label: 'FAQ', href: '#faq' },
      ],
      signIn: 'Sign In',
      getPremium: 'Get Premium',
      languageLabel: 'Language',
      openMenu: 'Open navigation menu',
      closeMenu: 'Close navigation menu',
    },
    hero: {
      eyebrow: 'MADE FOR AU AUTHORS, CHATFIC CREATORS & DIGITAL STORYTELLERS',
      headlinePrefix: 'Create More.',
      headlineHighlight: 'Edit Less.',
      supportingHeadline: 'Your AU visuals, made easier than ever.',
      description:
        'Why spend hours editing everything manually? AU Toolkit makes creating fictional social media visuals simpler, faster, and more convenient. Less time editing, more time for your stories.',
      ctaPrimary: 'Start Creating',
      ctaSecondary: 'Explore Premium',
      trustNumber: '1000+',
      trustLabel: 'Trusted by 1000+ users.',
      trustSub: 'When is your turn?',
      highlights: [
        'Simple visual editing',
        'Multiple formats in one place',
        'Live preview & export',
      ],
      previewTabs: [
        { id: 'chat', label: 'WhatsApp Chat' },
        { id: 'social', label: 'Instagram Feed Post' },
        { id: 'tiktok', label: 'TikTok Profile' },
      ],
      replayLabel: 'Replay',
      chatSample: {
        contactName: 'Kai',
        status: 'online',
        avatarUrl: avatarKaiImg,
        messages: [
          {
            id: 'm1',
            side: 'left',
            text: 'Are you still at that café from yesterday?',
            time: '09.21',
            hasTail: true,
          },
          {
            id: 'm2',
            side: 'right',
            text: 'Yeah, waiting for the rain to ease up.',
            time: '09.22',
          },
          {
            id: 'm3',
            side: 'right',
            text: 'Drafting the next scene while I wait :ios_sparkles:',
            time: '09.23',
          },
          {
            id: 'm4',
            side: 'right',
            text: 'Heading to the station in a bit :ios_pleading:',
            time: '09.24',
            hasTail: true,
          },
          {
            id: 'm5',
            side: 'left',
            text: 'Okay, stay safe on the way! :ios_white_heart:',
            time: '09.25',
            hasTail: true,
          },
        ],
      },
      socialSample: {
        username: 'nadia.prtw',
        location: 'Rainy Window Table',
        avatarUrl: avatarNadiaImg,
        likedByName: 'kai.n',
        likedByAvatar1: avatarKaiImg,
        likedByAvatar2: avatarRaraImg,
        likedByPrefix: 'Liked by',
        likedByAnd: 'and',
        likedBySuffix: 'others',
        caption: 'Waiting out the rain with two coffees and half a chapter left to write :ios_sparkles:',
        commentsText: 'View all 42 comments',
        commentsTitle: 'Comments',
        closeCommentsLabel: 'Close comments',
        timeAgo: '18 minutes ago',
        imageAlt: 'Rainy evening cafe window with two ceramic coffee cups and an open notebook',
        comments: [
          {
            id: 'c1',
            user: 'kai.n',
            initials: 'KN',
            avatarUrl: avatarKaiImg,
            text: "Wait, why didn't you tell me you were still there?!",
            time: '2m',
            likes: 14,
          },
          {
            id: 'c2',
            user: 'rara.writes',
            initials: 'RW',
            avatarUrl: avatarRaraImg,
            text: 'The rainy window vibe is so good :ios_crying::ios_purple_heart:',
            time: '1m',
            likes: 9,
          },
          {
            id: 'c3',
            user: 'bima_s',
            initials: 'BS',
            avatarUrl: avatarBimaImg,
            text: 'Drop the next chapter tonight please!!',
            time: '28s',
            likes: 6,
          },
          {
            id: 'c4',
            user: 'nadia.prtw',
            initials: 'NP',
            avatarUrl: avatarNadiaImg,
            text: 'Almost done writing it, hang on :ios_sparkles:',
            time: 'Just now',
            likes: 18,
          },
        ],
      },
      tiktokSample: {
        displayName: 'Nadia :ios_sparkles:',
        handle: '@nadia.prtw',
        avatarUrl: avatarNadiaImg,
        bio: 'Coffee, rainy evenings & quiet walks :ios_purple_heart:',
        followingLabel: 'Following',
        followersLabel: 'Followers',
        likesLabel: 'Likes',
        followingCount: '142',
        followersCount: '18.4K',
        baseLikes: 142800,
        editProfileLabel: 'Edit profile',
        shareLabel: 'Share profile',
        uploadingLabel: 'Uploading post...',
        pinnedLabel: 'Pinned',
        posts: [
          {
            id: 'tt1',
            imageUrl: tiktokThumbOneImg,
            views: '48.2K',
            alt: 'Evening train station platform after rain',
            pinned: true,
          },
          {
            id: 'tt2',
            imageUrl: tiktokThumbTwoImg,
            views: '21.9K',
            alt: 'Cozy midnight writing desk by rainy window',
          },
          {
            id: 'tt3',
            imageUrl: tiktokThumbThreeImg,
            views: '14.6K',
            alt: 'Twilight city rooftops view',
          },
          {
            id: 'tt4',
            imageUrl: igFeedCafeImg,
            views: '3.4K',
            alt: 'Rainy window table coffee scene',
          },
          {
            id: 'tt5',
            imageUrl: avatarRaraImg,
            views: '1.2K',
            alt: 'Sketchbook and morning latte flatlay',
          },
          {
            id: 'tt6',
            imageUrl: avatarBimaImg,
            views: '642',
            alt: 'Evening street portrait scene',
          },
        ],
      },
    },
    problem: {
      headline: 'Still Spending Hours Just to Create One Visual?',
      description:
        'We know how much time it can take to create fictional conversations manually. Sometimes, the editing process becomes more complicated than the story itself.',
      items: [
        {
          id: 'manual-editing',
          title: 'Too Much Manual Editing',
          description: 'Adjusting layouts and visual elements repeatedly takes time.',
        },
        {
          id: 'repetitive-processes',
          title: 'Repetitive Processes',
          description: 'Doing the same editing steps over and over can become tiring.',
        },
        {
          id: 'complicated-workflows',
          title: 'Complicated Workflows',
          description: 'Switching between different tools makes the process less convenient.',
        },
        {
          id: 'less-time-stories',
          title: 'Less Time for Your Stories',
          description: 'Too much time spent preparing visuals means less time for other creative ideas.',
        },
      ],
      closing: 'Creating AU visuals should be fun, not another exhausting task.',
    },
    solution: {
      headline: 'Straight to the Point. Ready to Upload.',
      description:
        'AU Toolkit focuses on speed and simplicity, with no bloated menus or unnecessary steps. Just the essentials you need so your AU visuals finish fast and go straight to social media.',
      steps: [
        {
          number: '01',
          title: 'Simple & To the Point',
          description: 'No overwhelming features, just the core tools you actually need, organized cleanly so anyone can start immediately.',
        },
        {
          number: '02',
          title: 'Fast Without the Wait',
          description: 'Create chats, feeds, and profiles in minutes instead of hours. No more repetitive manual layout adjustments.',
        },
        {
          number: '03',
          title: 'Ready to Upload',
          description: 'Preview live, export right away, and post straight to your social media while your story momentum is fresh.',
        },
      ],
    },
    beforeAfter: {
      headline: 'From Complicated Editing to a Simpler Process.',
      beforeEyebrow: 'BEFORE AU TOOLKIT',
      beforeTitle: 'Manual, fragmented preparation',
      beforeItems: [
        'Manually arranging every visual element.',
        'Repeating similar editing processes.',
        'Spending too much time preparing content.',
        'Switching between different tools.',
      ],
      afterEyebrow: 'WITH AU TOOLKIT',
      afterTitle: 'Focused, comfortable creation',
      afterItems: [
        'A simpler editing workflow.',
        'Easier visual customization.',
        'Less repetitive work.',
        'Multiple supported formats in one platform.',
      ],
    },
    timeSavings: {
      eyebrow: 'TIME SAVINGS CALCULATOR',
      headline: 'See How Many Hours You Save in a Year.',
      description:
        'Adjust the sliders to match how long you usually spend making AU social media visuals and see the difference with AU Toolkit.',
      periodLabel: 'Timeframe',
      periods: [
        {
          id: '1m',
          label: '1 Month',
          weeks: 4.3,
          planPriceValue: 20000,
          planPriceFormatted: 'Rp20.000',
          planPerDayFormatted: 'Rp667/day',
          planName: '1 Month',
        },
        {
          id: '6m',
          label: '6 Months',
          weeks: 26,
          planPriceValue: 108000,
          planPriceFormatted: 'Rp108.000',
          planPerDayFormatted: 'Rp600/day',
          planName: '6 Months',
        },
        {
          id: '1y',
          label: '1 Year',
          weeks: 52,
          planPriceValue: 192000,
          planPriceFormatted: 'Rp192.000',
          planPerDayFormatted: 'Rp526/day',
          planName: '1 Year',
        },
      ],
      hoursSliderLabel: 'Manual editing time per session',
      hoursSliderHint: 'Average time spent creating social media visuals for your AU',
      hoursUnit: 'hrs',
      sessionsSliderLabel: 'Sessions per week',
      sessionsSliderHint: 'How often you create AU visuals',
      sessionsUnit: '× / week',
      manualLabel: 'Manual Editing',
      manualSubPrefix: 'per session',
      toolkitLabel: 'With AU Toolkit',
      toolkitSubPrefix: 'approx.',
      toolkitMinutesSuffix: 'min / session',
      savedLabel: 'Total time saved',
      savedEquivalentPrefix: 'Equal to',
      savedDaysUnit: 'full 24-hour days back',
      fasterBadgeSuffix: 'faster',
      valueBridgePrefix: 'On the',
      valueBridgeMiddle: 'plan, that works out to just',
      valueBridgeSuffix: 'per hour saved.',
      assumptionNote:
        'Estimate based on AU Toolkit finishing repetitive AU social visuals ~12× faster (minimum 5 minutes per session).',
      ctaLabel: 'See Premium Plans',
      hoursShortUnit: 'hrs',
    },
    benefits: {
      headline: 'Designed Around Your Convenience.',
      description:
        'Every part of AU Toolkit focuses on helping you move smoothly from story idea to finished visual.',
      items: [
        {
          id: 'save-time',
          title: 'Save More Time',
          description: 'Spend less effort on manual layout tweaks and focus on moving your story forward.',
        },
        {
          id: 'easy-to-use',
          title: 'Easy to Use',
          description: 'Pick up the editor quickly with a clean layout built around clarity rather than clutter.',
        },
        {
          id: 'simple-editing',
          title: 'Simple Editing',
          description: 'Adjust messages, profiles, and visual details directly without complex layering steps.',
        },
        {
          id: 'multiple-formats',
          title: 'Multiple Formats',
          description: 'Prepare different types of fictional social media visuals within one unified workspace.',
        },
        {
          id: 'live-preview',
          title: 'Live Preview',
          description: 'See how your conversation or post looks in real time as you write and customize.',
        },
        {
          id: 'convenient-export',
          title: 'Convenient Export',
          description: 'Download clean, ready-to-share visuals smoothly when your scene is complete.',
        },
      ],
    },
    features: {
      headline: 'Everything You Need, All in One Place.',
      description:
        'Create Twitter, Instagram, WhatsApp, LINE, TikTok, iMessage, YouTube, Spotify, Notification, Notes, and more, organized in one clean workspace so you can focus on your story.',
      workspaceLabel: 'AU Toolkit Workspace',
      platformsTitle: 'Included Formats & Platforms',
      platforms: [
        { id: 'twitter', name: 'Twitter' },
        { id: 'instagram', name: 'Instagram' },
        { id: 'whatsapp', name: 'WhatsApp' },
        { id: 'line', name: 'LINE' },
        { id: 'tiktok', name: 'TikTok' },
        { id: 'imessage', name: 'iMessage' },
        { id: 'youtube', name: 'YouTube' },
        { id: 'spotify', name: 'Spotify' },
        { id: 'notification', name: 'Notification' },
        { id: 'notes', name: 'Notes' },
        { id: 'more', name: 'And More' },
      ],
      categories: [
        {
          id: 'chat-creation',
          title: 'Chat & Conversation Creation',
          summary: 'Compose multi-message fictional conversations cleanly for WhatsApp, iMessage, and DMs without manually aligning bubbles.',
          highlights: [
            'WhatsApp, iMessage, and direct message scene building',
            'Straightforward sender switching and message ordering',
            'Clean timestamp, color theme, and reply flow adjustments',
          ],
          previewLabel: 'Conversation Workspace',
          previewTitle: 'Scene 04: Midnight Group Chat',
          previewNote: 'Compose dialogue naturally and view message pacing in real time.',
        },
        {
          id: 'social-formats',
          title: 'Social Media Formats',
          summary: 'Prepare Twitter, Instagram, TikTok, YouTube, Spotify, and other fictional media visuals within one consistent workspace.',
          highlights: [
            'Twitter threads, Instagram feed posts, and TikTok profile layouts',
            'YouTube video cards, Spotify now-playing frames, and more',
            'Switch between scene styles without starting over',
          ],
          previewLabel: 'Format Selector',
          previewTitle: 'Feed Post & Social Thread Layouts',
          previewNote: 'Keep your story visuals cohesive across every platform format you write for.',
        },
        {
          id: 'character-customization',
          title: 'Story Folders & Characters',
          summary: 'Organize characters per folder. One folder holds the full cast and profile details for one AU story so nothing ever gets mixed up.',
          highlights: [
            'Dedicated folder per story to store all character profiles neatly',
            'Consistent display names, handles, and avatars across every scene',
            'Instant reuse so you can jump straight in and post fast',
          ],
          previewLabel: 'Story Folder',
          previewTitle: '1 Folder = 1 AU Story Cast',
          previewNote: 'Open your story folder, pick a character, build the visual, and upload right away.',
        },
        {
          id: 'project-management',
          title: 'Fast, Tidy Organization',
          summary: 'No cluttered menus. Keep ongoing AU folders simple, focused, and ready whenever inspiration hits.',
          highlights: [
            'Straight-to-the-point workspace focused on speed',
            'Separate folders for each active AU story',
            'Quick reopen, quick export, straight to social media',
          ],
          previewLabel: 'Story Folders',
          previewTitle: 'Active AU Story Folders',
          previewNote: 'Keep every story tidy without bloated tools getting in your way.',
        },
        {
          id: 'preview-export',
          title: 'Preview & Export',
          summary: 'Review the final composition in live preview and download ready-to-share visuals smoothly.',
          highlights: [
            'Real-time visual preview while editing',
            'Clean, readable output suited for AU storytelling',
            'Simple export flow when a scene is complete',
          ],
          previewLabel: 'Export Check',
          previewTitle: 'Ready-to-Share Scene Output',
          previewNote: 'Verify framing, text clarity, and layout balance before downloading.',
        },
      ],
    },
    continuousDev: {
      headline: 'Always Growing. Always Improving.',
      description:
        "AU Toolkit is continuously evolving. We're working on improvements, new features, and a better experience to make your creative process even more convenient.",
      point1: 'Ongoing usability refinements',
      point2: 'Thoughtful workflow improvements shaped around real AU authors',
    },
    testimonials: {
      trustStat: '1000+',
      trustTitle: 'Trusted by 1000+ Users. So, When Is Your Turn?',
      trustCta: 'Try AU Toolkit',
      headline: 'Built for How Storytellers Actually Create.',
      description:
        'See why new and experienced AU authors alike enjoy a simpler, faster, and more comfortable workflow.',
      pauseLabel: 'Pause scrolling testimonials',
      resumeLabel: 'Resume scrolling testimonials',
      items: [
        {
          id: 't1',
          name: 'Nadia',
          quote:
            'Even as someone completely new trying this for the first time, I understood it right away! Super easy, super comfortable, and zero confusion.',
        },
        {
          id: 't2',
          name: 'Rara',
          quote:
            'Seriously crazy, I literally started making my scene tonight and finished it right away. Usually editing takes hours, now it is minutes or even seconds and ready to post.',
        },
        {
          id: 't3',
          name: 'Bima',
          quote:
            'So worth it for this price! The process is super fast and there are no annoying ads at all. What used to take me hours now only takes a few minutes.',
        },
        {
          id: 't4',
          name: 'Caca',
          quote:
            'The layouts look so pretty! It makes my fictional WA chat visuals look super aesthetic without spending forever tweaking them manually.',
        },
        {
          id: 't5',
          name: 'Tasya',
          quote:
            'Really comfortable to use, especially if you still feel totally clueless about editing. Picked it up once and immediately made clean visuals like this.',
        },
        {
          id: 't6',
          name: 'Fajar',
          quote:
            'So good, easy to understand, and effortless to use. Everything feels straightforward so I can finish scenes quickly and focus on my story.',
        },
        {
          id: 't7',
          name: 'Kira',
          quote:
            'You honestly have to try this web app! It feels so smooth, super comfortable, and genuinely great for making AU visuals without the usual headache.',
        },
        {
          id: 't8',
          name: 'Dita',
          quote:
            'I used to spend hours just preparing AU visuals, now it literally takes minutes, or even seconds to finish, and every single result comes out so pretty.',
        },
        {
          id: 't9',
          name: 'Arga',
          quote:
            'I especially love the WA chat layout, and all the other features help a ton too. Truly a great fit for AU authors.',
        },
      ],
    },
    pricing: {
      headline: 'Make Your Creative Process Faster with Premium.',
      description:
        "Go straight to creating with AU Toolkit's ad-free Premium workspace. Choose a longer plan for lower monthly pricing, only ~Rp526/day on the yearly plan.",
      highlightedLabel: 'Best Value · 1 Year',
      subscribeButton: 'Subscribe',
      perMonthSuffix: '/ month',
      perDaySuffix: '/ day',
      totalBilledPrefix: 'Billed total:',
      basePriceNote: 'Standard monthly rate',
      promoQuota: {
        label: 'Promo batch quota',
        remainingLabel: '23 of 100 promo slots left',
        filledPercent: 77,
        note: 'Check out while discounted slots are still open before pricing returns to normal.',
      },
      promoCodeInfo: {
        title: 'Have a promo code?',
        description:
          'Promo codes and discount amounts can drop anytime. Follow our TikTok, Instagram, YouTube, and official WhatsApp Channel so you never miss the latest code.',
        inputPlaceholder: 'Enter promo code',
        applyLabel: 'Apply',
        clearLabel: 'Remove',
        emptyError: 'Enter a promo code first, or follow our socials for active codes.',
        invalidPrefix: 'Code “',
        invalidSuffix: '” is not active right now. Follow our social media & WhatsApp Channel for the latest promo drops.',
        appliedPrefix: 'Promo code “',
        appliedSuffix: '” applied. Prices below reflect your extra discount.',
        afterPromoLabel: 'After promo code',
        ctaLabel: 'Follow Socials for Codes',
      },
      plans: [
        {
          id: 'plan-1m',
          name: '1 Month',
          price: 'Rp20.000',
          priceValue: 20000,
          months: 1,
          days: 30,
          monthlyPrice: 'Rp20.000',
          perDayPrice: 'Rp667',
          perDayNote: 'Flexible monthly access',
          duration: '30 Days',
          description: 'Flexible short-term access to try Premium across your current AU story arc.',
          benefits: [
            'Full access to AU Toolkit Premium tools',
            'Completely ad-free experience without distractions',
            'Multiple supported fictional social media formats',
            'Live visual preview and fast export ready to upload',
            'Access to ongoing platform improvements during your active plan',
          ],
        },
        {
          id: 'plan-6m',
          name: '6 Months',
          price: 'Rp108.000',
          priceValue: 108000,
          months: 6,
          days: 180,
          originalPrice: 'Rp120.000',
          monthlyPrice: 'Rp18.000',
          originalMonthlyPrice: 'Rp20.000',
          perDayPrice: 'Rp600',
          perDayNote: 'Save Rp12.000 vs monthly',
          discountLabel: '10% Off',
          savingsText: 'Save Rp12.000',
          slotsLeftLabel: '12 slots left',
          duration: '180 Days',
          description: 'Steady access built for ongoing multi-chapter AU projects and regular updates.',
          benefits: [
            'Full access to AU Toolkit Premium tools',
            'Completely ad-free experience without distractions',
            'Multiple supported fictional social media formats',
            'Live visual preview and fast export ready to upload',
            'Access to ongoing platform improvements during your active plan',
          ],
        },
        {
          id: 'plan-1y',
          name: '1 Year',
          price: 'Rp192.000',
          priceValue: 192000,
          months: 12,
          days: 365,
          originalPrice: 'Rp240.000',
          monthlyPrice: 'Rp16.000',
          originalMonthlyPrice: 'Rp20.000',
          perDayPrice: 'Rp526',
          perDayNote: 'Only ~Rp526 a day',
          discountLabel: '20% Off',
          savingsText: 'Save Rp48.000',
          slotsLeftLabel: '11 promo slots left',
          duration: '365 Days',
          isHighlighted: true,
          description: 'Long-term uninterrupted convenience for dedicated AU authors and regular creators.',
          benefits: [
            'Full access to AU Toolkit Premium tools',
            'Completely ad-free experience without distractions',
            'Multiple supported fictional social media formats',
            'Live visual preview and fast export ready to upload',
            'Access to ongoing platform improvements during your active plan',
          ],
        },
      ],
    },
    faq: {
      headline: "Questions? We've Got Answers.",
      description: 'Everything you need to know about AU Toolkit, access duration, and Premium plans.',
      items: [
        {
          id: 'editor-or-ai',
          question: 'What is AU Toolkit?',
          answer:
            'AU Toolkit is a visual editor for fictional conversations and social media content. Beyond creating these visuals, it features a simple, easy-to-understand UI/UX so you can create content in just minutes or even seconds.',
        },
        {
          id: 'access-start-date',
          question: 'When does my access duration start counting?',
          answer:
            'Access starts from your verified payment date (not from your first login): 30 days (1-month plan), 180 days (6-month plan), and 365 days (1-year plan). Your expiration date can be checked once access is verified.',
        },
        {
          id: 'checkout-email',
          question: 'Which email should I use during checkout?',
          answer:
            'Use the Google account email you will use to sign in. Make sure the email entered during checkout is correct.',
        },
        {
          id: 'multi-device',
          question: 'Can I use it on phone, tablet/iPad, and PC?',
          answer:
            'Yes. You can access it through a browser using the same purchase email with a limit of 4 devices: 2 mobile devices (phone, Tab, or iPad) and 2 PCs or tablets.',
        },
        {
          id: 'extend-access',
          question: 'How do I extend my access?',
          answer:
            'Simply purchase an available plan again using the same email address. Remaining days do not accumulate automatically yet, so we recommend checking your expiration date before renewing.',
        },
        {
          id: 'export-quality',
          question: 'Will exported images stay sharp on social media?',
          answer:
            'Exports can be downloaded in PNG or JPG format. However, the final display quality after uploading is still affected by each social media platform’s own image compression.',
        },
        {
          id: 'photo-sync',
          question: 'Are uploaded photos synced across devices?',
          answer:
            'Yes, uploaded photos are saved across other devices when you sign in using the same account.',
        },
      ],
      stillQuestions: {
        title: 'Still have questions?',
        description:
          'If you are still confused or have anything you would like to ask, you can directly click WhatsApp Support here.',
        whatsappLabel: 'WhatsApp Support',
        whatsappDisplay: '0895-6223-61584',
        whatsappHref:
          'https://wa.me/62895622361584?text=Hello%20Admin%2C%20I%20would%20like%20to%20ask',
      },
    },
    socialCommunity: {
      eyebrow: 'OUR SOCIAL MEDIA',
      headline: 'Follow Us So You Never Miss Feature Updates & Content Tutorials.',
      description:
        'Follow AU Toolkit on Instagram, TikTok, YouTube, and our official WhatsApp Channel so you never miss new feature updates, content tutorials, and important announcements.',
      channels: [
        {
          id: 'instagram',
          name: 'Instagram',
          handle: '@autoolkit',
          title: 'Feature Updates, Tips & Release Info',
          description:
            'Stay connected for official feature announcements, visual editing guides, and practical tips directly from AU Toolkit.',
          perks: [
            'Official release notes and latest feature updates',
            'Carousel tips for cleaner fictional chats and social posts',
            'Important platform announcements and promo updates',
          ],
          ctaLabel: 'Follow on Instagram',
          href: 'https://www.instagram.com/autoolkit',
        },
        {
          id: 'tiktok',
          name: 'TikTok',
          handle: '@autoolkit',
          title: 'New Feature Sneak Peeks & Quick Tutorials',
          description:
            'Be the first to see newly released formats, color themes, and 30-second feature tutorials to speed up your workflow.',
          perks: [
            'Early previews of the latest AU Toolkit feature updates',
            'Short, practical feature tutorials you can follow right away',
            'Quick tricks for customizing chat themes and social layouts',
          ],
          ctaLabel: 'Follow on TikTok',
          href: 'https://www.tiktok.com/@autoolkit',
        },
        {
          id: 'youtube',
          name: 'YouTube',
          handle: 'AU Toolkit',
          title: 'Full Tutorials & Feature Walkthroughs',
          description:
            'Watch complete walkthroughs from beginner setup to multi-chapter workflows and full breakdowns of new updates.',
          perks: [
            'Step-by-step video tutorials from beginner to pro',
            'Detailed demonstrations whenever major features launch',
            'Time-saving workflow tips for ongoing AU projects',
          ],
          ctaLabel: 'Subscribe on YouTube',
          href: 'https://www.youtube.com/@autoolkit',
        },
      ],
      whatsappChannel: {
        eyebrow: 'OFFICIAL WHATSAPP CHANNEL',
        name: 'WhatsApp Channel',
        title: 'All Official Info & Updates in One Channel',
        description:
          'This WhatsApp channel serves as the hub for all AU Toolkit info, from new feature updates and releases to important notices. Don’t forget to follow this WhatsApp channel!',
        ctaLabel: 'Follow WhatsApp Channel',
        href: 'https://whatsapp.com/channel/0029VbDYsN28aKvKuncxSU2O',
      },
    },
    finalCta: {
      kicker: 'Trusted by 1000+ Users · Now It’s Your Turn',
      headline: 'Less Editing. More Creating.',
      description:
        'Make your AU visual creation process easier. Spend less time on repetitive work and more time doing what you enjoy.',
      button: 'Get Started with AU Toolkit',
    },
    footer: {
      description:
        'AU Toolkit helps AU authors, chatfic creators, and digital storytellers create fictional social media visuals simpler, faster, and more conveniently.',
      navTitle: 'Navigation',
      legalTitle: 'Legal & Support',
      socialTitle: 'Social Media',
      privacy: 'Privacy Policy',
      terms: 'Terms & Conditions',
      support: 'Contact Support',
    },
    modal: {
      closeAria: 'Close dialog',
      signIn: {
        eyebrow: 'Landing Page Prototype',
        title: 'Sign In to AU Toolkit',
        body: 'This website is a promotional landing page prototype for AU Toolkit. Account authentication is hosted on the main AU Toolkit application and is not connected inside this preview.',
        secondaryBtn: 'View Premium Plans',
        primaryBtn: 'Got It',
      },
      startCreating: {
        eyebrow: 'AU Toolkit Preview',
        title: 'Ready to Start Creating?',
        body: "This landing page introduces AU Toolkit's workflow and Premium plans. In the live release, this button opens the AU Toolkit editor directly so you can build fictional social media visuals in one workspace.",
        secondaryBtn: 'Close',
        primaryBtn: 'Explore Premium Plans',
      },
      subscribe: {
        eyebrow: 'Selected Plan Preview',
        titlePrefix: 'AU Toolkit Premium: ',
        promoLabel: 'Promo code (optional)',
        promoPlaceholder: 'Enter code from our socials',
        promoApplyBtn: 'Apply',
        promoClearBtn: 'Remove',
        promoEmptyError: 'Enter a promo code first, or follow our socials for active codes.',
        promoInvalidPrefix: 'Code “',
        promoInvalidSuffix: '” is not active right now. Follow our social media & WhatsApp Channel to catch the latest promo info.',
        promoAppliedPrefix: 'Promo code “',
        promoAppliedSuffix: '” applied.',
        promoSocialLink: 'Follow our socials for promo updates',
        body: 'This is a promotional landing page prototype. Payment processing is not connected here. In the live site, clicking Subscribe directs you to the official AU Toolkit checkout page where active promo codes apply.',
        primaryBtn: 'Back to Page',
      },
      privacy: {
        title: 'Privacy Policy',
        p1: 'This landing page prototype does not collect personal account credentials or process payments.',
        p2: "Before publishing AU Toolkit's production website, replace this summary with your official privacy policy covering account data, saved story drafts, analytics, and subscription billing records.",
        primaryBtn: 'Close',
      },
      terms: {
        title: 'Terms & Conditions',
        p1: 'AU Toolkit is built for creating fictional social media visuals for creative writing, Alternative Universe (AU) stories, and chatfic projects.',
        p2: 'Plan durations (30, 180, and 365 days) and prototype pricing shown on this page are illustrative and should be verified against your final checkout configuration prior to launch.',
        primaryBtn: 'Close',
      },
      contact: {
        title: 'Contact Support',
        intro:
          'If you are still confused or have anything you would like to ask, reach us via WhatsApp Support or send a message below.',
        whatsappLabel: 'WhatsApp Support',
        whatsappDisplay: '0895-6223-61584',
        whatsappHref:
          'https://wa.me/62895622361584?text=Hello%20Admin%2C%20I%20would%20like%20to%20ask',
        emailLabel: 'Email Address',
        emailPlaceholder: 'you@example.com',
        messageLabel: 'Message',
        messagePlaceholder: 'Tell us how we can help...',
        emailError: 'Please enter a valid email address.',
        messageError: 'Please share at least a short description of your question.',
        cancelBtn: 'Cancel',
        submitBtn: 'Send Message',
        successTitle: 'Inquiry Recorded (Prototype Preview)',
        successBodyPrefix: 'Thank you! This form preview validated your message for ',
        successBodySuffix: '. Connect your live support email or helpdesk endpoint before going live.',
        doneBtn: 'Done',
      },
    },
  },

  id: {
    nav: {
      links: [
        { label: 'Beranda', href: '#home' },
        { label: 'Manfaat', href: '#benefits' },
        { label: 'Fitur', href: '#features' },
        { label: 'Harga', href: '#pricing' },
        { label: 'FAQ', href: '#faq' },
      ],
      signIn: 'Masuk',
      getPremium: 'Pilih Premium',
      languageLabel: 'Bahasa',
      openMenu: 'Buka menu navigasi',
      closeMenu: 'Tutup menu navigasi',
    },
    hero: {
      eyebrow: 'DIBUAT UNTUK AUTHOR AU, CHATFIC CREATORS & DIGITAL STORYTELLERS',
      headlinePrefix: 'Berkarya Lebih Banyak.',
      headlineHighlight: 'Edit Lebih Sedikit.',
      supportingHeadline: 'Visual AU kamu, dibuat lebih mudah dari sebelumnya.',
      description:
        'Mengapa harus menghabiskan berjam-jam mengedit semuanya secara manual? AU Toolkit membuat pembuatan visual media sosial fiksi menjadi lebih sederhana, lebih cepat, dan lebih praktis. Lebih sedikit waktu mengedit, lebih banyak waktu untuk ceritamu.',
      ctaPrimary: 'Mulai Berkarya',
      ctaSecondary: 'Lihat Premium',
      trustNumber: '1000+',
      trustLabel: 'Dipercaya 1000+ user.',
      trustSub: 'Jadi, giliran kamu kapan?',
      highlights: [
        'Pengeditan visual yang simpel',
        'Berbagai format dalam satu tempat',
        'Pratinjau langsung & ekspor mudah',
      ],
      previewTabs: [
        { id: 'chat', label: 'WhatsApp Chat' },
        { id: 'social', label: 'Post Feed Instagram' },
        { id: 'tiktok', label: 'Profil TikTok' },
      ],
      replayLabel: 'Putar ulang',
      chatSample: {
        contactName: 'Kai',
        status: 'online',
        avatarUrl: avatarKaiImg,
        messages: [
          {
            id: 'm1',
            side: 'left',
            text: 'Kamu masih di kafe yang kemarin?',
            time: '09.21',
            hasTail: true,
          },
          {
            id: 'm2',
            side: 'right',
            text: 'Iya nih, lagi nunggu hujan reda sebentar.',
            time: '09.22',
          },
          {
            id: 'm3',
            side: 'right',
            text: 'Sekalian lanjut nulis adegan baru :ios_sparkles:',
            time: '09.23',
          },
          {
            id: 'm4',
            side: 'right',
            text: 'Bentar lagi aku jalan ke stasiun ya :ios_pleading:',
            time: '09.24',
            hasTail: true,
          },
          {
            id: 'm5',
            side: 'left',
            text: 'Oke, hati-hati di jalan ya! :ios_white_heart:',
            time: '09.25',
            hasTail: true,
          },
        ],
      },
      socialSample: {
        username: 'nadia.prtw',
        location: 'Kopi Senja, Jakarta',
        avatarUrl: avatarNadiaImg,
        likedByName: 'kai.n',
        likedByAvatar1: avatarKaiImg,
        likedByAvatar2: avatarRaraImg,
        likedByPrefix: 'Disukai oleh',
        likedByAnd: 'dan',
        likedBySuffix: 'lainnya',
        caption: 'Nunggu hujan reda ditemani dua cangkir kopi dan setengah bab yang belum selesai :ios_sparkles:',
        commentsText: 'Lihat semua 42 komentar',
        commentsTitle: 'Komentar',
        closeCommentsLabel: 'Tutup komentar',
        timeAgo: '18 menit yang lalu',
        imageAlt: 'Meja kafe kayu di dekat jendela berembun hujan dengan dua cangkir kopi dan buku catatan',
        comments: [
          {
            id: 'c1',
            user: 'kai.n',
            initials: 'KN',
            avatarUrl: avatarKaiImg,
            text: 'Loh, kok nggak bilang masih di situ?!',
            time: '2m',
            likes: 14,
          },
          {
            id: 'c2',
            user: 'rara.writes',
            initials: 'RW',
            avatarUrl: avatarRaraImg,
            text: 'Vibes hujan di kafenya dapet banget :ios_crying::ios_purple_heart:',
            time: '1m',
            likes: 9,
          },
          {
            id: 'c3',
            user: 'bima_s',
            initials: 'BS',
            avatarUrl: avatarBimaImg,
            text: 'Lanjut bab berikutnya malam ini dong kak!!',
            time: '28d',
            likes: 6,
          },
          {
            id: 'c4',
            user: 'nadia.prtw',
            initials: 'NP',
            avatarUrl: avatarNadiaImg,
            text: 'Bentar lagi beres nulisnya ya :ios_sparkles:',
            time: 'Baru saja',
            likes: 18,
          },
        ],
      },
      tiktokSample: {
        displayName: 'Nadia :ios_sparkles:',
        handle: '@nadia.prtw',
        avatarUrl: avatarNadiaImg,
        bio: 'Kopi sore, langit mendung & cerita kecil hari ini :ios_purple_heart:',
        followingLabel: 'Mengikuti',
        followersLabel: 'Pengikut',
        likesLabel: 'Suka',
        followingCount: '142',
        followersCount: '18.4K',
        baseLikes: 142800,
        editProfileLabel: 'Edit profil',
        shareLabel: 'Bagikan profil',
        uploadingLabel: 'Mengunggah...',
        pinnedLabel: 'Disematkan',
        posts: [
          {
            id: 'tt1',
            imageUrl: tiktokThumbOneImg,
            views: '48.2K',
            alt: 'Peron stasiun malam hari setelah hujan',
            pinned: true,
          },
          {
            id: 'tt2',
            imageUrl: tiktokThumbTwoImg,
            views: '21.9K',
            alt: 'Meja menulis tengah malam dekat jendela berhujan',
          },
          {
            id: 'tt3',
            imageUrl: tiktokThumbThreeImg,
            views: '14.6K',
            alt: 'Pemandangan senja atap kota',
          },
          {
            id: 'tt4',
            imageUrl: igFeedCafeImg,
            views: '3.4K',
            alt: 'Meja kafe jendela hujan dengan dua cangkir kopi',
          },
          {
            id: 'tt5',
            imageUrl: avatarRaraImg,
            views: '1.2K',
            alt: 'Buku sketsa dan kopi pagi',
          },
          {
            id: 'tt6',
            imageUrl: avatarBimaImg,
            views: '642',
            alt: 'Potret jalanan malam hari',
          },
        ],
      },
    },
    problem: {
      headline: 'Masih Menghabiskan Berjam-jam Hanya untuk Membuat Satu Visual?',
      description:
        'Kami tahu betapa lamanya membuat percakapan fiksi secara manual. Terkadang, proses editingnya terasa lebih rumit daripada ceritanya sendiri.',
      items: [
        {
          id: 'manual-editing',
          title: 'Terlalu Banyak Edit Manual',
          description: 'Mengatur tata letak dan elemen visual berulang kali memakan banyak waktu.',
        },
        {
          id: 'repetitive-processes',
          title: 'Proses yang Berulang-ulang',
          description: 'Melakukan langkah editing yang sama terus-menerus lama-kelamaan terasa melelahkan.',
        },
        {
          id: 'complicated-workflows',
          title: 'Alur Kerja yang Rumit',
          description: 'Berpindah-pindah antar alat yang berbeda membuat prosesnya jadi kurang praktis.',
        },
        {
          id: 'less-time-stories',
          title: 'Waktu untuk Cerita Berkurang',
          description: 'Terlalu banyak waktu tersita untuk menyiapkan visual berarti ide cerita lain ikut tertunda.',
        },
      ],
      closing: 'Membuat visual AU seharusnya menyenangkan, bukan menjadi tugas yang melelahkan.',
    },
    solution: {
      headline: 'Cepat, To the Point, Langsung Upload.',
      description:
        'AU Toolkit fokus pada kecepatan dan kemudahan. Tanpa kebanyakan fitur ribet, cuma intinya saja biar visual AU cepat jadi dan bisa langsung kamu upload ke media sosial.',
      steps: [
        {
          number: '01',
          title: 'Simpel & To the Point',
          description: 'Tidak penuh menu yang bikin bingung. Hanya alat inti yang benar-benar kamu butuhkan agar bisa langsung mulai.',
        },
        {
          number: '02',
          title: 'Cepat Tanpa Lama-lama',
          description: 'Buat chat, feed, hingga profil dalam hitungan menit. Ucapkan selamat tinggal pada proses edit manual yang berjam-jam.',
        },
        {
          number: '03',
          title: 'Langsung Siap Upload',
          description: 'Pratinjau langsung, unduh hasil yang rapi, lalu unggah ke media sosialmu selagi ide cerita masih segar.',
        },
      ],
    },
    beforeAfter: {
      headline: 'Dari Editing yang Rumit ke Proses yang Lebih Simpel.',
      beforeEyebrow: 'SEBELUM AU TOOLKIT',
      beforeTitle: 'Persiapan manual yang terpisah-pisah',
      beforeItems: [
        'Menata setiap elemen visual secara manual.',
        'Mengulang proses editing yang serupa terus-menerus.',
        'Menghabiskan terlalu banyak waktu menyiapkan konten.',
        'Berpindah-pindah antar aplikasi yang berbeda.',
      ],
      afterEyebrow: 'DENGAN AU TOOLKIT',
      afterTitle: 'Kreasi yang lebih fokus dan nyaman',
      afterItems: [
        'Alur kerja editing yang lebih sederhana.',
        'Penyesuaian visual yang lebih mudah.',
        'Lebih sedikit pekerjaan yang berulang.',
        'Berbagai format yang didukung dalam satu platform.',
      ],
    },
    timeSavings: {
      eyebrow: 'KALKULATOR HEMAT WAKTU',
      headline: 'Bandingkan Berapa Jam yang Kamu Hemat dalam Setahun.',
      description:
        'Geser slider sesuai kebiasaanmu saat membuat visual media sosial AU, lalu lihat seberapa banyak waktu yang bisa kamu hemat dengan AU Toolkit.',
      periodLabel: 'Rentang waktu',
      periods: [
        {
          id: '1m',
          label: '1 Bulan',
          weeks: 4.3,
          planPriceValue: 20000,
          planPriceFormatted: 'Rp20.000',
          planPerDayFormatted: 'Rp667/hari',
          planName: '1 Bulan',
        },
        {
          id: '6m',
          label: '6 Bulan',
          weeks: 26,
          planPriceValue: 108000,
          planPriceFormatted: 'Rp108.000',
          planPerDayFormatted: 'Rp600/hari',
          planName: '6 Bulan',
        },
        {
          id: '1y',
          label: '1 Tahun',
          weeks: 52,
          planPriceValue: 192000,
          planPriceFormatted: 'Rp192.000',
          planPerDayFormatted: 'Rp526/hari',
          planName: '1 Tahun',
        },
      ],
      hoursSliderLabel: 'Waktu edit manual per sesi',
      hoursSliderHint: 'Rata-rata waktu membuat visual media sosial untuk AU',
      hoursUnit: 'jam',
      sessionsSliderLabel: 'Frekuensi per minggu',
      sessionsSliderHint: 'Seberapa sering kamu membuat visual AU tiap minggu',
      sessionsUnit: '× / minggu',
      manualLabel: 'Edit Manual',
      manualSubPrefix: 'per sesi',
      toolkitLabel: 'Pakai AU Toolkit',
      toolkitSubPrefix: 'sekitar',
      toolkitMinutesSuffix: 'menit / sesi',
      savedLabel: 'Total waktu dihemat',
      savedEquivalentPrefix: 'Setara dengan',
      savedDaysUnit: 'hari penuh (24 jam) kembali ke tanganmu',
      fasterBadgeSuffix: 'lebih hemat waktu',
      valueBridgePrefix: 'Dengan paket',
      valueBridgeMiddle: 'biayanya setara cuma',
      valueBridgeSuffix: 'per jam yang dihemat.',
      assumptionNote:
        'Estimasi berdasarkan alur AU Toolkit yang ~12× lebih cepat dari edit manual (minimal 5 menit per sesi).',
      ctaLabel: 'Lihat Paket Premium',
      hoursShortUnit: 'jam',
    },
    benefits: {
      headline: 'Dirancang Demi Kenyamananmu.',
      description:
        'Setiap bagian dari AU Toolkit berfokus membantu kamu melangkah mulus dari ide cerita ke visual yang siap dibagikan.',
      items: [
        {
          id: 'save-time',
          title: 'Lebih Hemat Waktu',
          description: 'Kurangi tenaga untuk mengatur tata letak manual dan fokuslah melanjutkan alur ceritamu.',
        },
        {
          id: 'easy-to-use',
          title: 'Mudah Digunakan',
          description: 'Langsung pahami editornya berkat tampilan yang bersih, rapi, dan tidak membingungkan.',
        },
        {
          id: 'simple-editing',
          title: 'Editing Sederhana',
          description: 'Ubah pesan, profil, dan detail adegan secara langsung tanpa langkah berlapis yang rumit.',
        },
        {
          id: 'multiple-formats',
          title: 'Banyak Format',
          description: 'Siapkan berbagai jenis visual media sosial fiksi dalam satu ruang kerja yang terpadu.',
        },
        {
          id: 'live-preview',
          title: 'Pratinjau Langsung',
          description: 'Lihat tampilan percakapan atau postingan secara langsung saat kamu menulis dan mengedit.',
        },
        {
          id: 'convenient-export',
          title: 'Ekspor Praktis',
          description: 'Unduh hasil visual yang rapi dan siap dibagikan dengan mudah setelah adegan selesai.',
        },
      ],
    },
    features: {
      headline: 'Semua yang Kamu Butuhkan, dalam Satu Tempat.',
      description:
        'Buat visual Twitter, Instagram, WhatsApp, LINE, TikTok, iMessage, YouTube, Spotify, Notification, Notes, dan lainnya, tersusun rapi dalam satu ruang kerja agar kamu bisa fokus pada cerita.',
      workspaceLabel: 'Ruang Kerja AU Toolkit',
      platformsTitle: 'Fitur Platform & Format Visual',
      platforms: [
        { id: 'twitter', name: 'Twitter' },
        { id: 'instagram', name: 'Instagram' },
        { id: 'whatsapp', name: 'WhatsApp' },
        { id: 'line', name: 'LINE' },
        { id: 'tiktok', name: 'TikTok' },
        { id: 'imessage', name: 'iMessage' },
        { id: 'youtube', name: 'YouTube' },
        { id: 'spotify', name: 'Spotify' },
        { id: 'notification', name: 'Notification' },
        { id: 'notes', name: 'Notes' },
        { id: 'more', name: 'Dan Lain-Lain' },
      ],
      categories: [
        {
          id: 'chat-creation',
          title: 'Pembuatan Chat & Percakapan',
          summary: 'Susun percakapan fiksi WhatsApp, iMessage, dan DM dengan rapi tanpa perlu merapikan gelembung chat secara manual.',
          highlights: [
            'Penyusunan adegan chat WhatsApp, iMessage, dan DM',
            'Pergantian pengirim dan urutan pesan yang mudah',
            'Penyesuaian waktu, tema warna, dan alur balasan yang rapi',
          ],
          previewLabel: 'Ruang Percakapan',
          previewTitle: 'Adegan 04: Obrolan Grup Tengah Malam',
          previewNote: 'Tulis dialog dengan natural dan lihat ritme percakapan secara langsung.',
        },
        {
          id: 'social-formats',
          title: 'Format Media Sosial',
          summary: 'Siapkan visual Twitter, Instagram, TikTok, YouTube, Spotify, dan format fiksi lainnya di dalam satu ruang kerja yang konsisten.',
          highlights: [
            'Utas Twitter, post feed Instagram, hingga tampilan profil TikTok',
            'Tampilan video YouTube, kartu lagu Spotify, dan lainnya',
            'Beralih gaya adegan tanpa perlu mengulang dari awal',
          ],
          previewLabel: 'Pemilih Format',
          previewTitle: 'Tata Letak Postingan & Utas Sosial',
          previewNote: 'Jaga visual ceritamu tetap serasi di setiap format platform yang kamu tulis.',
        },
        {
          id: 'character-customization',
          title: 'Folder Cerita & Karakter',
          summary: 'Simpan karakter per folder cerita. Satu folder khusus menampung semua karakter dan profil untuk satu AU agar rapi dan tidak tercampur.',
          highlights: [
            'Satu folder untuk satu cerita beserta seluruh karakternya',
            'Nama tampilan, username, dan foto profil konsisten di tiap adegan',
            'Tinggal buka folder dan pakai ulang tanpa setting dari awal',
          ],
          previewLabel: 'Folder Cerita',
          previewTitle: '1 Folder = 1 Cerita AU',
          previewNote: 'Buka folder ceritamu, pilih karakter, buat visualnya, lalu langsung upload.',
        },
        {
          id: 'project-management',
          title: 'Rapi, Cepat & To the Point',
          summary: 'Tanpa menu berlapis yang bikin lama. Semua folder AU tersusun rapi agar kamu bisa bikin konten secepat mungkin.',
          highlights: [
            'Fokus pada kecepatan dan kemudahan, hanya fitur intinya saja',
            'Folder terpisah untuk setiap proyek cerita AU yang aktif',
            'Buka cepat, edit singkat, ekspor, dan langsung upload ke sosmed',
          ],
          previewLabel: 'Daftar Folder',
          previewTitle: 'Folder Cerita AU Aktif',
          previewNote: 'Semua cerita tetap rapi tanpa ribet mengurus fitur yang tidak perlu.',
        },
        {
          id: 'preview-export',
          title: 'Pratinjau & Ekspor',
          summary: 'Periksa komposisi akhir lewat pratinjau langsung dan unduh visual siap unggah dengan praktis.',
          highlights: [
            'Pratinjau visual waktu nyata saat proses editing',
            'Hasil rapi dan nyaman dibaca untuk cerita AU',
            'Alur ekspor sederhana saat adegan sudah siap',
          ],
          previewLabel: 'Pemeriksaan Ekspor',
          previewTitle: 'Hasil Adegan Siap Dibagikan',
          previewNote: 'Pastikan komposisi, kejelasan teks, dan keseimbangan tata letak sebelum mengunduh.',
        },
      ],
    },
    continuousDev: {
      headline: 'Terus Bertumbuh. Terus Berkembang.',
      description:
        'AU Toolkit terus dikembangkan secara bertahap. Kami senantiasa mengerjakan penyempurnaan, fitur baru, dan pengalaman yang lebih baik agar proses kreatifmu semakin nyaman.',
      point1: 'Penyempurnaan kenyamanan penggunaan secara berkala',
      point2: 'Pengembangan alur kerja yang disesuaikan dengan kebutuhan author AU',
    },
    testimonials: {
      trustStat: '1000+',
      trustTitle: 'Dipercaya 1000+ User. Jadi, Giliran Kamu Kapan?',
      trustCta: 'Coba Sekarang',
      headline: 'Dibuat Sesuai Cara Storyteller Berkarya.',
      description:
        'Lihat pengalaman para pengguna yang baru pertama kali mencoba maupun yang rutin membuat visual AU.',
      pauseLabel: 'Jeda testimoni bergerak',
      resumeLabel: 'Lanjutkan testimoni bergerak',
      items: [
        {
          id: 't1',
          name: 'Nadia',
          quote:
            'Aku yang masih pemula dan baru pertama kali pakai aja langsung paham woy! Benar-benar enak banget, nyaman dipakai, dan nggak bikin bingung.',
        },
        {
          id: 't2',
          name: 'Rara',
          quote:
            'Wah gila sih, aku aja baru bikin malam ini langsung jadi buatnya! Biasanya ngedit berjam-jam, sekarang hitungan menit bahkan detik pun langsung jadi dan habis itu langsung aku post.',
        },
        {
          id: 't3',
          name: 'Bima',
          quote:
            'Wah gila sih ini worth it banget dengan harga segini, soalnya nggak ada iklan dan prosesnya cepat. Biasanya aku yang berjam-jam sekarang cuma bermenit-menit doang.',
        },
        {
          id: 't4',
          name: 'Caca',
          quote:
            'Sumpah ini tampilannya cantik-cantik banget, bikin chat WA untuk cerita aku jadi estetik dan rapi banget!',
        },
        {
          id: 't5',
          name: 'Tasya',
          quote:
            'Cocok banget buat yang masih awam soal edit-mengedit. Baru pertama kali pegang aja langsung bisa bikin visual serapi ini, nyaman banget dipakainya.',
        },
        {
          id: 't6',
          name: 'Fajar',
          quote:
            'Ini bagus banget, gampang dipahami, dan mudah dipakai. Prosesnya cepat dan simpel jadi nggak buang-buang waktu lagi pas bikin adegan.',
        },
        {
          id: 't7',
          name: 'Kira',
          quote:
            'Wajib banget pakai web ini! Wah gila pokoknya enak banget, nyaman banget, dan bagus banget buat bikin visual AU tanpa ribet.',
        },
        {
          id: 't8',
          name: 'Dita',
          quote:
            'Awalnya aku bikin visual AU tuh sampai berjam-jam, sekarang cuma menitan doang woi! Bahkan detikan tuh langsung jadi dan hasilnya cantik-cantik banget.',
        },
        {
          id: 't9',
          name: 'Arga',
          quote:
            'Apalagi WA chat-nya aku suka banget, dan fitur-fiturnya yang lain juga membantu banget. Cocok banget buat para author AU!',
        },
      ],
    },
    pricing: {
      headline: 'Buat Visual AU Lebih Cepat dengan Premium.',
      description:
        'Akses ruang kerja Premium AU Toolkit yang bebas iklan dan to the point. Pilih paket lebih panjang agar jauh lebih hemat, mulai dari ~Rp526 per hari.',
      highlightedLabel: 'Paling Hemat · 1 Tahun',
      subscribeButton: 'Berlangganan',
      perMonthSuffix: '/ bulan',
      perDaySuffix: '/ hari',
      totalBilledPrefix: 'Total bayar:',
      basePriceNote: 'Harga normal bulanan',
      promoQuota: {
        label: 'Kuota harga promo batch ini',
        remainingLabel: 'Tersisa 23 dari 100 slot promo',
        filledPercent: 77,
        note: 'Checkout sekarang selagi slot diskon masih tersedia sebelum harga kembali normal.',
      },
      promoCodeInfo: {
        title: 'Punya kode promo?',
        description:
          'Info diskon dan kode promo dibagikan sewaktu-waktu lewat TikTok, Instagram, YouTube, dan Channel WA resmi kami. Follow terus biar nggak ketinggalan!',
        inputPlaceholder: 'Masukkan kode promo',
        applyLabel: 'Pakai',
        clearLabel: 'Hapus',
        emptyError: 'Masukkan kode promo dulu, atau follow sosmed kami untuk info kode terbaru.',
        invalidPrefix: 'Kode “',
        invalidSuffix: '” belum aktif atau tidak ditemukan. Cek & follow akun sosmed serta Channel WA kami untuk info diskon terbaru.',
        appliedPrefix: 'Kode promo “',
        appliedSuffix: '” aktif. Harga di bawah sudah disesuaikan otomatis.',
        afterPromoLabel: 'Setelah kode promo',
        ctaLabel: 'Follow Sosmed untuk Info Diskon',
      },
      plans: [
        {
          id: 'plan-1m',
          name: '1 Bulan',
          price: 'Rp20.000',
          priceValue: 20000,
          months: 1,
          days: 30,
          monthlyPrice: 'Rp20.000',
          perDayPrice: 'Rp667',
          perDayNote: 'Akses fleksibel per bulan',
          duration: '30 Hari',
          description: 'Akses jangka pendek yang fleksibel untuk mencoba Premium pada arc ceritamu saat ini.',
          benefits: [
            'Akses penuh ke alat AU Toolkit Premium',
            'Pengalaman bebas iklan tanpa gangguan',
            'Berbagai format visual media sosial fiksi yang didukung',
            'Pratinjau langsung & ekspor cepat siap upload',
            'Akses pembaruan platform selama masa aktif paket',
          ],
        },
        {
          id: 'plan-6m',
          name: '6 Bulan',
          price: 'Rp108.000',
          priceValue: 108000,
          months: 6,
          days: 180,
          originalPrice: 'Rp120.000',
          monthlyPrice: 'Rp18.000',
          originalMonthlyPrice: 'Rp20.000',
          perDayPrice: 'Rp600',
          perDayNote: 'Hemat Rp12.000 dibanding bulanan',
          discountLabel: 'Diskon 10%',
          savingsText: 'Hemat Rp12.000',
          slotsLeftLabel: 'Sisa 12 slot',
          duration: '180 Hari',
          description: 'Akses stabil untuk proyek AU multi-bab dan pembaruan berkala.',
          benefits: [
            'Akses penuh ke alat AU Toolkit Premium',
            'Pengalaman bebas iklan tanpa gangguan',
            'Berbagai format visual media sosial fiksi yang didukung',
            'Pratinjau langsung & ekspor cepat siap upload',
            'Akses pembaruan platform selama masa aktif paket',
          ],
        },
        {
          id: 'plan-1y',
          name: '1 Tahun',
          price: 'Rp192.000',
          priceValue: 192000,
          months: 12,
          days: 365,
          originalPrice: 'Rp240.000',
          monthlyPrice: 'Rp16.000',
          originalMonthlyPrice: 'Rp20.000',
          perDayPrice: 'Rp526',
          perDayNote: 'Cuma ~Rp526 per hari',
          discountLabel: 'Diskon 20%',
          savingsText: 'Hemat Rp48.000',
          slotsLeftLabel: 'Sisa 11 slot promo',
          duration: '365 Hari',
          isHighlighted: true,
          description: 'Kenyamanan jangka panjang tanpa jeda bagi author AU dan kreator aktif.',
          benefits: [
            'Akses penuh ke alat AU Toolkit Premium',
            'Pengalaman bebas iklan tanpa gangguan',
            'Berbagai format visual media sosial fiksi yang didukung',
            'Pratinjau langsung & ekspor cepat siap upload',
            'Akses pembaruan platform selama masa aktif paket',
          ],
        },
      ],
    },
    faq: {
      headline: 'Daftar Pertanyaan Umum (FAQ)',
      description: 'Semua hal penting mengenai AU Toolkit, durasi akses, dan penggunaan akun.',
      items: [
        {
          id: 'editor-or-ai',
          question: 'Apa itu AU Toolkit?',
          answer:
            'AU Toolkit adalah editor visual untuk percakapan dan konten media sosial fiktif. Selain membuat konten tersebut, tampilannya simpel dengan UI/UX yang sederhana, mudah dipahami, dan pembuatannya hanya dalam hitungan menit bahkan detik.',
        },
        {
          id: 'access-start-date',
          question: 'Kapan masa akses mulai dihitung?',
          answer:
            'Dihitung sejak tanggal pembayaran terverifikasi (bukan dari login pertama): 30 hari (paket 1 bulan), 180 hari (paket 6 bulan), dan 365 hari (paket 1 tahun). Tanggal berakhir dapat dicek setelah akses terverifikasi.',
        },
        {
          id: 'checkout-email',
          question: 'Email apa yang harus dipakai saat checkout?',
          answer:
            'Gunakan email akun Google yang akan dipakai untuk login. Pastikan email yang dipakai saat checkout sudah benar.',
        },
        {
          id: 'multi-device',
          question: 'Bisa dipakai di HP, tablet/iPad, dan PC?',
          answer:
            'Bisa diakses melalui browser menggunakan email pembelian yang sama dengan batas maksimal 4 perangkat, yaitu 2 perangkat mobile (HP, Tab, iPad) dan 2 PC atau tablet.',
        },
        {
          id: 'extend-access',
          question: 'Bagaimana cara memperpanjang akses?',
          answer:
            'Beli kembali paket yang tersedia memakai email yang sama. Sisa hari belum terakumulasi otomatis, sehingga pengguna disarankan memeriksa tanggal berakhir sebelum memperpanjang.',
        },
        {
          id: 'export-quality',
          question: 'Apakah hasil ekspor akan tetap tajam di media sosial?',
          answer:
            'Hasil dapat diunduh dalam format PNG atau JPG, namun tampilan akhir setelah diunggah tetap dipengaruhi oleh kompresi platform media sosial masing-masing.',
        },
        {
          id: 'photo-sync',
          question: 'Apakah foto tersinkron ke perangkat lain?',
          answer:
            'Ya, foto yang sudah diunggah tersimpan di perangkat lain saat kamu login menggunakan akun yang sama.',
        },
      ],
      stillQuestions: {
        title: 'Masih ada pertanyaan?',
        description:
          'Jika masih bingung atau ada yang ingin ditanyakan, bisa langsung klik Bantuan WhatsApp ini.',
        whatsappLabel: 'Bantuan WhatsApp',
        whatsappDisplay: '0895-6223-61584',
        whatsappHref:
          'https://wa.me/62895622361584?text=Halo%20Admin%2C%20saya%20ingin%20bertanya',
      },
    },
    socialCommunity: {
      eyebrow: 'OUR SOCIAL MEDIA',
      headline: 'Follow Ya Biar Nggak Ketinggalan Update Fitur & Tutorial Konten.',
      description:
        'Follow Instagram, TikTok, YouTube, serta Channel WhatsApp resmi AU Toolkit supaya kamu nggak ketinggalan info update fitur terbaru, tutorial bikin konten, dan pengumuman penting.',
      channels: [
        {
          id: 'instagram',
          name: 'Instagram',
          handle: '@autoolkit',
          title: 'Info Update Fitur, Tips & Pengumuman Rilis',
          description:
            'Pantau pengumuman resmi pembaruan fitur, carousel panduan pemakaian, serta tips praktis langsung dari AU Toolkit.',
          perks: [
            'Info resmi update fitur terbaru & pengumuman penting',
            'Carousel tips bikin chat & feed AU makin rapi',
            'Panduan ringkas memaksimalkan tiap format yang tersedia',
          ],
          ctaLabel: 'Follow Instagram',
          href: 'https://www.instagram.com/autoolkit',
        },
        {
          id: 'tiktok',
          name: 'TikTok',
          handle: '@autoolkit',
          title: 'Tutorial Singkat & Sneak Peek Fitur Baru',
          description:
            'Lihat tutorial cepat berdurasi detik-an, trik langsung praktik pakai fitur AU Toolkit, dan bocoran fitur baru yang segera rilis.',
          perks: [
            'Info paling cepat saat ada update fitur atau tema baru',
            'Tutorial singkat pakai fitur AU Toolkit yang gampang diikuti',
            'Trik cepat mengatur chat, feed, dan profil agar makin rapi',
          ],
          ctaLabel: 'Follow TikTok',
          href: 'https://www.tiktok.com/@autoolkit',
        },
        {
          id: 'youtube',
          name: 'YouTube',
          handle: 'AU Toolkit',
          title: 'Tutorial Lengkap & Panduan Pemakaian Fitur',
          description:
            'Tonton tutorial lengkap step-by-step dari awal, bedah fitur terbaru, serta panduan workflow biar bikin konten lebih cepat.',
          perks: [
            'Tutorial lengkap dari pemula sampai lancar pakai semua fitur',
            'Video penjelasan detail setiap ada update fitur besar',
            'Tips alur kerja rapi untuk proyek konten & cerita AU',
          ],
          ctaLabel: 'Subscribe YouTube',
          href: 'https://www.youtube.com/@autoolkit',
        },
      ],
      whatsappChannel: {
        eyebrow: 'CHANNEL WHATSAPP RESMI',
        name: 'Channel WhatsApp',
        title: 'Semua Info & Pengumuman Penting Ada di Channel WA Ini',
        description:
          'Channel WA ini berfungsi untuk semua info seputar AU Toolkit, mulai dari update fitur terbaru, jadwal pembaruan, sampai pengumuman penting. Jadi, jangan lupa untuk follow channel WA ini!',
        ctaLabel: 'Follow Channel WA',
        href: 'https://whatsapp.com/channel/0029VbDYsN28aKvKuncxSU2O',
      },
    },
    finalCta: {
      kicker: 'Dipercaya 1000+ User · Jadi, Giliran Kamu Kapan?',
      headline: 'Edit Lebih Sedikit. Berkarya Lebih Banyak.',
      description:
        'Buat proses pembuatan visual AU kamu menjadi lebih mudah. Kurangi pekerjaan yang berulang dan nikmati lebih banyak waktu untuk bercerita.',
      button: 'Mulai dengan AU Toolkit',
    },
    footer: {
      description:
        'AU Toolkit membantu author AU, kreator chatfic, dan pencerita digital membuat visual media sosial fiksi dengan cara yang lebih simpel, cepat, dan nyaman.',
      navTitle: 'Navigasi',
      legalTitle: 'Legal & Bantuan',
      socialTitle: 'Sosial Media',
      privacy: 'Kebijakan Privasi',
      terms: 'Syarat & Ketentuan',
      support: 'Hubungi Dukungan',
    },
    modal: {
      closeAria: 'Tutup dialog',
      signIn: {
        eyebrow: 'Prototipe Landing Page',
        title: 'Masuk ke AU Toolkit',
        body: 'Situs ini adalah prototipe halaman promosi untuk AU Toolkit. Autentikasi akun berada di aplikasi utama AU Toolkit dan belum terhubung di dalam pratinjau ini.',
        secondaryBtn: 'Lihat Paket Premium',
        primaryBtn: 'Mengerti',
      },
      startCreating: {
        eyebrow: 'Pratinjau AU Toolkit',
        title: 'Siap Mulai Berkarya?',
        body: 'Halaman ini memperkenalkan alur kerja dan paket Premium AU Toolkit. Pada rilis resmi, tombol ini membuka editor AU Toolkit secara langsung agar kamu bisa membuat visual media sosial fiksi dalam satu ruang kerja.',
        secondaryBtn: 'Tutup',
        primaryBtn: 'Lihat Paket Premium',
      },
      subscribe: {
        eyebrow: 'Pratinjau Paket Dipilih',
        titlePrefix: 'AU Toolkit Premium: ',
        promoLabel: 'Kode promo (opsional)',
        promoPlaceholder: 'Masukkan kode dari sosmed kami',
        promoApplyBtn: 'Pakai',
        promoClearBtn: 'Hapus',
        promoEmptyError: 'Masukkan kode promo dulu, atau follow sosmed kami untuk info kode terbaru.',
        promoInvalidPrefix: 'Kode “',
        promoInvalidSuffix: '” belum aktif atau tidak ditemukan. Follow akun sosmed & Channel WA kami untuk info diskon terbaru.',
        promoAppliedPrefix: 'Kode promo “',
        promoAppliedSuffix: '” aktif.',
        promoSocialLink: 'Follow sosmed untuk info diskon terbaru',
        body: 'Ini adalah prototipe halaman promosi. Pembayaran belum terhubung di sini. Pada situs resmi, tombol Berlangganan mengarahkanmu ke halaman checkout resmi AU Toolkit tempat kode promo aktif bisa dipakai.',
        primaryBtn: 'Kembali ke Halaman',
      },
      privacy: {
        title: 'Kebijakan Privasi',
        p1: 'Prototipe landing page ini tidak mengumpulkan kredensial akun pribadi maupun memproses transaksi pembayaran.',
        p2: 'Sebelum mempublikasikan situs resmi AU Toolkit, ganti ringkasan ini dengan kebijakan privasi resmi mengenai data akun, draf cerita tersimpan, analitik, dan catatan pembayaran langganan.',
        primaryBtn: 'Tutup',
      },
      terms: {
        title: 'Syarat & Ketentuan',
        p1: 'AU Toolkit dibuat untuk membantu pembuatan visual media sosial fiksi dalam penulisan kreatif, cerita Alternative Universe (AU), dan proyek chatfic.',
        p2: 'Durasi paket (30, 180, dan 365 hari) serta harga prototipe yang ditampilkan di halaman ini bersifat ilustratif dan perlu diverifikasi terhadap konfigurasi checkout final sebelum peluncuran.',
        primaryBtn: 'Tutup',
      },
      contact: {
        title: 'Hubungi Dukungan',
        intro:
          'Jika masih bingung atau ada yang ingin ditanyakan, hubungi kami melalui Bantuan WhatsApp atau kirim pesan di bawah ini.',
        whatsappLabel: 'Bantuan WhatsApp',
        whatsappDisplay: '0895-6223-61584',
        whatsappHref:
          'https://wa.me/62895622361584?text=Halo%20Admin%2C%20saya%20ingin%20bertanya',
        emailLabel: 'Alamat Email',
        emailPlaceholder: 'kamu@contoh.com',
        messageLabel: 'Pesan',
        messagePlaceholder: 'Ceritakan apa yang bisa kami bantu...',
        emailError: 'Mohon masukkan alamat email yang valid.',
        messageError: 'Mohon tulis pertanyaanmu minimal beberapa kata.',
        cancelBtn: 'Batal',
        submitBtn: 'Kirim Pesan',
        successTitle: 'Pesan Tercatat (Pratinjau Prototipe)',
        successBodyPrefix: 'Terima kasih! Pratinjau formulir ini telah memvalidasi pesanmu untuk ',
        successBodySuffix: '. Hubungkan dengan email dukungan atau helpdesk resmimu sebelum situs dirilis.',
        doneBtn: 'Selesai',
      },
    },
  },
};
