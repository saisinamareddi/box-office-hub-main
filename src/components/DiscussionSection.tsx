import { useState } from 'react';
import { Button } from '@/components/ui/button';
import { MessageCircle, Heart, Reply, Send, User } from 'lucide-react';

interface Comment {
  id: string;
  author: string;
  avatar?: string;
  content: string;
  likes: number;
  isLiked: boolean;
  timestamp: string;
  replies: Comment[];
}

const initialComments: Comment[] = [
  {
    id: '1',
    author: 'MovieBuff2024',
    content: 'Pushpa 2 is on fire! The collections are insane. Allu Arjun deserves every bit of this success. 🔥',
    likes: 124,
    isLiked: false,
    timestamp: '2 hours ago',
    replies: [
      {
        id: '1-1',
        author: 'BoxOfficeKing',
        content: 'Absolutely! The Hindi belt is going crazy for this film. Could cross 1000 Cr easily.',
        likes: 45,
        isLiked: false,
        timestamp: '1 hour ago',
        replies: [],
      },
    ],
  },
  {
    id: '2',
    author: 'CinemaAnalyst',
    content: 'Interesting to see how Stree 2 performed without a major star. Content is truly king now!',
    likes: 89,
    isLiked: false,
    timestamp: '5 hours ago',
    replies: [],
  },
  {
    id: '3',
    author: 'FilmFanatic',
    content: 'What do you guys think about Kalki 2898 AD collections? Is ₹650 Cr justified for that budget?',
    likes: 56,
    isLiked: false,
    timestamp: '8 hours ago',
    replies: [
      {
        id: '3-1',
        author: 'TechMovieFan',
        content: 'Considering the VFX quality and scale, I think it did well. Not a blockbuster but definitely a hit.',
        likes: 23,
        isLiked: false,
        timestamp: '7 hours ago',
        replies: [],
      },
      {
        id: '3-2',
        author: 'SouthCinema',
        content: 'The sequel will definitely cross 1000 Cr if they maintain the quality!',
        likes: 18,
        isLiked: false,
        timestamp: '6 hours ago',
        replies: [],
      },
    ],
  },
];

export const DiscussionSection = () => {
  const [comments, setComments] = useState<Comment[]>(initialComments);
  const [newComment, setNewComment] = useState('');
  const [replyingTo, setReplyingTo] = useState<string | null>(null);
  const [replyContent, setReplyContent] = useState('');

  const handleLike = (commentId: string, isReply: boolean = false, parentId?: string) => {
    setComments(prev => prev.map(comment => {
      if (isReply && parentId) {
        if (comment.id === parentId) {
          return {
            ...comment,
            replies: comment.replies.map(reply =>
              reply.id === commentId
                ? { ...reply, likes: reply.isLiked ? reply.likes - 1 : reply.likes + 1, isLiked: !reply.isLiked }
                : reply
            ),
          };
        }
        return comment;
      }
      if (comment.id === commentId) {
        return { ...comment, likes: comment.isLiked ? comment.likes - 1 : comment.likes + 1, isLiked: !comment.isLiked };
      }
      return comment;
    }));
  };

  const handleAddComment = () => {
    if (!newComment.trim()) return;
    
    const comment: Comment = {
      id: Date.now().toString(),
      author: 'Guest User',
      content: newComment,
      likes: 0,
      isLiked: false,
      timestamp: 'Just now',
      replies: [],
    };
    
    setComments(prev => [comment, ...prev]);
    setNewComment('');
  };

  const handleAddReply = (parentId: string) => {
    if (!replyContent.trim()) return;
    
    const reply: Comment = {
      id: `${parentId}-${Date.now()}`,
      author: 'Guest User',
      content: replyContent,
      likes: 0,
      isLiked: false,
      timestamp: 'Just now',
      replies: [],
    };
    
    setComments(prev => prev.map(comment => {
      if (comment.id === parentId) {
        return { ...comment, replies: [...comment.replies, reply] };
      }
      return comment;
    }));
    
    setReplyingTo(null);
    setReplyContent('');
  };

  const CommentCard = ({ comment, isReply = false, parentId }: { comment: Comment; isReply?: boolean; parentId?: string }) => (
    <div className={`${isReply ? 'ml-8 border-l-2 border-border/50 pl-4' : ''}`}>
      <div className="glass-card p-4 rounded-xl mb-3">
        <div className="flex items-start gap-3">
          <div className="w-10 h-10 rounded-full gradient-gold flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-primary-foreground" />
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2 mb-1">
              <span className="font-semibold text-foreground">{comment.author}</span>
              <span className="text-xs text-muted-foreground">• {comment.timestamp}</span>
            </div>
            <p className="text-foreground/90 text-sm leading-relaxed mb-3">
              {comment.content}
            </p>
            <div className="flex items-center gap-4">
              <button
                onClick={() => handleLike(comment.id, isReply, parentId)}
                className={`flex items-center gap-1.5 text-sm transition-colors ${
                  comment.isLiked ? 'text-destructive' : 'text-muted-foreground hover:text-destructive'
                }`}
              >
                <Heart className={`w-4 h-4 ${comment.isLiked ? 'fill-current' : ''}`} />
                <span>{comment.likes}</span>
              </button>
              {!isReply && (
                <button
                  onClick={() => setReplyingTo(replyingTo === comment.id ? null : comment.id)}
                  className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary transition-colors"
                >
                  <Reply className="w-4 h-4" />
                  <span>Reply</span>
                </button>
              )}
            </div>
          </div>
        </div>
        
        {/* Reply Input */}
        {replyingTo === comment.id && (
          <div className="mt-4 ml-13 flex gap-2">
            <input
              type="text"
              value={replyContent}
              onChange={(e) => setReplyContent(e.target.value)}
              placeholder="Write a reply..."
              className="flex-1 bg-secondary/50 border border-border/50 rounded-lg px-4 py-2 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
              onKeyDown={(e) => e.key === 'Enter' && handleAddReply(comment.id)}
            />
            <Button
              size="sm"
              variant="gold"
              onClick={() => handleAddReply(comment.id)}
              className="px-3"
            >
              <Send className="w-4 h-4" />
            </Button>
          </div>
        )}
      </div>
      
      {/* Replies */}
      {comment.replies.map(reply => (
        <CommentCard key={reply.id} comment={reply} isReply parentId={comment.id} />
      ))}
    </div>
  );

  return (
    <section className="py-16 px-4 bg-secondary/20">
      <div className="container mx-auto max-w-3xl">
        <div className="text-center mb-10 animate-fade-up opacity-0" style={{ animationDelay: '100ms', animationFillMode: 'forwards' }}>
          <h2 className="font-display text-4xl font-bold text-foreground mb-4 flex items-center justify-center gap-3">
            <MessageCircle className="w-10 h-10 text-primary" />
            Box Office <span className="text-gradient-gold">Discussion</span>
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Join the conversation! Share your thoughts on collections, verdicts, and box office trends.
          </p>
        </div>

        {/* New Comment Input */}
        <div className="glass-card p-4 rounded-xl mb-8 animate-fade-up opacity-0" style={{ animationDelay: '200ms', animationFillMode: 'forwards' }}>
          <div className="flex gap-3">
            <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center flex-shrink-0">
              <User className="w-5 h-5 text-muted-foreground" />
            </div>
            <div className="flex-1 flex gap-2">
              <input
                type="text"
                value={newComment}
                onChange={(e) => setNewComment(e.target.value)}
                placeholder="Share your box office insights..."
                className="flex-1 bg-secondary/50 border border-border/50 rounded-lg px-4 py-2 text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary/50"
                onKeyDown={(e) => e.key === 'Enter' && handleAddComment()}
              />
              <Button variant="gold" onClick={handleAddComment} className="gap-2">
                <Send className="w-4 h-4" />
                <span className="hidden sm:inline">Post</span>
              </Button>
            </div>
          </div>
        </div>

        {/* Comments List */}
        <div className="space-y-4 animate-fade-up opacity-0" style={{ animationDelay: '300ms', animationFillMode: 'forwards' }}>
          {comments.map(comment => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </div>

        {/* Load More */}
        <div className="text-center mt-8">
          <Button variant="glass" className="gap-2">
            <MessageCircle className="w-4 h-4" />
            Load More Comments
          </Button>
        </div>
      </div>
    </section>
  );
};
