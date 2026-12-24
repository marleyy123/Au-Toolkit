import { useState } from 'react';
import { ReplyItem, TwitterPostData } from '../../../../../types';

export function useTwitterForm(
  data: TwitterPostData,
  onChange: (updated: TwitterPostData) => void
) {
  const [activeSection, setActiveSection] = useState<'post' | 'replace' | 'meta'>('post');

  const updateField = <K extends keyof TwitterPostData>(key: K, value: TwitterPostData[K]) => {
    onChange({ ...data, [key]: value });
  };

  const handleAddReply = () => {
    const newReply: ReplyItem = {
      id: 'rep-' + Date.now(),
      name: '',
      handle: '',
      avatar: '',
      verified: 'none',
      content: '',
      timestamp: '',
      likes: '',
      isLiked: false,
      isLocked: false,
      retweets: '',
      isRetweeted: false,
      bookmarks: '',
      isBookmarked: false,
    };
    updateField('replies', [...(data.replies || []), newReply]);
  };

  const handleUpdateReply = (index: number, updatedField: Partial<ReplyItem>) => {
    const updatedReplies = [...(data.replies || [])];
    updatedReplies[index] = { ...updatedReplies[index], ...updatedField };
    updateField('replies', updatedReplies);
  };

  const handleRemoveReply = (index: number) => {
    const updatedReplies = (data.replies || []).filter((_, i) => i !== index);
    updateField('replies', updatedReplies);
  };

  return {
    activeSection,
    setActiveSection,
    updateField,
    handleAddReply,
    handleUpdateReply,
    handleRemoveReply,
  };
}
