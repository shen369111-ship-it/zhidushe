import { supabase } from '../lib/supabase-client';。
import React, { useState } from 'react';
import { Book, Sparkles, ChevronLeft, ChevronRight, Star, ArrowRight, ShieldCheck, Zap, BookOpen, ThumbsUp, MessageSquare, Share2, Send, Image as ImageIcon, FileText } from 'lucide-react';

// --- 类型定义 ---
interface BookItem {
  id: string;
  title: string;
  author: string;
  category: string;
  rating: number;
  snippet: string;
  coverColor: string;
  content: { chapter: string; text: string }[];
}

interface AnalysisTab {
  id: 'summary' | 'logic' | 'thinkings';
  label: string;
  content: string;
}

interface Comment {
  id: string;
  author: string;
  text: string;
  timestamp: string;
}

interface Post {
  id: string;
  author: string;
  avatar: string;
  role: string;
  content: string;
  type: 'short' | 'long';
  title?: string;
  timestamp: string;
  likes: number;
  comments: Comment[];
  isLiked?: boolean;
}

// --- 模拟数据 ---
const MOCK_BOOKS: BookItem[] = [
  {
    id: '1',
    title: '穷查理宝典',
    author: '彼得·考夫曼',
    category: '商业智慧',
    rating: 4.9,
    snippet: '在复杂的商业世界中，用多元思维模型构建决策晶格，实现跨越周期的复利增长。',
    coverColor: 'from-amber-600 to-yellow-700',
    content: [
      { chapter: '第一章：普世智慧的头脑', text: '要在生活中得到幸福，第一件事就是降低自己的期望。但这并不意味着你要放弃追求卓越，而是在面对不可控因素时保持内心的秩序...' },
      { chapter: '第二章：多元思维模型', text: '如果你手里只有一把锤子，你看什么都像钉子。查理·芒格提出必须掌握涵盖历史、心理、生理、数学等学科的核心思维模型...' }
    ]
  },
  {
    id: '2',
    title: '非暴力沟通',
    author: '马歇尔·卢森堡',
    category: '认知心智',
    rating: 4.8,
    snippet: '通过观察、感受、需要和请求，打破语言暴力的藩篱，建立深度的同理心连接。',
    coverColor: 'from-blue-600 to-indigo-700',
    content: [
      { chapter: '第一章：仁慈的语言', text: '非暴力沟通不仅能改善人际关系，更能让我们专注于彼此的观察和感受，而非评判与指责...' }
    ]
  },
  {
    id: '3',
    title: '基业长青',
    author: '吉姆·柯林斯',
    category: '战略管理',
    rating: 4.7,
    snippet: '探究高瞻远瞩公司的持久秘诀，超越平庸，构建具备自我革新基因的伟大的企业。',
    coverColor: 'from-emerald-600 to-teal-700',
    content: [
      { chapter: '第一章：造钟师，而不是报时人', text: '真正伟大的公司领导者致力于构建一个能够持续繁荣的组织架构，而非仅仅依靠个人的个人魅力...' }
    ]
  }
];

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    author: '林深见鹿',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&auto=format&fit=crop&q=80',
    role: '资深共创伙伴',
    type: 'long',
    title: '重读《穷查理宝典》：如何在不确定性中建立第二曲线？',
    content: '最近再次研读芒格的多元思维模型，深感在商业决策中，“逆向思考”比盲目进取更为关键。当我们试图解决一个难题时，先列出所有会导致失败的因素，并坚决避免它们，成功便成了自然而然的结果。结合近期业务复盘，我尝试构建了属于自己的决策检查清单...',
    timestamp: '10分钟前',
    likes: 34,
    comments: [
      { id: 'c1', author: '张经理', text: '“逆向思维”确实点醒了我，很多时候做加法容易，做减法太难。', timestamp: '5分钟前' }
    ]
  },
  {
    id: '2',
    author: '陈工',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&auto=format&fit=crop&q=80',
    role: '独立思考者',
    type: 'short',
    content: '“手里拿着锤子，看什么都像钉子。”警惕路径依赖，保持概念的开放性是认知的最高境界。',
    timestamp: '1小时前',
    likes: 12,
    comments: []
  }
];

// --- 1. Hero 组件 ---
const HeroSection: React.FC<{ onViewClick: () => void }> = ({ onViewClick }) => (
  <section className="relative overflow-hidden bg-[#FAFAFA] pt-24 pb-16 border-b border-[#EAEAEA]">
    <div className="absolute inset-0 z-0 opacity-10 bg-[radial-gradient(#C5A059_1px,transparent_1px)] [background-size:16px_16px]"></div>
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
      <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F3EFE6] text-[#C5A059] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider mb-8 shadow-sm">
        <Sparkles className="w-3.5 h-3.5" />
        <span>AI驱动的经典思想重构</span>
      </div>
      <h1 className="text-5xl sm:text-7xl font-serif font-bold text-[#1A1A1A] tracking-tight max-w-5xl mx-auto leading-tight mb-6">
        萃取人类思想精华 <br />
        <span className="bg-gradient-to-r from-[#B38F4E] via-[#D4AF37] to-[#8C6D32] bg-clip-text text-transparent italic font-normal">
          重构您的商业决策晶格
        </span>
      </h1>
      <p className="text-xl text-[#666666] max-w-2xl mx-auto mb-10 leading-relaxed font-light">
        告别碎片化阅读，通过六维深度研报与交互式思维推演，将大师智慧内化为您的核心竞争力。
      </p>
      <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-5">
        <button onClick={onViewClick} className="w-full sm:w-auto px-8 py-4 rounded-xl bg-[#1A1A1A] text-[#F9F6F0] font-medium text-base hover:bg-[#C5A059] transition-all duration-300 shadow-lg hover:shadow-xl hover:-translate-y-0.5 flex items-center justify-center space-x-2 group cursor-pointer">
          <span>探索精选书库</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
        <button onClick={onViewClick} className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white text-[#1A1A1A] font-medium text-base border border-[#EAEAEA] hover:border-[#D4AF37] transition-all duration-300 shadow-sm flex items-center justify-center space-x-2 cursor-pointer">
          <BookOpen className="w-4 h-4 text-[#C5A059]" />
          <span>查看研报样例</span>
        </button>
      </div>
      <div className="mt-16 pt-12 border-t border-[#EAEAEA]/60 grid grid-cols-3 gap-8 max-w-4xl mx-auto text-left">
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-lg bg-[#F9F6F0] text-[#C5A059]">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-sm text-[#1A1A1A]">专家级萃取</div>
            <div className="text-xs text-[#888888]">核心逻辑结构化呈现</div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-lg bg-[#F9F6F0] text-[#C5A059]">
            <Zap className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-sm text-[#1A1A1A]">闪电级内化</div>
            <div className="text-xs text-[#888888]">高密度商业洞察工作区</div>
          </div>
        </div>
        <div className="flex items-center space-x-3">
          <div className="p-2.5 rounded-lg bg-[#F9F6F0] text-[#C5A059]">
            <BookOpen className="w-6 h-6" />
          </div>
          <div>
            <div className="font-bold text-sm text-[#1A1A1A]">立体化体系</div>
            <div className="text-xs text-[#888888]">六维深度研报多维联动</div>
          </div>
        </div>
      </div>
    </div>
  </section>
);

// --- 2. 双栏阅读视图组件 ---
const ReadingView: React.FC<{ book: BookItem | null; onBack: () => void }> = ({ book, onBack }) => {
  const [activeTab, setActiveTab] = useState<'summary' | 'logic' | 'thinkings'>('summary');
  const [currentChapterIndex, setCurrentChapterIndex] = useState(0);

  if (!book) return null;

  const tabs: AnalysisTab[] = [
    { id: 'summary', label: '核心精要', content: book.snippet },
    { id: 'logic', label: '逻辑骨架', content: '本书基于多元思维模型构建，强调逆向思考与复利效应在商业决策中的实际应用。' },
    { id: 'thinkings', label: '批判性思考', content: '在快速变化的市场环境中，过度追求低期望可能导致战略错失，需平衡审慎与进攻性。' }
  ];

  return (
    <div className="min-h-screen bg-[#F0EFEC] flex flex-col pt-16">
      <div className="bg-white/90 backdrop-blur-md border-b border-[#EAEAEA] px-6 py-4 flex items-center justify-between sticky top-0 z-30 shadow-sm">
        <button onClick={onBack} className="flex items-center text-xs text-[#888888] hover:text-[#C5A059] transition-colors cursor-pointer">
          <ChevronLeft className="w-4 h-4 mr-1" /> 返回主页
        </button>
        <span className="font-serif font-bold text-base text-[#1A1A1A]">{book.title}</span>
        <button className="text-xs px-3 py-1.5 rounded bg-[#C5A059] text-white font-medium shadow-sm hover:bg-[#B38F4E] transition-colors cursor-pointer">解锁完整研报</button>
      </div>
      <div className="flex-1 flex max-w-7xl w-full mx-auto p-4 sm:p-6 lg:p-8 gap-8">
        <div className="w-1/2 flex flex-col bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
          <h3 className="font-serif font-bold text-lg text-[#1A1A1A] mb-4 flex items-center">
            <Book className="w-5 h-5 mr-2 text-[#C5A059]" /> 原著精读 · {book.content[currentChapterIndex].chapter}
          </h3>
          <div className="flex-1 overflow-y-auto pr-2 text-sm leading-relaxed text-[#555] font-serif bg-[#FAFAFA] p-6 rounded-xl border border-[#F0F0F0]">
            {book.content[currentChapterIndex].text}
          </div>
          <div className="mt-4 flex justify-between pt-4 border-t border-[#F0F0F0]">
            <button onClick={() => setCurrentChapterIndex(prev => Math.max(0, prev - 1))} disabled={currentChapterIndex === 0} className="text-xs px-4 py-2 rounded-lg border border-[#EAEAEA] disabled:opacity-30 hover:bg-[#F9F6F0] transition-colors cursor-pointer">上一章</button>
            <span className="text-xs text-[#888888] self-center">第 {currentChapterIndex + 1} / {book.content.length} 章</span>
            <button onClick={() => setCurrentChapterIndex(prev => Math.min(book.content.length - 1, prev + 1))} disabled={currentChapterIndex === book.content.length - 1} className="text-xs px-4 py-2 rounded-lg border border-[#EAEAEA] disabled:opacity-30 hover:bg-[#F9F6F0] transition-colors cursor-pointer">下一章</button>
          </div>
        </div>
        <div className="w-1/2 bg-[#1A1A1A] text-[#F9F6F0] rounded-2xl p-6 flex flex-col shadow-xl border border-[#333]">
          <div className="flex items-center justify-between mb-6 pb-4 border-b border-[#333]">
            <span className="font-serif text-sm font-bold text-[#C5A059] flex items-center">
              <Sparkles className="w-4 h-4 mr-2" /> AI商业洞察工作区
            </span>
          </div>
          <div className="flex space-x-2 mb-6 bg-[#262626] p-1 rounded-xl">
            {tabs.map(tab => (
              <button key={tab.id} onClick={() => setActiveTab(tab.id)} className={`flex-1 py-2 text-xs rounded-lg font-medium transition-all cursor-pointer ${activeTab === tab.id ? 'bg-[#C5A059] text-[#1A1A1A] shadow-sm' : 'text-gray-400 hover:text-white'}`}>
                {tab.label}
              </button>
            ))}
          </div>
          <div className="flex-1 bg-[#222] p-6 rounded-xl border border-[#333] text-sm leading-relaxed text-gray-300 font-light overflow-y-auto shadow-inner">
            {tabs.find(t => t.id === activeTab)?.content}
          </div>
        </div>
      </div>
    </div>
  );
};

// --- 3. 经典推荐栏滑动卡片组件 ---
const ClassicRecommendations: React.FC<{ books: BookItem[]; onSelectBook: (book: BookItem) => void }> = ({ books, onSelectBook }) => {
  const scrollContainerRef = React.useRef<HTMLDivElement>(null);
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = 300;
      scrollContainerRef.current.scrollBy({ left: direction === 'left' ? -scrollAmount : scrollAmount, behavior: 'smooth' });
    }
  };
  return (
    <section className="py-20 bg-[#FAFAFA] border-y border-[#EAEAEA]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between mb-12">
          <div>
            <div className="flex items-center space-x-2 text-[#C5A059] text-sm font-medium mb-2">
              <Sparkles className="w-4 h-4" /> <span>Curation & Authority</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A]">经典推荐栏 · 思想原力枢纽</h2>
          </div>
          <div className="flex items-center space-x-2">
            <button onClick={() => scroll('left')} className="p-3 rounded-full bg-white border border-[#EAEAEA] text-[#1A1A1A] hover:bg-[#F9F6F0] transition-colors shadow-sm cursor-pointer" aria-label="向左滑动"><ChevronLeft className="w-5 h-5" /></button>
            <button onClick={() => scroll('right')} className="p-3 rounded-full bg-white border border-[#EAEAEA] text-[#1A1A1A] hover:bg-[#F9F6F0] transition-colors shadow-sm cursor-pointer" aria-label="向右滑动"><ChevronRight className="w-5 h-5" /></button>
          </div>
        </div>
        <div ref={scrollContainerRef} className="flex space-x-6 overflow-x-auto pb-8 pt-2 scrollbar-none snap-x snap-mandatory focus:outline-none focus:ring-2 focus:ring-[#D4AF37] rounded-xl" tabIndex={0} aria-label="经典书籍推荐列表">
          {books.map(book => (
            <div key={book.id} onClick={() => onSelectBook(book)} className="w-80 flex-shrink-0 bg-white rounded-2xl p-6 border border-[#EAEAEA] hover:border-[#D4AF37] transition-all duration-300 shadow-sm hover:shadow-xl hover:-translate-y-1 cursor-pointer snap-start flex flex-col justify-between group">
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold px-2.5 py-1 rounded-md bg-[#F9F6F0] text-[#C5A059] border border-[#D4AF37]/20">{book.category}</span>
                  <div className="flex items-center space-x-1 text-amber-500 text-sm font-medium"><Star className="w-4 h-4 fill-current" /><span>{book.rating}</span></div>
                </div>
                <div className={`h-36 mb-6 rounded-xl bg-gradient-to-br ${book.coverColor} flex items-center justify-center p-6 text-white shadow-inner relative overflow-hidden group-hover:scale-[1.02] transition-transform`}>
                  <Book className="w-16 h-16 opacity-30 absolute -bottom-4 -right-4" />
                  <h3 className="font-serif font-bold text-2xl text-center leading-snug drop-shadow-md">{book.title}</h3>
                </div>
                <h4 className="font-bold text-lg text-[#1A1A1A] mb-1 group-hover:text-[#C5A059] transition-colors">{book.title}</h4>
                <p className="text-xs text-[#888888] mb-4">著 / {book.author}</p>
                <p className="text-sm text-[#666666] line-clamp-3 leading-relaxed mb-6 font-serif bg-[#FAFAFA] p-3 rounded-lg border border-[#F0F0F0]">"{book.snippet}"</p>
              </div>
              <div className="pt-4 border-t border-[#F0F0F0] flex items-center justify-between text-xs text-[#C5A059] font-medium group-hover:translate-x-1 transition-transform"><span>开启六维深度精读</span><ChevronRight className="w-4 h-4" /></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 4. 共创广场组件 ---
const CoCreationSquare: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [postType, setPostType] = useState<'short' | 'long'>('short');
  const [postTitle, setPostTitle] = useState('');
  const [postContent, setPostContent] = useState('');
  const [activeCommentPostId, setActiveCommentPostId] = useState<string | null>(null);
  const [commentText, setCommentText] = useState('');

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!postContent.trim()) return;

    const newPost: Post = {
      id: Date.now().toString(),
      author: '我',
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&auto=format&fit=crop&q=80',
      role: '新晋共创者',
      type: postType,
      title: postType === 'long' ? postTitle || '无题心得' : undefined,
      content: postContent,
      timestamp: '刚刚',
      likes: 0,
      comments: []
    };

    setPosts([newPost, ...posts]);
    setPostContent('');
    setPostTitle('');
  };

  const handleLike = (postId: string) => {
    setPosts(posts.map(post => {
      if (post.id === postId) {
        return {
          ...post,
          isLiked: !post.isLiked,
          likes: post.isLiked ? post.likes - 1 : post.likes + 1
        };
      }
      return post;
    }));
  };

  const handleAddComment = (postId: string) => {
    if (!commentText.trim()) return;

    setPosts(posts.map(post => {
      if (post.id === postId) {
        const newComment: Comment = {
          id: Date.now().toString(),
          author: '我',
          text: commentText,
          timestamp: '刚刚'
        };
        return {
          ...post,
          comments: [...post.comments, newComment]
        };
      }
      return post;
    }));

    setCommentText('');
    setActiveCommentPostId(null);
  };

  const handleShare = (post: Post) => {
    if (navigator.share) {
      navigator.share({
        title: post.title || '思想碎片',
        text: post.content,
        url: window.location.href,
      }).catch(() => {});
    } else {
      navigator.clipboard.writeText(`${post.title || ''}\n${post.content}`);
      alert('内容已复制到剪贴板！');
    }
  };

  return (
    <section className="py-20 bg-[#F5F3EF]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-[#F3EFE6] text-[#C5A059] border border-[#D4AF37]/30 text-xs font-semibold uppercase tracking-wider mb-4">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Community & Co-creation</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif font-bold text-[#1A1A1A] mb-4">共创思想广场</h2>
          <p className="text-sm text-[#666666]">记录阅读感悟，碰撞商业智慧，与高净值同路人深度共鸣。</p>
        </div>

        <div className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm mb-10">
          <div className="flex border-b border-[#EAEAEA] mb-6 pb-3 space-x-4">
            <button 
              onClick={() => setPostType('short')}
              className={`flex items-center text-sm font-medium pb-2 transition-colors cursor-pointer ${postType === 'short' ? 'text-[#C5A059] border-b-2 border-[#C5A059]' : 'text-[#888888] hover:text-[#1A1A1A]'}`}
            >
              <ImageIcon className="w-4 h-4 mr-2" /> 发布短感
            </button>
            <button 
              onClick={() => setPostType('long')}
              className={`flex items-center text-sm font-medium pb-2 transition-colors cursor-pointer ${postType === 'long' ? 'text-[#C5A059] border-b-2 border-[#C5A059]' : 'text-[#888888] hover:text-[#1A1A1A]'}`}
            >
              <FileText className="w-4 h-4 mr-2" /> 发表长文
            </button>
          </div>

          <form onSubmit={handlePublish}>
            {postType === 'long' && (
              <input
                type="text"
                placeholder="请输入文章标题..."
                value={postTitle}
                onChange={e => setPostTitle(e.target.value)}
                className="w-full mb-4 p-3 rounded-xl border border-[#EAEAEA] focus:outline-none focus:border-[#C5A059] text-sm bg-[#FAFAFA]"
              />
            )}
            <textarea
              rows={postType === 'short' ? 2 : 5}
              placeholder={postType === 'short' ? "分享此刻的阅读灵感或商业思考..." : "撰写您的深度书评、思维模型拆解或行业洞察..."}
              value={postContent}
              onChange={e => setPostContent(e.target.value)}
              className="w-full p-4 rounded-xl border border-[#EAEAEA] focus:outline-none focus:border-[#C5A059] text-sm resize-none mb-4 leading-relaxed bg-[#FAFAFA]"
            />
            <div className="flex justify-end">
              <button 
                type="submit"
                className="px-6 py-2.5 rounded-xl bg-[#1A1A1A] text-[#F9F6F0] text-xs font-medium hover:bg-[#C5A059] transition-colors flex items-center space-x-2 cursor-pointer shadow-sm"
              >
                <Send className="w-3.5 h-3.5" /> <span>发布见解</span>
              </button>
            </div>
          </form>
        </div>

        <div className="space-y-6">
          {posts.map(post => (
            <div key={post.id} className="bg-white rounded-2xl p-6 border border-[#EAEAEA] shadow-sm">
              <div className="flex items-center mb-4">
                <img src={post.avatar} alt={post.author} className="w-10 h-10 rounded-full object-cover mr-3 border border-[#EAEAEA]" />
                <div>
                  <h4 className="font-bold text-sm text-[#1A1A1A]">{post.author}</h4>
                  <div className="flex items-center space-x-2 mt-0.5">
                    <span className="text-[10px] px-2 py-0.5 rounded bg-[#F3EFE6] text-[#C5A059] font-medium">{post.role}</span>
                    <span className="text-xs text-[#888888]">{post.timestamp}</span>
                  </div>
                </div>
              </div>

              <div className="mb-6">
                {post.title && (
                  <h3 className="font-serif font-bold text-lg text-[#1A1A1A] mb-2 hover:text-[#C5A059] cursor-pointer transition-colors">
                    {post.title}
                  </h3>
                )}
                <p className="text-sm text-[#444444] leading-relaxed font-light whitespace-pre-wrap">{post.content}</p>
              </div>

              <div className="flex items-center justify-between pt-4 border-t border-[#F0F0F0] text-xs text-[#888888]">
                <button 
                  onClick={() => handleLike(post.id)}
                  className={`flex items-center space-x-1.5 transition-colors cursor-pointer ${post.isLiked ? 'text-[#C5A059] font-medium' : 'hover:text-[#1A1A1A]'}`}
                >
                  <ThumbsUp className={`w-4 h-4 ${post.isLiked ? 'fill-current' : ''}`} />
                  <span>{post.likes > 0 ? post.likes : '点赞'}</span>
                </button>
                <button 
                  onClick={() => setActiveCommentPostId(activeCommentPostId === post.id ? null : post.id)}
                  className="flex items-center space-x-1.5 hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>{post.comments.length > 0 ? post.comments.length : '评论'}</span>
                </button>
                <button 
                  onClick={() => handleShare(post)}
                  className="flex items-center space-x-1.5 hover:text-[#1A1A1A] transition-colors cursor-pointer"
                >
                  <Share2 className="w-4 h-4" />
                  <span>分享</span>
                </button>
              </div>

              {activeCommentPostId === post.id && (
                <div className="mt-6 pt-4 border-t border-[#F0F0F0] bg-[#FAFAFA] -mx-6 -mb-6 p-6 rounded-b-2xl">
                  <div className="space-y-4 mb-4">
                    {post.comments.map(comment => (
                      <div key={comment.id} className="text-xs">
                        <span className="font-bold text-[#1A1A1A] mr-2">{comment.author}:</span>
                        <span className="text-[#666666]">{comment.text}</span>
                        <span className="text-[10px] text-[#AAAAAA] ml-2">{comment.timestamp}</span>
                      </div>
                    ))}
                  </div>
                  <div className="flex space-x-2">
                    <input
                      type="text"
                      placeholder="写下您的理性探讨..."
                      value={commentText}
                      onChange={e => setCommentText(e.target.value)}
                      className="flex-1 px-4 py-2 rounded-xl border border-[#EAEAEA] bg-white focus:outline-none focus:border-[#C5A059] text-xs"
                    />
                    <button
                      onClick={() => handleAddComment(post.id)}
                      className="px-4 py-2 rounded-xl bg-[#C5A059] text-white font-medium text-xs hover:bg-[#B38F4E] transition-colors cursor-pointer shadow-sm"
                    >
                      发送
                    </button>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

// --- 主页面整合组件 ---
export default function BookAnalysisApp() {
  const [selectedBook, setSelectedBook] = useState<BookItem | null>(null);React.useEffect(() => { async function testConnection() { const { data, error } = await supabase.from('books').select('*'); if (error) console.error('Supabase connection error:', error.message); else console.log('Supabase connected successfully:', data); } testConnection(); }, []);

  return (
    <div className="min-h-screen bg-[#FAFAFA] font-sans selection:bg-[#F9F6F0] selection:text-[#C5A059]">
      <nav className="fixed top-0 left-0 right-0 z-40 bg-white/80 backdrop-blur-md border-b border-[#EAEAEA] px-6 py-4 flex items-center justify-between">
        <div className="flex items-center space-x-2 font-serif font-bold text-lg text-[#1A1A1A] cursor-pointer" onClick={() => setSelectedBook(null)}>
          <Book className="w-6 h-6 text-[#C5A059]" />
          <span>CLASSIC AI DIGEST</span>
        </div>
        <div className="flex items-center space-x-6 text-sm text-[#666666]">
          <button onClick={() => setSelectedBook(null)} className="hover:text-[#C5A059] transition-colors cursor-pointer">首页</button>
          <a href="#recommendations" className="hover:text-[#C5A059] transition-colors">精选书单</a>
          <a href="#community" className="hover:text-[#C5A059] transition-colors">共创广场</a>
        </div>
      </nav>

      {selectedBook ? (
        <ReadingView book={selectedBook} onBack={() => setSelectedBook(null)} />
      ) : (
        <>
          <HeroSection onViewClick={() => {
            const el = document.getElementById('recommendations');
            el?.scrollIntoView({ behavior: 'smooth' });
          }} />
          <div id="recommendations">
            <ClassicRecommendations books={MOCK_BOOKS} onSelectBook={setSelectedBook} />
          </div>
          <div id="community">
            <CoCreationSquare />
          </div>
        </>
      )}
    </div>
  );
}
