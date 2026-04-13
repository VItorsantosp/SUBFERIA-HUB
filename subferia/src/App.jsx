import React, { useState, useEffect, useRef } from 'react';
import { 
  Search, MessageSquare, User, MonitorPlay, ImageIcon, 
  Send, LogOut, Swords, Shield, Crosshair, 
  Settings, Filter, ChevronDown, Gamepad2, Megaphone, Sparkles, SendHorizontal, 
  Trash2, UserPlus, Plus, Mail, Lock, FileText, CheckCircle, X,
  Ban, Flag, UserX, AlertTriangle, ShieldAlert, UserCheck, UserMinus,
  Headphones, LayoutGrid, Users, CircleDot, ExternalLink, MoreVertical,
  Camera, Smile, Clock, Heart, Edit3, Save, Upload, MapPin, Settings2, Eraser,
  Undo2, EyeOff
} from 'lucide-react';

// --- CONSTANTES ---
const ELOS = ['Ferro', 'Bronze', 'Prata', 'Ouro', 'Platina', 'Esmeralda', 'Diamante', 'Mestre', 'Grão-Mestre', 'Desafiante'];
const ROLES = ['Topo', 'Selva', 'Meio', 'Atirador', 'Suporte', 'Preenchimento'];
const MODES = ['Solo/Duo', 'Flex', 'Clash', 'ARAM', 'Free Agent'];
const EMOJIS = ['🎮', '🔥', 'GG', 'WP', '🤣', '💀', '🤡', '❤️', '👑', '🫡', '👎', '👍'];

const INITIAL_FRIENDS = [
  { nick: 'FakerBR', status: 'accepted', online: true, lastSeen: 'Agora', bio: 'O rei do mid.' },
  { nick: 'Jinx Loka', status: 'accepted', online: false, lastSeen: 'Há 2h', bio: 'Explosões são arte.' },
  { nick: 'Showmaker', status: 'pending', online: true, lastSeen: 'Agora', bio: 'K’Sante player.' }
];

export default function App() {
  // --- ESTADOS GERAIS ---
  const [currentUser, setCurrentUser] = useState(null);
  const [currentView, setCurrentView] = useState('feed'); // feed, chat, friends, patches, profile
  const [activeMode, setActiveMode] = useState('Todos');
  
  // --- CONTEÚDO ---
  const [posts, setPosts] = useState([
    { id: 1, author: 'FakerBR', elo: 'Diamante', role: 'Meio', content: 'Bora subir hoje? Preciso de um selva agressivo.', mode: 'Solo/Duo', timestamp: 'Há 10 min', image: null },
    { id: 2, author: 'Jinx Loka', elo: 'Ouro', role: 'Atirador', content: 'ARAM chill para relaxar!', mode: 'ARAM', timestamp: 'Há 25 min', image: null }
  ]);
  const [friends, setFriends] = useState(INITIAL_FRIENDS);
  const [chatMessages, setChatMessages] = useState([
    { id: 101, chatWith: 'FakerBR', sender: 'FakerBR', text: 'Eai, bora aquela duo?', time: '10:42', isMe: false }
  ]);
  const [notifications, setNotifications] = useState([]);
  const [blockedUsers, setBlockedUsers] = useState([]);
  const [reportedPosts, setReportedPosts] = useState([]);

  // --- UI CHAT ---
  const [activeChat, setActiveChat] = useState(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);

  const addNotification = (text) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, text }]);
    setTimeout(() => setNotifications(prev => prev.filter(n => n.id !== id)), 3000);
  };

  const handleRegister = (userData) => {
    setCurrentUser({
      ...userData,
      bio: 'Invocador da Subferia Hub.',
      status: 'Online',
      avatar: `https://api.dicebear.com/7.x/avataaars/svg?seed=${userData.nick}&backgroundColor=b6e3f4`,
      coverPhoto: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?ixlib=rb-1.2.1&auto=format&fit=crop&w=2000&q=80', // Capa padrão
      isAdmin: userData.nick.toLowerCase() === 'admin'
    });
    setCurrentView('feed');
  };

  const handleUpdateProfile = (newData) => {
    setCurrentUser(prev => ({ ...prev, ...newData }));
    addNotification("Perfil atualizado com sucesso!");
  };

  const handleAddFriend = (nick) => {
    if (!nick) return;
    if (friends.some(f => f.nick.toLowerCase() === nick.toLowerCase())) {
      addNotification("Já existe um pedido ou amizade com este invocador.");
      return;
    }
    setFriends([...friends, { nick, status: 'pending', online: true, lastSeen: 'Agora', bio: '' }]);
    addNotification(`Pedido de amizade enviado para ${nick}!`);
  };

  const acceptFriend = (nick) => {
    setFriends(friends.map(f => f.nick === nick ? { ...f, status: 'accepted' } : f));
    addNotification(`${nick} agora é seu amigo!`);
  };

  // --- FUNÇÕES SOCIAIS ---
  const toggleBlockUser = (nick) => {
    if (blockedUsers.includes(nick)) {
      setBlockedUsers(prev => prev.filter(u => u !== nick));
      addNotification(`Invocador ${nick} desbloqueado.`);
    } else {
      setBlockedUsers(prev => [...prev, nick]);
      addNotification(`Utilizador ${nick} foi bloqueado.`);
    }
  };

  const toggleReportPost = (postId) => {
    if (reportedPosts.includes(postId)) {
      setReportedPosts(prev => prev.filter(id => id !== postId));
      addNotification("Denúncia retirada.");
    } else {
      setReportedPosts(prev => [...prev, postId]);
      addNotification("Denúncia enviada para moderação.");
    }
  };

  const handleDeleteMessage = (id) => {
    setChatMessages(prev => prev.filter(m => m.id !== id));
  };

  const handleDeleteConversation = (nick) => {
    setChatMessages(prev => prev.filter(m => m.chatWith !== nick));
    addNotification(`Histórico com ${nick} apagado.`);
  };

  if (!currentUser) return <AuthScreen onRegister={handleRegister} />;

  return (
    <div className="min-h-screen bg-[#0a0b14] text-slate-200 font-sans selection:bg-indigo-500">
      
      {/* Toast Notifications */}
      <div className="fixed top-24 right-6 z-[100] space-y-3 pointer-events-none">
        {notifications.map(n => (
          <div key={n.id} className="bg-indigo-600 text-white px-6 py-4 rounded-2xl shadow-2xl border border-indigo-400 flex items-center gap-3 animate-in slide-in-from-right duration-300 pointer-events-auto">
            <Sparkles size={18} className="text-cyan-300" />
            <span className="font-bold text-sm">{n.text}</span>
          </div>
        ))}
      </div>

      {/* Navbar Moderna */}
      <nav className="sticky top-0 z-50 bg-[#0f111a]/80 backdrop-blur-xl border-b border-white/5 px-6 py-3 flex justify-between items-center">
        <div className="flex items-center gap-3 cursor-pointer group" onClick={() => setCurrentView('feed')}>
          <div className="w-10 h-10 bg-indigo-600 rounded-xl flex items-center justify-center shadow-lg shadow-indigo-500/20 group-hover:scale-110 transition-transform">
            <Gamepad2 size={24} className="text-white" />
          </div>
          <h1 className="text-xl font-black uppercase tracking-tighter italic hidden sm:block">Subferia<span className="text-indigo-500">Hub</span></h1>
        </div>

        <div className="flex bg-white/5 p-1 rounded-2xl border border-white/5">
          {['feed', 'chat', 'friends', 'patches'].map(v => (
            <button key={v} onClick={() => setCurrentView(v)} className={`px-4 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${currentView === v ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500 hover:text-white'}`}>
              {v === 'friends' ? 'Amigos' : (v === 'feed' ? 'Feed' : (v === 'chat' ? 'Chat' : 'Patch'))}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-4">
          <div className="text-right hidden md:block">
            <p className="text-xs font-black">{currentUser.nick}</p>
            <div className="flex items-center justify-end gap-1.5">
              <span className={`w-2 h-2 rounded-full ${currentUser.status === 'Online' ? 'bg-green-500' : (currentUser.status === 'Ocupado' ? 'bg-red-500' : 'bg-slate-500')}`}></span>
              <span className="text-[9px] font-bold text-slate-500 uppercase">{currentUser.status}</span>
            </div>
          </div>
          <button onClick={() => setCurrentView('profile')} className="relative group">
            <img src={currentUser.avatar} className="w-10 h-10 rounded-full border-2 border-indigo-500 group-hover:opacity-80 transition-opacity object-cover" alt="me" />
            <div className="absolute -bottom-1 -right-1 bg-slate-900 p-1 rounded-full border border-white/10 group-hover:text-indigo-400">
              <Settings2 size={12} />
            </div>
          </button>
        </div>
      </nav>

      <main className="max-w-6xl mx-auto p-6">
        {currentView === 'feed' && (
          <FeedView 
            currentUser={currentUser} 
            posts={posts} 
            setPosts={setPosts} 
            activeMode={activeMode} 
            setActiveMode={setActiveMode} 
            blockedUsers={blockedUsers} 
            reportedPosts={reportedPosts} 
            onToggleBlock={toggleBlockUser}
            onToggleReport={toggleReportPost}
            addNotification={addNotification} 
            startChat={(n) => { setActiveChat(n); setCurrentView('chat'); }} 
          />
        )}
        
        {currentView === 'chat' && (
          <ChatView 
            currentUser={currentUser} 
            friends={friends.filter(f => f.status === 'accepted')} 
            activeChat={activeChat} 
            setActiveChat={setActiveChat} 
            chatMessages={chatMessages} 
            setChatMessages={setChatMessages} 
            showEmojiPicker={showEmojiPicker} 
            setShowEmojiPicker={setShowEmojiPicker} 
            onDeleteMessage={handleDeleteMessage}
            onDeleteConversation={handleDeleteConversation}
          />
        )}

        {currentView === 'friends' && <FriendsView friends={friends} handleAddFriend={handleAddFriend} acceptFriend={acceptFriend} removeFriend={(n) => setFriends(friends.filter(f => f.nick !== n))} startChat={(n) => { setActiveChat(n); setCurrentView('chat'); }} />}

        {currentView === 'profile' && <ProfileView user={currentUser} onUpdate={handleUpdateProfile} onLogout={() => setCurrentUser(null)} addNotification={addNotification} />}

        {currentView === 'patches' && <PatchesView isAdmin={currentUser.isAdmin} />}
      </main>
    </div>
  );
}

// --- SUB-VIEWS ---

function FeedView({ currentUser, posts, setPosts, activeMode, setActiveMode, blockedUsers, reportedPosts, onToggleBlock, onToggleReport, addNotification, startChat }) {
  const [newContent, setNewContent] = useState('');
  const [tempImage, setTempImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/jpg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onloadend = () => setTempImage(reader.result);
      reader.readAsDataURL(file);
    } else {
      addNotification("Apenas ficheiros de imagem (JPG, PNG) são permitidos.");
    }
  };

  const handlePost = (e) => {
    e.preventDefault();
    if (!newContent.trim()) return;
    const post = {
      id: Date.now(),
      author: currentUser.nick,
      elo: currentUser.elo,
      role: currentUser.role,
      content: newContent,
      mode: 'Solo/Duo',
      timestamp: 'Agora',
      image: tempImage
    };
    setPosts([post, ...posts]);
    setNewContent('');
    setTempImage(null);
    addNotification("Call publicada no Hub!");
  };

  const filteredPosts = activeMode === 'Todos' ? posts : posts.filter(p => p.mode === activeMode);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 animate-in fade-in duration-500">
      {/* Filtros */}
      <div className="lg:col-span-3">
        <div className="bg-[#161925] border border-white/5 p-6 rounded-[2rem] sticky top-28">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-4 flex items-center gap-2">
            <Filter size={14} /> Modos de Jogo
          </h3>
          <div className="space-y-2">
            {['Todos', ...MODES].map(m => (
              <button key={m} onClick={() => setActiveMode(m)} className={`w-full text-left px-4 py-3 rounded-xl text-xs font-bold transition-all ${activeMode === m ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-white/5 text-slate-400'}`}>
                {m.toUpperCase()}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Feed Principal */}
      <div className="lg:col-span-6 space-y-6">
        <div className="bg-[#161925] border border-indigo-500/20 p-6 rounded-[2.5rem] shadow-xl">
          <form onSubmit={handlePost}>
            <textarea 
              value={newContent}
              onChange={(e) => setNewContent(e.target.value)}
              placeholder="A procurar duo? Manda a tua call..."
              className="w-full bg-transparent border-none outline-none text-lg resize-none min-h-[100px] placeholder-slate-600"
            />
            
            {tempImage && (
              <div className="relative mb-4 group">
                <img src={tempImage} className="w-full h-48 object-cover rounded-2xl border border-white/10" alt="preview" />
                <button onClick={() => setTempImage(null)} className="absolute top-2 right-2 bg-red-500 p-1 rounded-full text-white shadow-lg hover:scale-110 transition-transform"><X size={14} /></button>
              </div>
            )}

            <div className="flex justify-between items-center pt-4 border-t border-white/5">
              <div className="flex gap-2">
                <input type="file" ref={fileInputRef} onChange={handleFileChange} accept="image/*" className="hidden" />
                <button type="button" onClick={() => fileInputRef.current.click()} className="p-3 bg-white/5 hover:bg-indigo-500/20 rounded-xl text-slate-400 hover:text-indigo-400 transition-all flex items-center gap-2 text-xs font-bold">
                  <ImageIcon size={18} /> ANEXAR FOTO
                </button>
              </div>
              <button type="submit" disabled={!newContent.trim()} className="bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-3 rounded-xl font-black text-xs transition-all shadow-lg disabled:opacity-50 active:scale-95">POSTAR</button>
            </div>
          </form>
        </div>

        <div className="space-y-6">
          {filteredPosts.map(post => {
            const isBlocked = blockedUsers.includes(post.author);
            const isReported = reportedPosts.includes(post.id);

            if (isBlocked) {
              return (
                <div key={post.id} className="bg-[#161925]/40 border border-red-500/20 p-5 rounded-[2rem] flex justify-between items-center animate-in slide-in-from-left-2 duration-300">
                  <div className="flex items-center gap-3 text-slate-500">
                    <EyeOff size={18} />
                    <p className="text-xs font-bold uppercase tracking-widest">Conteúdo oculto (Invocador bloqueado)</p>
                  </div>
                  <button 
                    onClick={() => onToggleBlock(post.author)}
                    className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl text-[10px] font-black transition-all"
                  >
                    <Undo2 size={12} /> DESBLOQUEAR
                  </button>
                </div>
              );
            }

            return (
              <div key={post.id} className="bg-[#161925] border border-white/5 p-6 rounded-[2.5rem] group relative hover:border-indigo-500/30 transition-all">
                <div className="flex justify-between mb-4">
                  <div className="flex items-center gap-4">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${post.author}`} className="w-12 h-12 rounded-2xl border border-white/5 bg-slate-800 object-cover" />
                    <div>
                      <h4 className="font-black text-sm flex items-center gap-2">{post.author} <span className="bg-indigo-500/20 text-indigo-400 text-[9px] px-2 py-0.5 rounded uppercase">{post.mode}</span></h4>
                      <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{post.elo} • {post.role} • {post.timestamp}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button 
                      onClick={() => onToggleReport(post.id)} 
                      className={`p-2 rounded-lg transition-all ${isReported ? 'bg-orange-500 text-white' : 'text-slate-500 hover:bg-white/5 hover:text-orange-400'}`}
                      title={isReported ? "Retirar denúncia" : "Denunciar"}
                    >
                      <Flag size={16} fill={isReported ? "currentColor" : "none"} />
                    </button>
                    <button 
                      onClick={() => onToggleBlock(post.author)} 
                      className="p-2 text-slate-500 hover:bg-red-500/10 hover:text-red-400 rounded-lg"
                      title="Bloquear utilizador"
                    >
                      <Ban size={16} />
                    </button>
                  </div>
                </div>
                <p className="text-slate-300 leading-relaxed mb-4">{post.content}</p>
                {post.image && <img src={post.image} className="w-full rounded-3xl border border-white/10 mb-4 shadow-2xl object-cover" alt="post" />}
                {post.author !== currentUser.nick && (
                  <button onClick={() => startChat(post.author)} className="w-full py-3 bg-white/5 hover:bg-indigo-600 rounded-2xl text-[10px] font-black uppercase tracking-widest text-slate-400 hover:text-white transition-all flex items-center justify-center gap-2">
                    <MessageSquare size={14} /> Iniciar Conversa
                  </button>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Lado Direito */}
      <div className="lg:col-span-3">
        <div className="bg-gradient-to-br from-indigo-900/40 to-purple-900/40 border border-indigo-500/20 p-6 rounded-[2rem] sticky top-28">
          <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-4 flex items-center gap-2"><Shield size={14} /> Hub Seguro</h3>
          <p className="text-[11px] text-slate-400 leading-relaxed">Podes desbloquear jogadores ou retirar denúncias diretamente nos cartões de publicação caso tenhas clicado por engano.</p>
        </div>
      </div>
    </div>
  );
}

function ChatView({ currentUser, friends, activeChat, setActiveChat, chatMessages, setChatMessages, showEmojiPicker, setShowEmojiPicker, onDeleteMessage, onDeleteConversation }) {
  const [chatInput, setChatInput] = useState('');

  const handleSend = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const msg = {
      id: Date.now(),
      chatWith: activeChat,
      sender: currentUser.nick,
      text: chatInput,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isMe: true
    };
    setChatMessages([...chatMessages, msg]);
    setChatInput('');
    setShowEmojiPicker(false);
  };

  const addEmoji = (emoji) => {
    setChatInput(prev => prev + emoji);
  };

  return (
    <div className="bg-[#161925] border border-white/5 h-[650px] rounded-[3rem] overflow-hidden flex shadow-2xl animate-in zoom-in-95 duration-500">
      {/* Sidebar Chat */}
      <div className="w-1/3 border-r border-white/5 bg-black/20 flex flex-col">
        <div className="p-6 border-b border-white/5">
          <h3 className="text-xs font-black text-slate-500 uppercase tracking-[0.2em] mb-4">Conversas</h3>
          <div className="space-y-2 overflow-y-auto max-h-[520px] custom-scrollbar">
            {friends.map(f => (
              <div key={f.nick} className="group relative">
                <button onClick={() => setActiveChat(f.nick)} className={`w-full flex items-center gap-3 p-3 rounded-2xl transition-all ${activeChat === f.nick ? 'bg-indigo-600 text-white shadow-lg' : 'hover:bg-white/5'}`}>
                  <div className="relative">
                    <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${f.nick}`} className="w-10 h-10 rounded-full bg-slate-800 object-cover" />
                    <div className={`absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full border-2 border-[#161925] ${f.online ? 'bg-green-500' : 'bg-slate-600'}`}></div>
                  </div>
                  <div className="text-left overflow-hidden">
                    <p className="text-xs font-black truncate">{f.nick}</p>
                    <p className={`text-[9px] font-bold uppercase ${activeChat === f.nick ? 'text-indigo-200' : 'text-slate-500'}`}>{f.online ? 'Online' : f.lastSeen}</p>
                  </div>
                </button>
                <button 
                  onClick={(e) => { e.stopPropagation(); onDeleteConversation(f.nick); }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2 bg-red-500/20 text-red-500 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-500 hover:text-white"
                  title="Apagar Conversa"
                >
                  <Eraser size={14} />
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Área de Mensagens */}
      <div className="flex-1 flex flex-col bg-slate-900/20 relative">
        {activeChat ? (
          <>
            <div className="p-6 border-b border-white/5 flex justify-between items-center bg-[#161925]/50 backdrop-blur-md z-10">
              <div className="flex items-center gap-4">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${activeChat}`} className="w-10 h-10 rounded-full bg-slate-800 object-cover" />
                <div>
                  <h4 className="font-black text-sm">{activeChat}</h4>
                  <p className="text-[10px] text-green-500 font-bold uppercase tracking-widest">Ativo agora</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => onDeleteConversation(activeChat)}
                  className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl text-[10px] font-black transition-all border border-red-500/20 shadow-lg shadow-red-500/5"
                >
                  <Trash2 size={14} /> LIMPAR CHAT
                </button>
                <button className="text-slate-500 hover:text-white p-2 bg-white/5 rounded-xl"><MoreVertical size={18} /></button>
              </div>
            </div>

            <div className="flex-1 p-6 overflow-y-auto space-y-4 custom-scrollbar">
              {chatMessages.filter(m => m.chatWith === activeChat).length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-slate-600 opacity-40">
                  <Eraser size={48} className="mb-2" />
                  <p className="text-[10px] font-black uppercase tracking-widest">Sem histórico de mensagens</p>
                </div>
              ) : (
                chatMessages.filter(m => m.chatWith === activeChat).map(m => (
                  <div key={m.id} className={`group flex flex-col ${m.isMe ? 'items-end' : 'items-start'}`}>
                    <div className="flex items-center gap-2 group">
                      {m.isMe && (
                        <button 
                          onClick={() => onDeleteMessage(m.id)}
                          className="p-1.5 text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                      <div className={`max-w-[85%] p-4 rounded-2xl text-sm shadow-md transition-all ${m.isMe ? 'bg-indigo-600 text-white rounded-br-none' : 'bg-white/5 text-slate-300 rounded-bl-none border border-white/5'}`}>
                        {m.text}
                      </div>
                      {!m.isMe && (
                        <button 
                          onClick={() => onDeleteMessage(m.id)}
                          className="p-1.5 text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                        >
                          <Trash2 size={12} />
                        </button>
                      )}
                    </div>
                    <span className="text-[9px] text-slate-600 font-bold mt-1 px-1 uppercase">{m.time}</span>
                  </div>
                ))
              )}
            </div>

            {/* Input com Emoji */}
            <div className="p-6 border-t border-white/5 bg-[#0f111a]/50 backdrop-blur-md">
              <form onSubmit={handleSend} className="relative flex items-center gap-3">
                <button type="button" onClick={() => setShowEmojiPicker(!showEmojiPicker)} className={`p-3 rounded-xl transition-all ${showEmojiPicker ? 'bg-indigo-600 text-white' : 'bg-white/5 text-slate-500 hover:text-white'}`}>
                  <Smile size={20} />
                </button>
                
                {showEmojiPicker && (
                  <div className="absolute bottom-20 left-0 bg-[#161925] border border-white/10 p-3 rounded-2xl grid grid-cols-4 gap-2 shadow-2xl animate-in slide-in-from-bottom-2 duration-200 z-50">
                    {EMOJIS.map(e => (
                      <button key={e} type="button" onClick={() => addEmoji(e)} className="text-xl hover:scale-125 transition-transform p-1">{e}</button>
                    ))}
                  </div>
                )}

                <input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  placeholder="Escreve uma mensagem..."
                  className="flex-1 bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm outline-none focus:border-indigo-500 transition-all text-white"
                />
                <button type="submit" disabled={!chatInput.trim()} className="bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-2xl shadow-lg transition-all active:scale-95 disabled:opacity-50 shadow-indigo-500/20">
                  <SendHorizontal size={20} />
                </button>
              </form>
            </div>
          </>
        ) : (
          <div className="flex-1 flex flex-col items-center justify-center text-slate-600 p-10 text-center">
            <MessageSquare size={64} className="mb-6 opacity-10" />
            <h3 className="text-xl font-black text-slate-400 uppercase tracking-widest">Hub de Mensagens</h3>
            <p className="text-[10px] mt-2 max-w-xs uppercase tracking-tighter font-bold">Seleciona um amigo para combinar a tua próxima vitória</p>
          </div>
        )}
      </div>
    </div>
  );
}

function FriendsView({ friends, handleAddFriend, acceptFriend, removeFriend, startChat }) {
  const [nickIn, setNickIn] = useState('');
  const accepted = friends.filter(f => f.status === 'accepted');
  const pending = friends.filter(f => f.status === 'pending');

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="flex flex-col md:flex-row justify-between items-center gap-6">
        <div>
          <h2 className="text-4xl font-black italic uppercase tracking-tighter flex items-center gap-4">
            <Users size={36} className="text-indigo-500" /> Lista de <span className="text-indigo-500">Invocadores</span>
          </h2>
          <p className="text-slate-500 text-xs font-black uppercase tracking-[0.3em] mt-2">Matchmaking Social</p>
        </div>
        <div className="bg-[#161925] p-2 rounded-2xl border border-white/5 flex gap-2 w-full md:w-auto">
          <input value={nickIn} onChange={e => setNickIn(e.target.value)} placeholder="Nick do Invocador..." className="bg-transparent px-4 py-2 text-xs outline-none w-full md:w-48 font-bold text-white" />
          <button onClick={() => { handleAddFriend(nickIn); setNickIn(''); }} className="bg-indigo-600 hover:bg-indigo-500 text-white px-6 py-2 rounded-xl text-[10px] font-black transition-all shadow-lg shadow-indigo-500/20">ADICIONAR</button>
        </div>
      </div>

      {pending.length > 0 && (
        <section className="bg-indigo-900/10 border border-indigo-500/20 p-8 rounded-[3rem]">
          <h3 className="text-xs font-black text-indigo-400 uppercase tracking-widest mb-6 flex items-center gap-2">
            <Clock size={16} /> Pedidos de Amizade ({pending.length})
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {pending.map(f => (
              <div key={f.nick} className="bg-[#161925] border border-white/10 p-5 rounded-3xl flex items-center justify-between group shadow-xl">
                <div className="flex items-center gap-4">
                  <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${f.nick}`} className="w-12 h-12 rounded-2xl bg-slate-800 object-cover" />
                  <p className="text-sm font-black">{f.nick}</p>
                </div>
                <div className="flex gap-2">
                  <button onClick={() => acceptFriend(f.nick)} className="p-2 bg-green-500/10 text-green-500 hover:bg-green-500 hover:text-white rounded-xl transition-all"><UserCheck size={18} /></button>
                  <button onClick={() => removeFriend(f.nick)} className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500 hover:text-white rounded-xl transition-all"><UserX size={18} /></button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {accepted.map(f => (
          <div key={f.nick} className="bg-[#161925] border border-white/5 p-8 rounded-[2.5rem] hover:border-indigo-500/40 transition-all group relative overflow-hidden shadow-2xl shadow-black/40">
             <div className={`absolute top-0 right-0 p-6 flex items-center gap-1.5`}>
               <CircleDot size={10} className={f.online ? 'text-green-500 animate-pulse' : 'text-slate-600'} />
               <span className="text-[9px] font-black text-slate-500 uppercase">{f.online ? 'Online' : 'Offline'}</span>
             </div>

             <div className="flex items-center gap-5 mb-6">
                <img src={`https://api.dicebear.com/7.x/avataaars/svg?seed=${f.nick}`} className="w-20 h-20 rounded-[2rem] bg-indigo-900/20 border-2 border-indigo-500/10 shadow-xl object-cover" />
                <div>
                  <h3 className="text-xl font-black">{f.nick}</h3>
                  <p className="text-[10px] text-indigo-400 font-bold uppercase mt-1">SQUAD MEMBER</p>
                </div>
             </div>

             <p className="text-xs text-slate-500 font-medium leading-relaxed italic mb-6 line-clamp-2">"{f.bio || 'Sem biografia definida.'}"</p>

             <div className="flex gap-3">
               <button onClick={() => startChat(f.nick)} className="flex-1 bg-indigo-600 hover:bg-indigo-500 text-white p-4 rounded-2xl text-[10px] font-black flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 transition-all">
                 <MessageSquare size={14} /> MENSAGEM
               </button>
               <button onClick={() => removeFriend(f.nick)} className="p-4 bg-white/5 hover:bg-red-500/10 text-slate-500 hover:text-red-500 rounded-2xl transition-all border border-white/5">
                 <UserMinus size={18} />
               </button>
             </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileView({ user, onUpdate, onLogout, addNotification }) {
  const [editing, setEditing] = useState(false);
  const [formData, setFormData] = useState({ 
    nick: user.nick, 
    bio: user.bio, 
    status: user.status,
    avatar: user.avatar,
    coverPhoto: user.coverPhoto
  });

  const avatarInputRef = useRef(null);
  const coverInputRef = useRef(null);

  const handleImageUpload = (e, field) => {
    const file = e.target.files[0];
    if (file && (file.type === 'image/jpeg' || file.type === 'image/jpg' || file.type === 'image/png')) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, [field]: reader.result }));
        addNotification(`A ${field === 'avatar' ? 'foto de perfil' : 'capa'} foi alterada para a pré-visualização.`);
      };
      reader.readAsDataURL(file);
    } else {
      addNotification("Apenas ficheiros de imagem (JPG, PNG) são permitidos.");
    }
  };

  const save = () => {
    onUpdate(formData);
    setEditing(false);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in zoom-in-95 duration-500">
      <div className="relative">
        
        {/* Banner / Capa do Perfil */}
        <div className="h-48 w-full bg-slate-800 rounded-[3rem] shadow-2xl overflow-hidden relative group">
           <img src={formData.coverPhoto} alt="Capa" className="w-full h-full object-cover" />
           {editing && (
             <button onClick={() => coverInputRef.current.click()} className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-xs font-black gap-2">
               <Camera size={20} /> ALTERAR CAPA
             </button>
           )}
           <input type="file" ref={coverInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'coverPhoto')} />
        </div>
        
        {/* Informações da Cabeça do Perfil */}
        <div className="px-10 -mt-16 flex flex-col md:flex-row items-end md:items-center gap-8 relative z-10">
          <div className="relative group">
            <img src={formData.avatar} className="w-40 h-40 rounded-[3rem] border-8 border-[#0a0b14] bg-slate-800 shadow-2xl object-cover" alt="Avatar" />
            {editing && (
              <button onClick={() => avatarInputRef.current.click()} className="absolute inset-0 bg-black/60 rounded-[3rem] flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-white text-[10px] font-black">
                <Camera size={24} className="mb-1" /> MUDAR AVATAR
              </button>
            )}
            <input type="file" ref={avatarInputRef} className="hidden" accept="image/*" onChange={(e) => handleImageUpload(e, 'avatar')} />
          </div>
          
          <div className="flex-1 pb-4">
             <div className="flex items-center gap-3">
               <h2 className="text-4xl font-black tracking-tighter uppercase italic">{user.nick}</h2>
               <span className="bg-indigo-500 text-white text-[9px] font-black px-2 py-1 rounded-md shadow-lg uppercase">Hub Founder</span>
             </div>
             <p className="text-slate-400 font-bold mt-1 uppercase tracking-widest text-xs flex items-center gap-2">
               <MapPin size={12} className="text-indigo-400" /> Brasil • {user.elo}
             </p>
          </div>

          <div className="flex gap-3 pb-4">
            {editing ? (
              <button onClick={save} className="bg-green-500 hover:bg-green-400 text-white px-8 py-3 rounded-2xl font-black text-xs flex items-center gap-2 transition-all shadow-xl shadow-green-500/10">
                <Save size={16} /> GRAVAR DADOS
              </button>
            ) : (
              <button onClick={() => setEditing(true)} className="bg-white/5 hover:bg-white/10 text-white px-8 py-3 rounded-2xl font-black text-xs flex items-center gap-2 transition-all border border-white/10">
                <Edit3 size={16} /> EDITAR PERFIL
              </button>
            )}
            <button onClick={onLogout} className="bg-red-500/10 hover:bg-red-500 text-red-500 hover:text-white px-4 py-3 rounded-2xl transition-all border border-red-500/20">
              <LogOut size={16} />
            </button>
          </div>
        </div>
      </div>

      {/* Conteúdo Abaixo da Capa */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-[#161925] border border-white/5 p-8 rounded-[2.5rem]">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Status Social</h3>
            <div className="space-y-6">
              <div>
                <label className="block text-[10px] font-black text-indigo-400 mb-2 uppercase tracking-widest">Disponibilidade</label>
                {editing ? (
                  <select 
                    value={formData.status} 
                    onChange={e => setFormData({...formData, status: e.target.value})}
                    className="w-full bg-[#0a0b14] border border-white/10 rounded-xl px-4 py-3 text-xs outline-none focus:border-indigo-500 text-white"
                  >
                    <option value="Online">Online</option>
                    <option value="Ocupado">Ocupado</option>
                    <option value="Invisível">Invisível</option>
                  </select>
                ) : (
                  <div className="flex items-center gap-2 px-4 py-3 bg-white/5 rounded-xl border border-white/5">
                    <div className={`w-2 h-2 rounded-full ${user.status === 'Online' ? 'bg-green-500' : (user.status === 'Ocupado' ? 'bg-red-500' : 'bg-slate-500')}`}></div>
                    <span className="text-xs font-bold">{user.status}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 space-y-6">
          <div className="bg-[#161925] border border-white/5 p-8 rounded-[2.5rem]">
            <h3 className="text-xs font-black text-slate-500 uppercase tracking-widest mb-6">Biografia</h3>
            {editing ? (
              <textarea 
                value={formData.bio}
                onChange={e => setFormData({...formData, bio: e.target.value})}
                rows="4"
                className="w-full bg-[#0a0b14] border border-white/10 rounded-2xl p-6 text-sm outline-none focus:border-indigo-500 transition-all resize-none text-white"
                placeholder="Fala um pouco sobre ti..."
              />
            ) : (
              <p className="text-slate-300 leading-relaxed text-sm italic">"{user.bio}"</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function PatchesView({ isAdmin }) {
  return (
    <div className="max-w-3xl mx-auto space-y-12 animate-in fade-in duration-500">
      <div className="text-center">
        <div className="w-20 h-20 bg-indigo-600/20 rounded-full flex items-center justify-center mx-auto mb-6 border border-indigo-500/30 animate-pulse">
          <Megaphone size={40} className="text-indigo-400" />
        </div>
        <h2 className="text-4xl font-black uppercase italic tracking-tighter">Patch <span className="text-indigo-500">Notes</span></h2>
        <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-2">Versão 1.3.0 - Segurança Reversível</p>
      </div>
      
      <div className="space-y-10">
        <div className="bg-[#161925] border border-white/5 p-8 rounded-[3rem] relative group overflow-hidden">
          <div className="absolute top-0 left-0 w-2 h-full bg-indigo-600"></div>
          <div className="flex justify-between items-start mb-6">
            <h4 className="text-2xl font-black">Matchmaking & Controlo</h4>
            <span className="bg-white/5 px-4 py-1 rounded-full text-[10px] font-black text-indigo-400">HOJE</span>
          </div>
          <p className="text-slate-300 leading-relaxed space-y-4">
            • <strong>Upload de Capa e Perfil:</strong> Agora é possível fazer upload direto do computador para a Capa e Foto de Perfil através de ficheiros (PNG, JPG).<br/>
            • <strong>Bloqueio Inteligente:</strong> Ao bloquear alguém, o conteúdo é ocultado mas podes desbloquear clicando no cartão substituto.<br/>
            • <strong>Retirar Denúncia:</strong> Clicar no ícone de bandeira novamente agora retira a denúncia enviada por erro.
          </p>
        </div>
      </div>
    </div>
  );
}

function AuthScreen({ onRegister }) {
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  const [accepted, setAccepted] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [formData, setFormData] = useState({ email: '', nick: '', elo: 'Prata', role: 'Topo' });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!accepted) return;
    setLoading(true);
    setTimeout(() => { onRegister(formData); setLoading(false); }, 1500);
  };

  return (
    <div className="min-h-screen bg-[#0a0b14] flex items-center justify-center p-6 relative overflow-hidden">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-600/10 blur-[120px] rounded-full animate-pulse"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-pink-600/10 blur-[120px] rounded-full animate-pulse"></div>

      <div className="max-w-xl w-full bg-[#161925]/80 backdrop-blur-2xl border border-white/5 p-10 md:p-14 rounded-[3.5rem] relative z-10 shadow-2xl">
        <div className="text-center mb-10">
          <div className="w-20 h-20 bg-indigo-600 mx-auto rounded-3xl flex items-center justify-center mb-6 shadow-2xl transform rotate-6 animate-bounce" style={{animationDuration: '3s'}}>
            <Gamepad2 size={40} className="text-white" />
          </div>
          <h1 className="text-3xl font-black text-white tracking-tighter uppercase italic">Subferia Hub</h1>
        </div>

        <div className="flex bg-black/40 p-1.5 rounded-2xl mb-10 border border-white/5">
          <button onClick={() => setIsLogin(true)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all ${isLogin ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500'}`}>LOGIN</button>
          <button onClick={() => setIsLogin(false)} className={`flex-1 py-3 rounded-xl text-[10px] font-black transition-all ${!isLogin ? 'bg-indigo-600 text-white shadow-lg' : 'text-slate-500'}`}>CADASTRO</button>
        </div>

        {loading ? (
          <div className="py-20 text-center space-y-6">
            <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
            <p className="text-white font-black text-xs tracking-widest animate-pulse uppercase">Conectando...</p>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-5">
              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">E-mail</label>
                <input required type="email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} className="w-full bg-[#0a0b14] border border-white/5 rounded-2xl px-6 py-4 text-sm focus:border-indigo-500 outline-none transition-all text-white" />
              </div>
              {!isLogin && (
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Nick</label>
                    <input required type="text" value={formData.nick} onChange={e => setFormData({...formData, nick: e.target.value})} className="w-full bg-[#0a0b14] border border-white/5 rounded-2xl px-6 py-4 text-sm focus:border-indigo-500 outline-none transition-all text-white" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest px-2">Rota</label>
                    <select value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="w-full bg-[#0a0b14] border border-white/5 rounded-2xl px-4 py-4 text-sm focus:border-indigo-500 outline-none text-white">
                      {ROLES.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center gap-4 pt-4 border-t border-white/5">
              <button type="button" onClick={() => setAccepted(!accepted)} className={`w-6 h-6 rounded flex items-center justify-center border-2 transition-all ${accepted ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-slate-600 text-transparent'}`}>
                <CheckCircle size={14} />
              </button>
              <p className="text-[10px] text-slate-500 font-bold leading-relaxed">
                Aceito os <button type="button" onClick={() => setShowTerms(true)} className="text-indigo-400 hover:underline transition-all">Termos de Segurança</button>.
              </p>
            </div>

            <button disabled={!accepted} className={`w-full py-5 rounded-2xl font-black text-xs tracking-[0.3em] transition-all shadow-xl ${accepted ? 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-indigo-500/20' : 'bg-slate-800 text-slate-600'}`}>
              {isLogin ? 'ENTRAR AGORA' : 'FINALIZAR REGISTRO'}
            </button>
          </form>
        )}
      </div>

      {showTerms && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md animate-in fade-in duration-300">
           <div className="max-w-2xl w-full bg-[#161925] border border-white/10 rounded-[3rem] p-10 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-full h-2 bg-indigo-600"></div>
             <button onClick={() => setShowTerms(false)} className="absolute top-6 right-6 p-2 bg-white/5 rounded-full hover:text-white transition-colors"><X size={20}/></button>
             <h2 className="text-2xl font-black uppercase mb-6 flex items-center gap-3"><Shield className="text-indigo-500" /> Termos de Segurança</h2>
             <div className="space-y-6 text-slate-400 text-xs leading-relaxed max-h-[400px] overflow-y-auto pr-4 custom-scrollbar">
                <p>1. <strong>Identidade Gaming:</strong> Ao se cadastrar, você garante que as informações de Elo e Rota condizem com sua conta oficial.</p>
                <p>2. <strong>Tolerância Zero:</strong> Qualquer forma de preconceito, discurso de ódio ou toxicidade resultará em banimento imediato sem aviso prévio.</p>
                <p>3. <strong>Privacidade:</strong> Suas conversas no chat são privadas e os históricos podem ser limpos a qualquer momento por você.</p>
                <p>4. <strong>Matchmaking:</strong> A Subferia Hub é uma plataforma de conexão, não nos responsabilizamos pela perda de PDL em jogos realizados com parceiros encontrados aqui.</p>
                <p>5. <strong>Controlo de Segurança:</strong> Podes reverter ações de bloqueio ou denúncia a qualquer momento diretamente no teu Feed.</p>
             </div>
             <button onClick={() => { setAccepted(true); setShowTerms(false); }} className="w-full mt-8 bg-indigo-600 text-white font-black py-4 rounded-2xl hover:bg-indigo-500 transition-all">ACEITAR E CONTINUAR</button>
           </div>
        </div>
      )}
    </div>
  );
}