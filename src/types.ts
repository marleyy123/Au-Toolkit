export type PlatformTab =
  | 'twitter'
  | 'twitter-profile'
  | 'instagram-home'
  | 'instagram-search'
  | 'instagram-reels'
  | 'instagram-feed'
  | 'instagram-feed-comments'
  | 'instagram-story'
  | 'instagram-story-reply'
  | 'instagram-story-viewers'
  | 'instagram-profile'
  | 'instagram-own-profile'
  | 'instagram-live'
  | 'instagram-notes'
  | 'instagram-activity'
  | 'instagram-dm-inbox'
  | 'instagram-dm'
  | 'whatsapp-chat'
  | 'whatsapp-chat-list'
  | 'whatsapp-status'
  | 'whatsapp-viewers'
  | 'whatsapp-call'
  | 'whatsapp-video-call'
  | 'tiktok-profile'
  | 'tiktok-feed-live'
  | 'tiktok-live'
  | 'tiktok-fyp'
  | 'tiktok-comments'
  | 'tiktok-dm'
  | 'ios-lockscreen'
  | 'ios-notification'
  | 'push-notification'
  | 'notifications'
  | 'notes'
  | 'line-chat'
  | 'spotify-card'
  | 'spotify-playlist'
  | 'imessage'
  | 'youtube-channel'
  | 'youtube-watch'
  | 'youtube-shorts'
  | 'bereal';

export type PlatformGroup = 'x' | 'instagram' | 'whatsapp' | 'tiktok' | 'ios' | 'line' | 'notes' | 'notifications' | 'spotify' | 'imessage' | 'youtube' | 'bereal';

export type VerifiedType = 'none' | 'blue' | 'gold' | 'gray' | 'ig-blue';

export type TwitterTheme = 'light' | 'dim' | 'dark';
export type InstagramTheme = 'light' | 'dark' | 'sunset-glow' | 'matcha-latte' | 'berry-rush';
export type PreviewTextSize = 'sm' | 'md' | 'lg' | 'xl';

export interface ReplyItem {
  isLocked?: boolean;
  id: string;
  name: string;
  handle: string;
  avatar: string;
  verified: VerifiedType;
  content: string;
  timestamp: string;
  likes: string;
  isLiked?: boolean;
  replyingTo?: string;
  retweets?: string;
  isRetweeted?: boolean;
  bookmarks?: string;
  isBookmarked?: boolean;
}

export interface InstagramComment {
  id: string;
  username: string;
  avatar: string;
  content: string;
  timestamp: string;
  likes: string;
  isLiked?: boolean;
}

export interface InstagramReposter {
  id: string;
  avatar: string;
  username: string;
}

export interface TwitterPostData {
  name: string;
  handle: string;
  avatar: string;
  verified: VerifiedType;
  isLocked?: boolean;
  replyingTo?: string;
  content: string;
  mediaImages: string[];
  showPlayButton?: boolean;
  showQuoteTweet?: boolean;
  quoteTweetName?: string;
  quoteTweetHandle?: string;
  quoteTweetAvatar?: string;
  quoteTweetVerified?: VerifiedType;
  quoteTweetDate?: string;
  quoteTweetContent?: string;
  quoteTweetImages?: string[];
  quoteTweetShowPlayButton?: boolean;
  time: string;
  date: string;
  clientApp: string;
  retweets: string;
  quotes: string;
  likes: string;
  bookmarks: string;
  views: string;
  isLikedByMe: boolean;
  isRetweetedByMe: boolean;
  isBookmarkedByMe: boolean;
  isSavedByMe?: boolean;
  theme: TwitterTheme;
  showMetrics: boolean;
  replies: ReplyItem[];
  aspectRatio?: '1:1' | '4:5' | '9:16' | 'auto';
  showReplyThreadLine?: boolean;
  previewTextSize?: PreviewTextSize;
  textScale?: number;
}

export interface TwitterProfileData {
  name: string;
  handle: string;
  avatar: string;
  banner: string;
  verified: VerifiedType;
  isLocked?: boolean;
  bio: string;
  location: string;
  website: string;
  joinedDate: string;
  followingCount: string;
  followersCount: string;
  postsCount: string;
  isFollowing: boolean;
  activeTab: 'posts' | 'replies' | 'highlights' | 'media' | 'likes';
  theme: TwitterTheme;
  textScale?: number;
  showTopBar?: boolean;
  showProfileTabs?: boolean;
  showPinnedPostName?: boolean;
  pinnedPost?: {
    content: string;
    time: string;
    likes: string;
    retweets: string;
    replies: string;
    views: string;
    image?: string;
  };
}

export interface InstagramFeedData {
  username: string;
  avatar: string;
  hasStoryRing: boolean;
  location?: string;
  audioTrack?: string;
  showLocation?: boolean;
  locationText?: string;
  showMusic?: boolean;
  musicText?: string;
  subtitleMode?: 'none' | 'location' | 'music';
  verified: VerifiedType;
  isPrivate: boolean;
  mediaImages: string[];
  aspectRatio: '1:1' | '4:5' | '9:16' | '16:9';
  likesCount: string;
  likedByUsername?: string;
  caption: string;
  commentsCount: string;
  timestamp: string;
  isLikedByMe: boolean;
  isSavedByMe: boolean;
  theme: InstagramTheme;
  comments: InstagramComment[];
  showRepost?: boolean;
  repostCount?: string;
  showRepostCount?: boolean;
  showRepostBubbleNotes?: boolean;
  reposters?: InstagramReposter[];
  previewTextSize?: PreviewTextSize;
  textScale?: number;
}

export interface InstagramFeedCommentReply {
  id: string;
  username: string;
  avatar: string;
  verified?: VerifiedType;
  content: string;
  timestamp: string;
  likes: string;
  isLiked?: boolean;
  isAuthor?: boolean;
}

export interface InstagramFeedCommentItem {
  id: string;
  username: string;
  avatar: string;
  verified?: VerifiedType;
  content: string;
  timestamp: string;
  likes: string;
  isLiked?: boolean;
  isAuthor?: boolean;
  isPinned?: boolean;
  replies?: InstagramFeedCommentReply[];
  showReplies?: boolean;
}

export interface InstagramFeedCommentsData {
  theme: InstagramTheme;
  postImage?: string;
  showPostImage?: boolean;
  postAuthorUsername?: string;
  postAuthorAvatar?: string;
  postAuthorVerified?: VerifiedType;
  postCaption?: string;
  postTimeAgo?: string;
  showPostCaptionHeader?: boolean;
  userAvatar?: string;
  userUsername?: string;
  headerTitle?: string;
  sortFilter?: string;
  commentsCount?: string;
  comments: InstagramFeedCommentItem[];
  inputPlaceholder?: string;
  quickReactions?: string[];
  aspectRatio?: '9:16' | '4:5' | '1:1';
  textScale?: number;
}

export interface InstagramStorySticker {
  id: string;
  type: 'text' | 'location' | 'music' | 'mention' | 'question' | 'poll';
  text?: string;
  subtext?: string;
  bgColor?: string;
  textColor?: string;
  positionX: number; // percentage 0-100
  positionY: number; // percentage 0-100
  fontSize?: number;
}

export interface InstagramStoryData {
  username: string;
  avatar: string;
  timeAgo: string;
  verified: VerifiedType;
  mediaImage: string;
  bgGradient: string;
  stickers: InstagramStorySticker[];
  showReplyBar: boolean;
  storyCount?: number;
  activeStoryIndex?: number;
  activeStoryProgress?: number; // percentage 0-100
  isCloseFriends?: boolean;
  musicTitle?: string;
  musicArtist?: string;
  musicStyle?: 'pill' | 'card' | 'lyrics' | 'minimal';
  musicCover?: string;
  musicLyrics?: string;
  showMusicSticker?: boolean;
  musicCardBg?: string;
  musicPosX?: number;
  musicPosY?: number;
  musicScale?: number;
  textScale?: number;
  showCommentOverlay?: boolean;
  commentOverlayText?: string;
  commentOverlayAvatars?: string[];
  commentOverlayBubbleColor?: 'dark' | 'light';
  theme: InstagramTheme;
  // Story Reply Mode fields
  isStoryReplyMode?: boolean;
  replyMessageText?: string;
  showQuickReactions?: boolean;
  showKeyboard?: boolean;
  keyboardTheme?: 'dark' | 'light';
  emojis?: string[];
  // Repost Story Mode fields
  isRepost?: boolean;
  repostUsername?: string;
  repostTimeAgo?: string;
  repostAvatar?: string;
  repostVerified?: VerifiedType;
  repostMedia?: string;
  repostBgColor?: string;
  repostSizePercent?: number;
  repostCornerRadius?: number;
  // Question Box / Text Box Sticker fields
  showQuestionBox?: boolean;
  questionBoxMode?: 'ask' | 'answer';
  showQuestionBoxAvatar?: boolean;
  questionBoxAvatar?: string;
  questionBoxPrompt?: string;
  questionBoxResponseText?: string;
  questionBoxPlaceholder?: string;
  questionBoxBgColor?: string;
  questionBoxTheme?: 'white' | 'dark' | 'blue' | 'purple' | 'pink' | 'custom';
  questionBoxX?: number;
  questionBoxY?: number;
  questionBoxScale?: number;
  questionBoxAnswerBgColor?: string;
  questionBoxAnswerUser?: string;
  questionBoxAnswerText?: string;
}

export interface InstagramHighlight {
  id: string;
  title: string;
  image: string;
}

export interface InstagramGridPost {
  id: string;
  image: string;
  isPinned?: boolean;
  isCarousel?: boolean;
  isVideo?: boolean;
  showViewers?: boolean;
  viewersCount?: string;
}

export interface InstagramOwnProfileData {
  theme: InstagramTheme;
  statusBarTime?: string;
  showStatusBar?: boolean;
  // Header
  username: string;
  showNotificationDot?: boolean;
  showDropdownArrow?: boolean;
  showCreateButton?: boolean;
  showThreadsIcon?: boolean;
  showMenuButton?: boolean;
  isPrivate?: boolean;
  // Profile Information
  name: string;
  avatar: string;
  hasStoryRing?: boolean;
  showAddAvatarBadge?: boolean;
  verified: VerifiedType;
  postsCount: string;
  followersCount: string;
  followingCount: string;
  bio: string;
  website?: string;
  // Notes on Profile Picture
  showNotes?: boolean;
  notesText?: string;
  notesBgColor?: string;
  notesTextColor?: string;
  // Music
  showMusic?: boolean;
  musicTitle?: string;
  musicArtist?: string;
  musicStyle?: 'pill' | 'card' | 'lyrics' | 'minimal';
  musicCover?: string;
  musicLyrics?: string;
  textScale?: number;
  // Professional Dashboard
  showDashboard?: boolean;
  dashboardTitle?: string;
  dashboardViews?: string;
  dashboardGrowth?: string;
  // Action Buttons
  showEditProfile?: boolean;
  editProfileText?: string;
  showShareProfile?: boolean;
  shareProfileText?: string;
  showAddPerson?: boolean;
  // Story Highlights
  showHighlights?: boolean;
  highlights: InstagramHighlight[];
  showNewHighlightButton?: boolean;
  // Post Grid
  activeTab?: 'grid' | 'reels' | 'tagged';
  gridAspectRatio?: '4:5' | '1:1';
  gridPosts: InstagramGridPost[];
  reelsPosts?: InstagramGridPost[];
  taggedPosts?: InstagramGridPost[];
  // Bottom Navigation
  showBottomNav?: boolean;
  bottomNavActiveTab?: 'home' | 'reels' | 'dm' | 'search' | 'profile';
}

export interface InstagramProfileData {
  username: string;
  name: string;
  avatar: string;
  verified: VerifiedType;
  postsCount: string;
  followersCount: string;
  followingCount: string;
  bio: string;
  website: string;
  showThreadsBadge: boolean;
  threadsHandle?: string;
  showMusicBadge: boolean;
  musicTitle?: string;
  musicArtist?: string;
  musicStyle?: 'pill' | 'card' | 'lyrics' | 'minimal';
  musicCover?: string;
  musicLyrics?: string;
  textScale?: number;
  showMutualFriends: boolean;
  mutualFriendsText?: string;
  mutualFriendsAvatars?: string[];
  followButtonText: string;
  messageButtonText: string;
  isFollowing: boolean;
  highlights: InstagramHighlight[];
  showHighlights?: boolean;
  gridPosts: InstagramGridPost[];
  showReelsTab: boolean;
  showVideoTab?: boolean;
  isPrivate?: boolean;
  theme: InstagramTheme;
}

export interface AUFolder {
  id: string;
  name: string;
  data: any;
  order?: number;
  updatedAt?: string;
  parentId?: string;
  isSubFolder?: boolean;
  handle?: string;
  avatar?: string;
  verified?: VerifiedType;
  profileData?: any;
}

export interface CharacterPreset {
  id: string;
  name: string;
  order?: number;
  updatedAt?: string;
  parentId?: string;
  isSubFolder?: boolean;
  handle?: string;
  avatar?: string;
  verified?: VerifiedType;
  profileData?: any;
  data?: any;
}

export interface InstagramLiveComment {
  id: string;
  type?: 'comment' | 'join';
  username: string;
  avatar?: string;
  content?: string;
}

export interface InstagramLiveData {
  username: string;
  avatar: string;
  verified: VerifiedType;
  viewerCount: string;
  mediaImage?: string;
  isAutoEmojiEnabled?: boolean;
  comments: InstagramLiveComment[];
  theme: InstagramTheme;
  textScale?: number;
}

export interface InstagramNoteItem {
  id: string;
  text: string;
  songTitle?: string;
  artistName?: string;
  avatarUrl: string;
  username: string;
  isYourNote: boolean;
  isOnline: boolean;
  showLocationOff?: boolean;
}

export interface InstagramNotesData {
  theme: InstagramTheme;
  notes: InstagramNoteItem[];
  username?: string;
  avatar?: string;
  profileName?: string;
  profileUsername?: string;
  textScale?: number;
}

export interface InstagramStoryReplyData {
  username?: string;
  avatarUrl?: string;
  timeAgo?: string;
  storyImageUrl?: string;
  storyImage?: string;
  backgroundImage?: string;
  bgImage?: string;
  subLabel?: string;
  messageText?: string;
  theme?: 'dark' | 'light';
  showKeyboard?: boolean;
  showQuickReactions?: boolean;
  emojis?: string[];
  timeString?: string;
  storySegmentsCount?: number;
  activeSegmentIndex?: number;
  activeSegmentProgress?: number;
  textScale?: number;
}

export interface WhatsAppPollOption {
  id: string;
  text: string;
  votes: number;
  isVoted?: boolean;
}

export interface WhatsAppChatMessage {
  id: string;
  sender: 'incoming' | 'outgoing' | 'me' | 'other' | 'system';
  type?:
    | 'text'
    | 'image'
    | 'gif'
    | 'sticker'
    | 'voice_call'
    | 'video_call'
    | 'missed_voice_call'
    | 'missed_video_call'
    | 'date_divider'
    | 'divider'
    | 'unread_divider'
    | 'system'
    | 'recalled'
    | 'voice_note'
    | 'contact'
    | 'view_once'
    | 'location'
    | 'typing'
    | 'document'
    | 'poll';
  sharedContactName?: string;
  sharedContactPhone?: string;
  sharedContactAvatar?: string;
  sharedContactType?: 'registered' | 'unregistered';
  showSharedContactAvatar?: boolean;
  voiceDuration?: string;
  voiceProgress?: number;
  voiceWaveformBars?: number[];
  voiceAvatar?: string;
  isVoicePlayed?: boolean;
  isVoicePlaying?: boolean;
  voiceSpeed?: '1x' | '1.5x' | '2x';
  text?: string;
  reaction?: string;
  reactionEmoji?: string;
  caption?: string;
  imageUrl?: string;
  imageUrls?: string[];
  photoWidth?: number;
  imageSize?: number;
  extraPhotosText?: string;
  stickerUrl?: string;
  time: string;
  isRead?: boolean;
  status?: 'sent' | 'delivered' | 'read' | 'recalled';
  isRecalled?: boolean;
  isForwarded?: boolean;
  isForwardedManyTimes?: boolean;
  deletedForMe?: boolean;
  isStarred?: boolean;
  isPinned?: boolean;
  locationName?: string;
  locationAddress?: string;
  locationType?: 'pinned' | 'live';
  locationUntil?: string;
  locationAvatar?: string;
  videoDuration?: string;
  viewOnceOpened?: boolean;
  viewOnceMediaType?: 'photo' | 'video';
  fileName?: string;
  fileSize?: string;
  filePageCount?: string;
  fileExtension?: string;
  pollQuestion?: string;
  pollAllowMultiple?: boolean;
  pollOptions?: WhatsAppPollOption[];
  senderName?: string;
  senderAvatar?: string;
  showSenderName?: boolean;
  senderColor?: string;
  senderNameMode?: 'inherit' | 'on' | 'off';
  showReplyQuote?: boolean;
  replyToMessageId?: string;
  replyToText?: string;
  replyToSender?: string;
  replyBarColor?: string;
  replySenderColor?: string;
  replyType?: 'message' | 'status';
  statusReplyName?: string;
  statusReplyCaption?: string;
  statusReplyImage?: string;
  showMediaIndicator?: boolean;
  unreadDividerStyle?: 'pill' | 'banner';
  unreadDividerBgColor?: string;
  unreadDividerTextColor?: string;
  unreadDividerBorderColor?: string;
  unreadDividerGap?: number;
  unreadDividerPadding?: number;
  dateDividerGap?: number;
  systemAction?: 'blocked' | 'unblocked' | 'encrypted' | 'custom';
  systemGap?: number;
}

export interface WhatsAppChatData {
  contactName: string;
  contactAvatar: string;
  isGroupChat?: boolean;
  groupParticipants?: string;
  groupSenderNameMode?: 'auto' | 'on' | 'off';
  isOnline?: boolean;
  showContactStatus?: boolean;
  statusText?: string;
  dateDivider?: string;
  showUnreadDivider?: boolean;
  unreadDividerText?: string;
  unreadDividerStyle?: 'pill' | 'banner';
  unreadDividerBgColor?: string;
  unreadDividerTextColor?: string;
  unreadDividerBorderColor?: string;
  unreadDividerGap?: number;
  unreadDividerPadding?: number;
  showHeader?: boolean;
  showInputBar?: boolean;
  inputText?: string;
  draftSide?: 'incoming' | 'outgoing';
  draftTime?: string;
  draftSenderName?: string;
  aspectRatio?: '1:1' | '4:5' | '9:16';
  deviceMode?: 'ios' | 'android';
  theme: 'light' | 'dark';
  chatWallpaper?: string;
  sameSenderGap?: number;
  differentSenderGap?: number;
  dateDividerGap?: number;
  bubbleRoundness?: number;
  showBubbleTail?: boolean;
  bubbleWidthPercent?: number;
  bubbleMaxWidth?: number;
  messageFontSize?: number;
  messageTextSize?: number;
  imageSize?: number;
  useCustomColors?: boolean;
  activeThemePreset?: string;
  barBgColor?: string;
  headerBgColor?: string;
  headerTextColor?: string;
  inputBgColor?: string;
  cameraBgColor?: string;
  cameraIconColor?: string;
  chatBgColor?: string;
  senderBubbleColor?: string;
  receiverBubbleColor?: string;
  mainTextColor?: string;
  secondaryTextColor?: string;
  timestampColor?: string;
  iconColor?: string;
  missedCallCircleBg?: string;
  showDoodlePattern?: boolean;
  autoTimeMode?: 'smart' | 'step_1' | 'same';
  autoTimeStep?: number;
  messages: WhatsAppChatMessage[];
}

export interface WhatsAppStatusData {
  contactName: string;
  contactAvatar: string;
  timestamp: string; // e.g. "Today, 10:45"
  contentType: 'image' | 'text';
  mediaImage?: string;
  statusText?: string;
  textBgColor?: string;
  textColor?: string;
  textStatusFont?: string;
  fontStyle?: 'default' | 'inter' | 'montserrat' | 'poppins' | 'playfair' | 'cinzel' | 'caveat' | 'oswald' | 'serif' | 'sans' | 'script' | 'bold' | 'custom' | string;
  fontWeight?: 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold' | '300' | '400' | '600' | '700' | '800' | string;
  customFontName?: string;
  customFontUrl?: string;
  fontSize?: number; // e.g. 24, 28
  lineHeight?: number; // e.g. 1.4
  captionText?: string;
  theme?: 'dark' | 'light';
  aspectRatio?: '9:16' | '4:5' | '1:1';
  progressSegmentsCount?: number;
  activeSegmentIndex?: number;
  activeSegmentProgress?: number;
  showReply?: boolean;
  showViewCount?: boolean;
  showReplyBar?: boolean;
  replyPlaceholder?: string;
  viewCount?: string;
}

export interface WhatsAppViewerItem {
  id: string;
  name: string;
  avatar: string;
  time: string; // e.g. "Today, 14:22"
  isLiked?: boolean; // WhatsApp green heart reaction badge (outlined)
  hasRing?: boolean; // WhatsApp green status ring around avatar
}

export interface WhatsAppViewersData {
  contactName?: string; // e.g. "My Status"
  contactAvatar?: string;
  timestamp?: string; // e.g. "2 dtk" or "Baru saja"
  contentType?: 'image' | 'text';
  mediaImage?: string;
  statusText?: string;
  textBgColor?: string;
  textColor?: string;
  fontStyle?: string;
  fontWeight?: string;
  customFontName?: string;
  customFontUrl?: string;
  fontSize?: number;
  lineHeight?: number;
  captionText?: string;
  viewCount: string; // e.g. "0" or "14"
  viewedByLabel?: string; // e.g. "Dilihat oleh"
  emptyStateText?: string; // e.g. "Belum ada tayangan"
  showInstagramIcon?: boolean;
  showAndroidNavBar?: boolean;
  progressSegmentsCount?: number;
  activeSegmentIndex?: number;
  activeSegmentProgress?: number;
  statusThumbnail?: string;
  statusTextSnippet?: string;
  viewers: WhatsAppViewerItem[];
  theme?: 'dark' | 'light';
  aspectRatio?: '9:16' | '4:5' | '1:1';
}

export interface WhatsAppCallData {
  contactName: string;
  contactAvatar: string;
  callDuration: string;
  callStatusText?: string;
  callWallpaper?: string;
  aspectRatio?: '1:1' | '4:5' | '9:16';
  theme?: 'light' | 'dark';
  isSpeakerActive?: boolean;
  isMuted?: boolean;
  isVideoActive?: boolean;
}

export interface WhatsAppChatListItem {
  id: string;
  name: string;
  avatar: string;
  isGroup?: boolean;
  lastSenderName?: string;
  lastMessage: string;
  messageStatus?: 'none' | 'sent' | 'delivered' | 'read';
  isIncoming?: boolean;
  timestamp?: string;
  time?: string;
  unreadCount?: number;
  isPinned?: boolean;
  isFavorite?: boolean;
  isMuted?: boolean;
  isRead?: boolean;
  isTyping?: boolean;
  hasStatus?: boolean;
  statusCount?: number;
  statusImage?: string;
  statusCaption?: string;
}

export interface WhatsAppChatListData {
  pageTitle?: string;
  headerTitle?: string;
  searchPlaceholder?: string;
  activeFilter?: 'all' | 'unread' | 'favorites' | 'groups';
  unreadFilterOverride?: string;
  groupsFilterOverride?: string;
  userAvatar?: string;
  callsBadgeCount?: string;
  chatsBadgeCount?: string;
  activeBottomTab?: 'updates' | 'calls' | 'communities' | 'chats' | 'you';
  chats: WhatsAppChatListItem[];
  selectedChatId?: string;
  theme?: 'light' | 'dark';
  useCustomColors?: boolean;
  activeThemePreset?: string;
  chatBgColor?: string;
  headerBgColor?: string;
  headerTextColor?: string;
  inputBgColor?: string;
  cameraBgColor?: string;
  cameraIconColor?: string;
  iconColor?: string;
  mainTextColor?: string;
  secondaryTextColor?: string;
  timestampColor?: string;
  cardWidth?: number;
}

export interface TikTokGridVideo {
  id: string;
  thumbnail: string;
  views: string;
  isPinned?: boolean;
}

export interface TikTokHighlight {
  id: string;
  image: string;
  title: string;
}

export interface TikTokProfileData {
  profileName: string;
  handle: string;
  avatarUrl: string;
  followingCount: string;
  followersCount: string;
  likesCount: string;
  bio: string;
  linkUrl: string;
  isVerified?: boolean;
  showOrders?: boolean;
  showQnA?: boolean;
  showStoryRing?: boolean;
  isFollowing?: boolean;
  showHighlights?: boolean;
  highlights?: TikTokHighlight[];
  activeTab?: 'grid' | 'shop' | 'repost' | 'private' | 'saved' | 'hidden';
  videos: TikTokGridVideo[];
  theme?: 'light' | 'dark';
}

export interface TikTokFeedLiveData {
  liveImage: string;
  avatarUrl: string;
  username: string;
  caption: string;
  isVerified?: boolean;
  locationText?: string;
  activeNavTab?: 'following' | 'foryou' | 'friends' | 'location' | 'stem' | 'live';
  unreadInboxCount?: string;
  theme?: 'dark' | 'light';
}

export interface TikTokFypData {
  mediaImage: string;
  avatarUrl: string;
  username: string;
  displayName?: string;
  isVerified?: boolean;
  postTime?: string;
  caption: string;
  soundName?: string;
  soundAuthor?: string;
  soundCover?: string;
  locationText?: string;
  activeNavTab?: 'following' | 'foryou' | 'friends' | 'location';
  
  // Engagement counts & states
  likesCount: string;
  isLiked?: boolean;
  commentsCount: string;
  bookmarksCount: string;
  isBookmarked?: boolean;
  sharesCount: string;
  isFollowed?: boolean;

  // Repost Status ("Memposting Ulang")
  showReposted?: boolean;
  repostedByText?: string;
  repostedByAvatar?: string;

  unreadInboxCount?: string;
  theme?: 'dark' | 'light';
}

export interface InstagramStoryViewerItem {
  id: string;
  username: string;
  avatar: string;
  likedStory?: boolean;
}

export interface InstagramStoryViewersData {
  storyImage: string;
  storyImages?: string[];
  activeSlideIndex?: number;
  viewerCount: string;
  viewers: InstagramStoryViewerItem[];
  theme?: 'dark' | 'light';
  textScale?: number;
}

export type LockscreenAppType = 'whatsapp' | 'instagram' | 'twitter';

export interface LockscreenNotificationMessage {
  id: string;
  senderName: string;
  messageText: string;
  timeAgo?: string;
  avatarUrl?: string;
  appType?: LockscreenAppType;
}

export interface IOSLockscreenData {
  appType: LockscreenAppType;
  lockscreenTime: string;
  lockscreenDate: string;
  wallpaperImage?: string;
  showWallpaper?: boolean;
  theme?: 'dark' | 'light';
  groupHeaderTitle?: string;
  groupHeaderTime?: string;
  senderName: string;
  messageText: string;
  timeAgo: string;
  avatarUrl: string;
  secondaryMessageText?: string;
  showSecondaryMessage?: boolean;
  aspectRatio?: '9:16' | '4:5' | '1:1';
  notificationList?: LockscreenNotificationMessage[];
}

export type InstagramActivityNotificationType = 'follow' | 'follow_request' | 'mention' | 'like' | 'comment';

export interface InstagramActivityNotification {
  id: string;
  type: InstagramActivityNotificationType;
  username: string;
  avatarUrl: string;
  hasStory?: boolean;
  actionText: string;
  timestamp: string;
  section?: string;
  buttonText?: string;
  secondarySubtext?: string;
  isFollowing?: boolean;
  postThumbnail?: string;
}

export interface InstagramActivityData {
  theme?: 'dark' | 'light';
  aspectRatio?: '1:1' | '4:5' | '9:16';
  showFollowRequests?: boolean;
  followRequestsSubtext?: string;
  followRequestsAvatars?: string[];
  followRequestsUnread?: boolean;
  userAvatar?: string;
  notifications: InstagramActivityNotification[];
  textScale?: number;
}

export type OutgoingColorPreset = 'blue-purple' | 'pink-orange' | 'solid-blue' | 'solid-gray' | 'custom';

export interface InstagramDMMessage {
  id: string;
  sender: 'incoming' | 'outgoing' | 'system';
  type?:
    | 'text'
    | 'image'
    | 'gif'
    | 'sticker'
    | 'voice_note'
    | 'call'
    | 'video_call'
    | 'missed_call'
    | 'missed_video_call'
    | 'deleted'
    | 'view_once'
    | 'document'
    | 'location'
    | 'typing'
    | 'system';
  senderName?: string;
  senderAvatar?: string;
  senderColor?: string;
  senderNameMode?: 'inherit' | 'on' | 'off';
  text?: string;
  imageUrl?: string;
  stickerUrl?: string;
  voiceDuration?: string;
  viewOnceOpened?: boolean;
  fileName?: string;
  fileSize?: string;
  fileExtension?: string;
  locationName?: string;
  locationAddress?: string;
  locationType?: 'pinned' | 'live';
  locationUntil?: string;
  locationAvatar?: string;
  photoStack?: string[];
  photoCount?: number;
  time?: string;
  isLiked?: boolean;
  reaction?: string;
  reactionEmoji?: string;
  showSeen?: boolean;
  seenText?: string;
  showReplyQuote?: boolean;
  replyToMessageId?: string;
  replyToText?: string;
  replyToSender?: string;
  replyBarColor?: string;
  replySenderColor?: string;
  isStoryReply?: boolean;
  storyReplyImageUrl?: string;
  isStoryLike?: boolean;
  storyLikeImageUrl?: string;
  isNoteReply?: boolean;
  noteText?: string;
  noteSongTitle?: string;
  noteArtistName?: string;
  noteOwnerName?: string;
  noteOwnerAvatar?: string;
  isSystemMessage?: boolean;
  isThemeChange?: boolean;
  themeName?: string;
  isRecalled?: boolean;
}

export interface InstagramDMData {
  username: string;
  name?: string;
  avatar: string;
  groupAvatars?: string[];
  groupAvatarLayout?: 'double' | 'single';
  groupSenderNameMode?: 'auto' | 'on' | 'off';
  verified?: VerifiedType;
  isActiveNow?: boolean;
  activeStatusText?: string;
  theme?: InstagramTheme;
  activeThemePreset?: string;
  activeThemeName?: string;
  customWallpaper?: string;
  outgoingColorMode?: OutgoingColorPreset;
  customStartColor?: string;
  customEndColor?: string;
  aspectRatio?: '1:1' | '4:5' | '9:16';
  isGroupChat?: boolean;
  groupMembers?: string;
  sameSenderGap?: number;
  differentSenderGap?: number;
  bubbleRoundness?: number;
  photoSize?: number;
  textScale?: number;
  useCustomTheme?: boolean;
  customHeaderBg?: string;
  customHeaderTextColor?: string;
  customBgColor?: string;
  customIncomingBg?: string;
  customOutgoingBg?: string;
  customIconColor?: string;
  customCameraBg?: string;
  customCameraIconColor?: string;
  customTextColor?: string;
  customSecondaryTextColor?: string;
  customPillBg?: string;
  containerCornerStyle?: 'sharp' | 'rounded' | 'semi-rounded';
  showTimestamps?: boolean;
  showProfileCard?: boolean;
  showMessageRequestPrompt?: boolean;
  showSeenStatus?: boolean;
  seenText?: string;
  profileSubtitle?: string;
  followersCount?: string;
  postsCount?: string;
  isProfileSaved?: boolean;
  saveProfileBtnText?: string;
  bottomInputText?: string;
  draftSide?: 'incoming' | 'outgoing';
  draftTime?: string;
  draftSenderName?: string;
  messages: InstagramDMMessage[];
}

export type LineMessageType =
  | 'text'
  | 'image'
  | 'gif'
  | 'sticker'
  | 'voice_note'
  | 'voice_call'
  | 'video_call'
  | 'missed_voice_call'
  | 'missed_video_call'
  | 'recalled'
  | 'view_once'
  | 'location'
  | 'typing'
  | 'system'
  | 'date_divider'
  | 'document';

export interface LineChatMessage {
  id: string;
  sender: 'incoming' | 'outgoing' | 'system';
  type?: LineMessageType;
  text?: string;
  imageUrl?: string;
  stickerUrl?: string;
  time: string;
  isRead?: boolean;
  readText?: string;
  senderName?: string;
  senderAvatar?: string;
  senderColor?: string;
  senderNameMode?: 'inherit' | 'on' | 'off';
  bubbleColorOverride?: string;
  textColorOverride?: string;
  isRecalled?: boolean;
  reactionEmoji?: string;
  showReplyQuote?: boolean;
  replyToText?: string;
  replyToSender?: string;
  voiceDuration?: string;
  locationName?: string;
  locationAddress?: string;
  locationType?: 'pinned' | 'live';
  locationUntil?: string;
  locationAvatar?: string;
  viewOnceOpened?: boolean;
  fileName?: string;
  fileSize?: string;
  fileExtension?: string;
  imageSize?: number;
}

export type LineThemePreset =
  | 'classic-sky'
  | 'soft-sage'
  | 'yellow-green'
  | 'wine'
  | 'soft-red'
  | 'peach-cream'
  | 'pastel-pink'
  | 'pastel-purple'
  | 'pastel-blue'
  | 'blue-gutter'
  | 'dark'
  | 'custom';

export interface LineChatData {
  contactName: string;
  contactAvatar: string;
  timeBarTime: string;
  batteryLevel?: number;
  showStatusBar?: boolean;
  headerBgStyle?: 'light-gray' | 'glass' | 'wallpaper' | 'custom';
  headerCustomBgColor?: string;
  headerTextColor?: string;
  theme?: 'light' | 'dark';
  themePreset?: LineThemePreset | string;
  showPhoneIcon?: boolean;
  chatWallpaperType?: 'default-sky' | 'solid-color' | 'custom-image';
  chatWallpaperColor?: string;
  chatWallpaperUrl?: string;
  useCustomColors?: boolean;
  senderBubbleColor?: string;
  receiverBubbleColor?: string;
  senderTextColor?: string;
  receiverTextColor?: string;
  timestampColor?: string;
  actionIconsColor?: string;
  readTextLabel?: string;
  showReadStatus?: boolean;
  showHeader?: boolean;
  showInputBar?: boolean;
  inputText?: string;
  inputPlaceholder?: string;
  plusButtonColor?: string;
  bottomBarBgColor?: string;
  inputBgColor?: string;
  inputBorderColor?: string;
  inputTextColor?: string;
  aspectRatio?: '1:1' | '4:5' | '9:16';
  sameSenderGap?: number;
  differentSenderGap?: number;
  bubbleRoundness?: number;
  imageSize?: number;
  messageTextSize?: number;
  bubbleMaxWidth?: number;
  showAvatarOnEveryMessage?: boolean;
  isGroupChat?: boolean;
  groupParticipants?: string;
  groupAvatarLayout?: 'single' | 'double';
  groupAvatars?: string[];
  groupMemberCount?: string;
  groupSenderNameMode?: 'auto' | 'on' | 'off';
  showGroupParticipantsSubtitle?: boolean;
  autoTimeMode?: 'smart' | 'step_1' | 'same';
  autoTimeStep?: number;
  isMirrored?: boolean;
  messages: LineChatMessage[];
}

export type NotesTheme =
  | 'yellow-pad'
  | 'clean-white'
  | 'dark-oled'
  | 'cream-paper'
  | 'lavender'
  | 'sage-mint'
  | 'peach-blush'
  | 'grid-ruled'
  | 'custom';

export type NotesImageLayout = 'wrap-right' | 'wrap-left' | 'top' | 'bottom' | 'free';

export interface NotesImageItem {
  id: string;
  url: string;
  x: number; // Position X in px relative to 380px container
  y: number; // Position Y in px relative to container
  width: number; // Width in px (e.g. 60 - 360)
  height?: number; // Optional height in px
  rotation?: number; // Rotation in degrees (-45 to 45)
  hasOutline?: boolean; // Outline toggle
  outlineWidth?: number; // Outline thickness in px (1 - 24)
  outlineColor?: string; // Outline hex color
  borderRadius?: number; // Border radius in px (0 - 50)
  shadow?: boolean; // Drop shadow
  layout?: NotesImageLayout;
}

export interface NotesData {
  title: string;
  bodyText: string;
  folderName?: string;
  dateString?: string;
  theme: NotesTheme;
  customBgColor?: string;
  customTextColor?: string;
  customAccentColor?: string;
  fontStyle?: string;
  fontWeight?: string;
  customFontName?: string;
  customFontUrl?: string;
  fontSize?: number; // e.g. 15, 16, 17, 18
  lineHeight?: number; // e.g. 1.6
  textAlign?: 'left' | 'center' | 'right';
  showFolder?: boolean;
  showDate?: boolean;
  showWordCount?: boolean;
  showChecklistBulbs?: boolean;
  showIosHeader?: boolean;
  aspectRatio?: '9:16' | '4:5' | '1:1' | 'auto';
  paperTextureStyle?: 'plain' | 'ruled-lines' | 'grid-pattern' | 'yellow-lines';
  // Image handling & customization in Notes
  images?: NotesImageItem[];
  imageUrl?: string;
  imageX?: number;
  imageY?: number;
  imageWidth?: number;
  imageHeight?: number;
  imageHasOutline?: boolean;
  imageOutlineWidth?: number;
  imageOutlineColor?: string;
  imageBorderRadius?: number;
  imageRotation?: number;
  imageLayout?: NotesImageLayout;
  imageSpacing?: number;
}

export type NotificationAppPlatform = 'whatsapp' | 'instagram' | 'tiktok' | 'x' | 'line' | 'messages' | 'telegram' | 'music';

export type NotificationThemePreset = 'glass-light' | 'glass-dark' | 'solid-white' | 'solid-dark' | 'custom';

export interface NotificationItem {
  id: string;
  appName?: string;
  showAppName?: boolean;
  platform: NotificationAppPlatform;
  avatarMode?: 'photo' | 'app-icon';
  iconPlatform?: NotificationAppPlatform;
  senderName: string;
  messageText: string;
  timestamp: string;
  avatarUrl: string;
}

export interface PushNotificationData {
  notificationMode?: 'banner' | 'music';
  showMusicPlayer?: boolean;
  musicTitle?: string;
  musicArtist?: string;
  musicAlbumCoverUrl?: string;
  musicCover?: string;
  musicCurrentTime?: string;
  musicRemainingTime?: string;
  musicProgressPercent?: number;
  musicIsPlaying?: boolean;
  musicShowWaveform?: boolean;
  musicWaveformColor?: string;
  musicCardTheme?: 'dark' | 'light';
  musicShowBannerBelow?: boolean;
  senderName: string;
  messageText: string;
  timestamp: string; // e.g. "now", "10:03", "2m ago"
  avatarUrl: string;
  platform: NotificationAppPlatform;
  appName?: string;
  showAppName?: boolean;
  avatarMode?: 'photo' | 'app-icon';
  iconPlatform?: NotificationAppPlatform;
  theme?: NotificationThemePreset;
  customBgColor?: string;
  customTextColor?: string;
  showAppIconBadge?: boolean;
  showTimestamp?: boolean;
  aspectRatio?: 'auto' | '1:1' | '4:5' | '9:16';
  bannerWidthPercent?: number; // e.g. 70 to 100%
  verticalOffset?: number; // Y-axis vertical position percentage e.g. 0 to 85%
  previewMode?: 'banner-only' | 'lockscreen-bg';
  wallpaperPreset?: 'gradient-purple' | 'ios-astronomy' | 'midnight-dark' | 'spring-flower' | 'sunset-dusk' | 'clean-transparent' | 'custom';
  customWallpaperUrl?: string;
  notificationStackCount?: 1 | 2 | 3;
  additionalNotifications?: NotificationItem[];
  fontStyle?: string;
  fontWeight?: string;
  customFontName?: string;
  customFontUrl?: string;
}

export interface InstagramDMInboxNote {
  id: string;
  username: string;
  avatar: string;
  noteText?: string;
  songTitle?: string;
  artistName?: string;
  isYourNote?: boolean;
  locationStatus?: string; // e.g. "Lokasi nonaktif"
  isOnline?: boolean;
}

export interface InstagramDMInboxConversation {
  id: string;
  username: string;
  name?: string;
  avatar: string;
  verified?: VerifiedType;
  lastMessageSnippet: string; // e.g. "Membalas catatan Anda: apa · 14 jam"
  timeAgo?: string;
  hasUnread?: boolean;
  isDraft?: boolean;
  draftText?: string;
  actionText?: string; // e.g. "Balas?"
  hasStoryRing?: boolean;
  showCameraIcon?: boolean;
}

export interface InstagramDMInboxData {
  theme: InstagramTheme; // 'dark' | 'light'
  accountUsername: string; // e.g. "l0lieeee_"
  searchPlaceholder?: string; // e.g. "Cari atau tanya Meta AI"
  requestsCountText?: string; // e.g. "Permintaan"
  showNotes: boolean;
  notes: InstagramDMInboxNote[];
  conversations: InstagramDMInboxConversation[];
  activeBottomTab?: 'home' | 'search' | 'direct' | 'reels' | 'profile';
  userAvatar?: string;
  aspectRatio?: '1:1' | '4:5' | '9:16';
  textScale?: number;
}

// ==========================================
// Spotify Player Card Generator Types
// ==========================================
export type SpotifyCardStyle = 'classic' | 'minimal' | 'blur' | 'noise' | 'gradient' | 'compact';
export type SpotifyTheme = 'dark' | 'pink' | 'blue' | 'light' | 'amoled';

export interface SpotifyData {
  spotifyUrl: string;
  songTitle: string;
  artistName: string;
  albumName?: string;
  playlistContext?: string; // e.g. "PLAYING FROM PLAYLIST" or "PLAYING FROM ALBUM"
  coverUrl: string;
  
  // Progress & Duration
  currentTime: string; // e.g. "1:42"
  totalDuration: string; // e.g. "3:58"
  progressPercent: number; // 0 - 100

  // Playback States
  isPlaying: boolean;
  isLiked: boolean;
  isShuffle: boolean;
  repeatMode: 'off' | 'all' | 'one';
  volumePercent?: number; // 0 - 100, speaker volume level

  // Appearance & Styling
  style: SpotifyCardStyle;
  theme: SpotifyTheme;
  cardWidth: number; // e.g. 380
  accentColor?: string; // default Spotify green #1DB954
  aspectRatio?: 'auto' | '1:1' | '4:5' | '9:16';

  // Device & Extra details
  showDeviceBar: boolean;
  deviceName: string; // e.g. "AirPods Pro", "iPhone 15 Pro", "Spotify Connect"
  showLyricsPreview: boolean;
  lyricsSnippet?: string;
  showWatermark?: boolean;
  watermarkText?: string;
}

export interface SpotifyPlaylistTrack {
  id: string;
  title: string;
  artist: string;
  album?: string;
  coverUrl: string;
  cover?: string;
  duration: string;
  hasLyrics?: boolean;
  isExplicit?: boolean;
  isLiked?: boolean;
  isVideo?: boolean;
}

export interface SpotifyPlaylistData {
  title: string;
  description: string;
  coverUrl: string;
  coverImage?: string;
  creatorName: string;
  creatorAvatar: string;
  statsText?: string;
  accentColor?: string;
  isPublic: boolean;
  totalDurationOverride?: string;
  headerGradientColor?: string;
  isSaved: boolean;
  collaboratorsCount?: number;
  collaboratorNames?: string[];
  isShuffle: boolean;
  isPlaying: boolean;
  showMiniPlayer?: boolean;
  headerMiniPlayerMode?: 'both' | 'header-only' | 'mini-only' | 'compact';
  showAddSongsButton?: boolean;
  songs: SpotifyPlaylistTrack[];
  tracks?: SpotifyPlaylistTrack[];
  activeTrackId: string;
  nowPlayingMediaType?: 'song' | 'video';
  deviceName: string;
  miniPlayerProgress: number;
  miniPlayerBgColor?: string;
  activeNavTab: 'home' | 'search' | 'library';
  layoutMode?: 'mobile' | 'desktop';
  aspectRatio?: '9:16' | '4:5' | '1:1' | 'auto';
  cardWidth?: number;
  theme?: 'dark';
  showStatusBar?: boolean;
  statusBarTime?: string;
}

export type TikTokDMMessageType =
  | 'text'
  | 'video'
  | 'video_message'
  | 'voice'
  | 'profile'
  | 'image'
  | 'sticker'
  | 'gif'
  | 'system'
  | 'timestamp'
  | 'call'
  | 'video_call'
  | 'missed_call'
  | 'missed_video_call'
  | 'deleted'
  | 'view_once'
  | 'location'
  | 'typing'
  | 'document';

export type TikTokDMMessageStatus = 'none' | 'sent' | 'delivered' | 'seen';

export interface TikTokDMMessage {
  id: string;
  sender: 'them' | 'me';
  type: TikTokDMMessageType;
  senderName?: string;
  senderAvatar?: string;
  senderColor?: string;
  senderNameMode?: 'inherit' | 'on' | 'off';
  text?: string;
  time?: string;
  timestamp?: string;
  messageStatus?: TikTokDMMessageStatus;
  showSeen?: boolean;
  seenText?: string;
  isRecalled?: boolean;
  reactionEmoji?: string;
  locationName?: string;
  locationAddress?: string;
  locationType?: 'pinned' | 'live';
  locationUntil?: string;
  locationAvatar?: string;
  viewOnceOpened?: boolean;
  fileName?: string;
  fileSize?: string;
  fileExtension?: string;
  isReply?: boolean;
  replyToMessageId?: string;
  replySender?: string;
  replyText?: string;
  replyBarColor?: string;
  replySenderColor?: string;
  mediaUrl?: string;
  mediaWidth?: number;
  caption?: string;
  videoUrl?: string;
  videoDuration?: string;
  voiceDuration?: string;
  voiceBars?: number[];
  videoThumbnail?: string;
  videoCreatorUsername?: string;
  videoCreatorAvatar?: string;
  videoCaption?: string;
  shareLabel?: string;
  showShareLabel?: boolean;
  profileName?: string;
  profileHandle?: string;
  profileAvatar?: string;
  profileIsFollowed?: boolean;
  profileGridImages?: string[];
}

export interface TikTokDMConversation {
  id: string;
  partnerName: string;
  partnerUsername: string;
  partnerAvatar: string;
  partnerStatus?: string;
  isOnline?: boolean;
  verified?: VerifiedType;
  isGroupChat?: boolean;
  groupAvatarLayout?: 'single' | 'double';
  groupAvatars?: string[];
  groupMembers?: string;
  groupSenderNameMode?: 'auto' | 'on' | 'off';
  unread?: boolean;
  unreadCount?: number;
  lastMessageOverride?: string;
  lastMessageTime?: string;
  messages: TikTokDMMessage[];
}

export interface TikTokDMData {
  chatPartnerName: string;
  chatPartnerUsername?: string;
  chatPartnerAvatar?: string;
  chatPartnerStatus?: string;
  showPartnerStatus?: boolean;
  isOnline?: boolean;
  verified?: VerifiedType;
  phoneCallActive?: boolean;
  showVoiceCallButton?: boolean;
  showVideoCallButton?: boolean;
  isGroupChat?: boolean;
  groupAvatarLayout?: 'single' | 'double';
  groupAvatars?: string[];
  groupMembers?: string;
  groupSenderNameMode?: 'auto' | 'on' | 'off';
  showProfileCard?: boolean;
  followersCount?: string;
  followingCount?: string;
  likesCount?: string;
  profileSubtitle?: string;
  showSeenStatus?: boolean;
  seenText?: string;
  textScale?: number;
  viewMode?: 'inbox' | 'chat' | 'split';
  displayMode?: 'mobile' | 'desktop';
  inboxTitle?: string;
  inboxSearchQuery?: string;
  conversations?: TikTokDMConversation[];
  activeConversationId?: string;
  composerSender?: 'me' | 'them';
  myAvatar?: string;
  isMirrored?: boolean;
  messages: TikTokDMMessage[];
  useCustomColors?: boolean;
  themeMode?: 'light' | 'dark';
  activeThemePreset?: string;
  activeThemeName?: string;
  themePreset?:
    | 'light'
    | 'dark'
    | 'tiktok_blue'
    | 'tiktok_pink'
    | 'white'
    | 'pink_floral'
    | 'pastel_pink'
    | 'pastel_blue'
    | 'pastel_green'
    | 'pastel_purple'
    | 'custom_color'
    | 'custom_image'
    | string;
  backgroundColor?: string;
  backgroundImage?: string;
  chatBubbleThemColor?: string;
  chatBubbleThemTextColor?: string;
  chatBubbleMeColor?: string;
  chatBubbleMeTextColor?: string;
  customHeaderBg?: string;
  customHeaderTextColor?: string;
  customIconColor?: string;
  customPillBg?: string;
  customSecondaryTextColor?: string;
  showPhoneFrame?: boolean;
  showStatusBar?: boolean;
  statusBarTime?: string;
  batteryLevel?: string;
  showQuickReactions?: boolean;
  showBottomNav?: boolean;
  cardWidth?: number;
  watermarkText?: string;
  showWatermark?: boolean;
  aspectRatio?: '1:1' | '4:5' | '9:16';
  sameSenderGap?: number;
  differentSenderGap?: number;
  bubbleRoundness?: number;
  imageSize?: number;
  messageTextSize?: number;
  bubbleMaxWidth?: number;
  draftMessageText?: string;
  exportRangeMode?: 'viewport' | 'full' | 'limit';
  exportMessageLimit?: number;
  exportMessageStart?: number;
}

export interface ViewportTransform {
  x: number;
  y: number;
  scale: number;
}


export interface TikTokLiveComment {
  id: string;
  type: 'comment' | 'join' | 'like';
  username: string;
  content: string;
  avatar?: string;
  levelBadge?: string;
  levelColor?: 'blue' | 'orange' | 'purple';
  subBadge?: string;
}
export interface TikTokLiveProduct {
  id: string;
  image: string;
  title: string;
  price: string;
  originalPrice: string;
  discount: string;
  subtitle: string;
  hotBadge: string;
  buttonText: string;
}
export interface TikTokLiveData {
  showVoucherModal?: boolean;
  voucherClaimed?: boolean;
  liveMediaUrl: string;
  liveMediaType: 'image' | 'video';
  avatarUrl: string;
  username: string;
  likeCount: string;
  joinButtonText: string;
  showJoinButton: boolean;
  viewerCount: string;
  viewers: Array<{id: string; avatar: string; badge: string}>;
  showDailyRanking: boolean;
  dailyRankingText: string;
  rankingBadgeIcon: 'bag' | 'fire' | 'heart' | 'star';
  showNewRound: boolean;
  newRoundText: string;
  comments: TikTokLiveComment[];
  showFloatingHearts: boolean;
  floatingHeartsCount: number;
  commentPlaceholder: string;
  showGuestButton: boolean;
  showRoseButton: boolean;
  showGiftButton: boolean;
  showShareButton: boolean;
  showYellowCart: boolean;
  cartItemCount: string;
  showCartBadge: boolean;
  showProductCard: boolean;
  activeProductId: string;
  products: TikTokLiveProduct[];
}

export interface BeRealRealMoji {
  id: string;
  emoji: string;
  userAvatar?: string;
  username?: string;
}

export interface BeRealComment {
  id: string;
  username: string;
  avatar: string;
  content: string;
  timestamp: string;
}

export type BeRealPipPosition = 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
export type BeRealAudience = 'my-friends' | 'friends-of-friends' | 'everyone';
export type BeRealMusicIconType = 'notes' | 'disc' | 'spotify' | 'apple';

export interface BeRealSavedPost {
  id: string;
  createdAt: string;
  primaryImage: string;
  secondaryImage: string;
  timerText: string;
  audience: BeRealAudience;
  audienceLabel: string;
  flashEnabled: boolean;
  musicSong?: string;
  musicArtist?: string;
}

export interface BeRealData {
  username?: string;
  avatar?: string;
  location?: string;
  showLocation?: boolean;
  timeAgo?: string;
  isLate?: boolean;
  retakesCount?: number;
  showRetakes?: boolean;
  caption?: string;
  showCaption?: boolean;
  timestamp?: string;
  showRealMojis?: boolean;
  realMojis?: BeRealRealMoji[];
  myRealMojiAvatar?: string;
  showComments?: boolean;
  comments?: BeRealComment[];
  theme?: 'dark' | 'light';
  showPhoneFrame?: boolean;
  showStatusBar?: boolean;
  statusBarTime?: string;
  showTopNav?: boolean;
  topNavTab?: 'friends' | 'discovery';
  showBottomNav?: boolean;
  showWatermark?: boolean;
  watermarkText?: string;
  showBackButton?: boolean;
  showLogo?: boolean;
  logoText?: string;
  showTimer?: boolean;
  timerHours?: number;
  timerMinutes?: number;
  timerSeconds?: number;
  timerRunning?: boolean;
  primaryImage: string;
  savedPrimaryImage?: string;
  aspectRatio?: '1:1' | '4:5' | '3:4' | '9:16';
  photoRadius?: number;
  mainImageScale?: number;
  mainImageX?: number;
  mainImageY?: number;
  showClearPhotoButton?: boolean;
  showSelfie?: boolean;
  secondaryImage: string;
  isSwapped?: boolean;
  pipPosition?: BeRealPipPosition;
  pipUseCustomPos?: boolean;
  pipCustomX?: number;
  pipCustomY?: number;
  pipSizePercent?: number;
  pipRadius?: number;
  pipBorderWidth?: number;
  secondaryImageScale?: number;
  secondaryImageX?: number;
  secondaryImageY?: number;
  showActionBar?: boolean;
  showAddFriend?: boolean;
  addFriendEnabled?: boolean;
  addFriendLabel?: string;
  addedFriends?: string[];
  showAudience?: boolean;
  audience?: BeRealAudience;
  audienceLabel?: string;
  showFlash?: boolean;
  flashEnabled?: boolean;
  flashLabelOff?: string;
  flashLabelOn?: string;
  showMusic?: boolean;
  musicSong?: string;
  musicArtist?: string;
  musicService?: 'spotify' | 'apple';
  musicIconType?: BeRealMusicIconType;
  showMusicLabel?: boolean;
  showSendButton?: boolean;
  sendButtonText?: string;
  submittedPost?: BeRealSavedPost | null;
  cardWidth?: number;
}

export interface YouTubeVideo {
  id: string;
  title: string;
  thumbnail?: string;
  duration: string;
  views: string;
  publishedTime: string;
  likes?: string;
  comments?: string;
  visibility?: 'public' | 'private' | 'unlisted';
}

export type YouTubeChannelTab = 'home' | 'videos' | 'shorts' | 'playlists' | 'community';
export type YouTubeVideoFilter = 'latest' | 'popular' | 'oldest' | 'public' | 'private';

export interface YouTubeChannelData {
  channelName: string;
  handle: string;
  avatarUrl: string;
  bannerUrl?: string;
  bannerTitle?: string;
  subscriberCount: string;
  videoCount?: string;
  description: string;
  isVerified?: boolean;
  viewMode?: 'owner' | 'viewer';
  isSubscribed?: boolean;
  activeTab?: YouTubeChannelTab;
  activeFilter?: YouTubeVideoFilter;
  videos: YouTubeVideo[];
  aspectRatio?: '9:16' | '1:1' | '4:5' | '16:9';
  theme?: 'dark' | 'light';
  cardWidth?: number;
  showWatermark?: boolean;
  watermarkText?: string;
}


export interface YouTubeWatchRecommendation {
  id: string;
  title: string;
  channelName: string;
  channelAvatar?: string;
  views: string;
  uploadTime: string;
  duration: string;
  thumbnailUrl?: string;
}

export interface YouTubeWatchData {
  viewMode?: 'mobile' | 'desktop';
  aspectRatio?: '9:16' | '4:5' | '1:1';
  showWatermark?: boolean;
  watermarkText?: string;
  thumbnailUrl?: string;
  isPlaying?: boolean;
  autoplayEnabled?: boolean;
  currentTime?: string;
  duration?: string;
  progressPercent?: number;
  showPlayerControls?: boolean;
  isCaptionsOn?: boolean;
  videoTitle: string;
  channelHandle: string;
  channelAvatar?: string;
  subscriberCount: string;
  viewsCount: string;
  uploadTime: string;
  description?: string;
  showDescriptionExpanded?: boolean;
  moreButtonText?: string;
  isSubscribed?: boolean;
  likesCount: string;
  isLiked?: boolean;
  isDisliked?: boolean;
  shareLabel?: string;
  remixLabel?: string;
  commentsHeading?: string;
  commentCount: string;
  commenterAvatar?: string;
  commenterName?: string;
  commentText: string;
  commentCarouselIndex?: number;
  recommendations?: YouTubeWatchRecommendation[];
  theme?: 'light' | 'dark';
}

export interface YouTubeShortsData {
  aspectRatio?: '9:16' | '4:5' | '1:1';
  showWatermark?: boolean;
  watermarkText?: string;
  videoUrl: string;
  channelHandle: string;
  channelAvatar: string;
  isSubscribed?: boolean;
  caption: string;
  likesCount: string;
  isLiked?: boolean;
  commentsCount: string;
  isSaved?: boolean;
  saveLabel?: string;
  shareLabel?: string;
  soundCoverUrl?: string;
  theme?: 'light' | 'dark';
}

export type IMessageTapback = 'love' | 'like' | 'dislike' | 'haha' | 'exclamation' | 'question' | 'none';

export type IMessageType =
  | 'text'
  | 'image'
  | 'gif'
  | 'grid'
  | 'date'
  | 'sticker'
  | 'voice_note'
  | 'call'
  | 'video_call'
  | 'missed_call'
  | 'missed_video_call'
  | 'deleted'
  | 'view_once'
  | 'location'
  | 'typing'
  | 'system'
  | 'document';

export type IMessagePhotoLayout = 'grid' | 'stacked' | 'overlapping';

export interface IMessageItem {
  id: string;
  sender: 'me' | 'them';
  type: IMessageType;
  text?: string;
  images?: string[];
  photoLayout?: IMessagePhotoLayout;
  imageSize?: number;
  time?: string;
  dateText?: string;
  showDateHeader?: boolean;
  hasImages?: boolean;
  tapback?: IMessageTapback;
  reactionEmoji?: string;
  stickerUrl?: string;
  voiceDuration?: string;
  locationName?: string;
  locationAddress?: string;
  locationType?: 'pinned' | 'live';
  locationUntil?: string;
  locationAvatar?: string;
  viewOnceOpened?: boolean;
  fileName?: string;
  fileSize?: string;
  fileExtension?: string;
  showReplay?: boolean;
  stickerPeek?: string;
  senderName?: string;
  senderAvatar?: string;
  senderNameMode?: 'inherit' | 'on' | 'off';
  hasTail?: boolean;
  repliesText?: string;
  replyToText?: string;
  replyToSender?: string;
  showReplyQuote?: boolean;
}

export interface IMessageChatData {
  chatType?: 'direct' | 'group';
  groupAvatars?: string[];
  groupSenderNameMode?: 'auto' | 'on' | 'off';
  contactName: string;
  contactAvatar?: string;
  backBadgeCount?: string;
  showBackBadge?: boolean;
  showVideoIcon?: boolean;
  showContactChevron?: boolean;
  showHeader?: boolean;
  showStatusBar?: boolean;
  statusBarCarrier?: string;
  statusBarTime?: string;
  batteryLevel?: string;
  showBatteryPercent?: boolean;
  showBatteryCharging?: boolean;
  showFocusIcon?: boolean;
  focusIconType?: 'personal' | 'moon' | 'work' | 'lock';
  showAirplaneMode?: boolean;
  showWifi?: boolean;
  theme?: 'dark' | 'light';
  uiStyle?: 'ios26-glass' | 'classic';
  aspectRatio?: '9:16' | '4:5' | '1:1' | '3:4';
  chatBackground?: string;
  themePreset?: string;
  accentColor?: string;
  useCustomColors?: boolean;
  senderBubbleColor?: string;
  receiverBubbleColor?: string;
  senderTextColor?: string;
  receiverTextColor?: string;
  isGlassBubble?: boolean;
  chatWallpaperType?: 'solid' | 'image' | 'preset';
  chatWallpaperUrl?: string;
  wallpaperBlur?: number;
  wallpaperDim?: number;
  previewScrollPosition?: 'top' | 'center' | 'bottom';
  fontSize?: number;
  textSize?: number;
  imageSize?: number;
  bubbleMaxWidth?: number;
  bubbleSpacing?: number;
  sameSenderGap?: number;
  differentSenderGap?: number;
  bubbleRoundness?: number;
  cornerRadius?: number;
  isMirrored?: boolean;
  groupAvatar?: string;
  showInputBar?: boolean;
  subjectText?: string;
  subjectPlaceholder?: string;
  showSubject?: boolean;
  messageText?: string;
  messagePlaceholder?: string;
  composerImage?: string;
  composerImages?: string[];
  composerImageSize?: number;
  composerPhotoLayout?: IMessagePhotoLayout;
  composerImageFit?: 'cover' | 'contain';
  composerSendAs?: 'me' | 'them';
  composerRightIcon?: 'auto' | 'mic' | 'music' | 'send';
  showComposerCursor?: boolean;
  showCameraIcon?: boolean;
  showSendButton?: boolean;
  showMic?: boolean;
  showPlusButton?: boolean;
  showHomeIndicator?: boolean;
  autoTimeMode?: 'smart' | 'step_1' | 'same';
  autoTimeStep?: number;
  seenStatus?: 'none' | 'read' | 'delivered';
  seenTime?: string;
  showSeenStatusPreview?: boolean;
  messages: IMessageItem[];
}
