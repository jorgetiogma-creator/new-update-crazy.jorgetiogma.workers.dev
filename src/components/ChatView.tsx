import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BarChart2,
  Bell,
  BellOff,
  Car,
  Check,
  ChevronRight,
  Clock,
  Copy,
  Crown,
  Flag,
  Forward,
  Gift,
  Hash,
  Heart,
  ImagePlus,
  Languages,
  Leaf,
  Lock,
  Megaphone,
  Mic,
  Monitor,
  MoreHorizontal,
  Palette,
  Pause,
  Pencil,
  PhoneCall,
  Pin,
  PinOff,
  Pizza,
  Play,
  Plus,
  Reply,
  Search,
  SendHorizontal,
  Settings,
  ShieldCheck,
  Smile,
  SmilePlus,
  Sparkles,
  Square,
  Star,
  Sticker,
  Trash2,
  Trophy,
  Users,
  Video,
  X,
} from 'lucide-react';
import {
  AppPreferences,
  AvatarKey,
  BadgeId,
  ChatMessage,
  DirectMessageThread,
  PublicUserProfile,
  Server,
  ServerRole,
  ServerSettingsSection,
  ThreadMessage,
  UserProfile,
} from '../types/discord';
import { BadgeArtwork, isBadgeUnlocked } from './BadgesView';
import {
  NameplateStripBackground,
  OwnerStaffInsignia,
  UserAvatar,
  VerifiedBadge,
} from './DiscordArt';
import { BoostGemIcon } from './ServerBoostView';
import { UPLOADED_STICKER_PACK, VIRAL_MEME_GIFS } from '../data/discordData';
import { getDisplayNameTextPresentation } from '../utils/displayNameStyle';
import { getServerPermissions, isOwnerIdentity, isOwnerUsername, isVerifiedAccount } from '../utils/ownerAccess';
import { sendThreadReply, subscribeToMessageThreads } from '../services/firestoreService';
import { getLanguageOption, translateChatMessageText } from '../utils/i18n';

export interface RichMessagePayload {
  content: string;
  mentionEveryone?: boolean;
  replyTo?: { messageId?: string; authorName: string; content: string };
  imageUrl?: string;
  videoUrl?: string;
  sticker?: ChatMessage['sticker'];
  audioNote?: ChatMessage['audioNote'];
  poll?: ChatPollPayload;
}

type ChatPollPayload = ChatMessage['poll'];

interface ChatViewProps {
  mode: 'dm' | 'channel';
  dm?: DirectMessageThread;
  server?: Server;
  channelId?: string;
  currentUser: UserProfile;
  dms?: DirectMessageThread[];
  allServers?: Server[];
  liveProfilesByUid?: Record<string, PublicUserProfile>;
  typingLabel?: string | null;
  appPreferences?: AppPreferences;
  parentCollectionPath?: string;
  onBackMobile: () => void;
  onSendMessage: (
    text: string,
    replyTo?: { authorName: string; content: string },
    imageUrl?: string
  ) => void;
  onSendRichMessage?: (payload: RichMessagePayload) => void;
  onEditMessage?: (messageId: string, newContent: string) => void;
  onDeleteMessage?: (messageId: string) => void;
  onTogglePinMessage?: (messageId: string) => void;
  onVotePoll?: (messageId: string, optionId: string) => void;
  onForwardMessage?: (
    msg: ChatMessage,
    target: { type: 'dm' | 'channel'; id: string; serverId?: string; label: string }
  ) => void;
  onToggleDmFavorite?: () => void;
  onToggleDmMute?: () => void;
  onToggleReaction: (messageId: string, emoji: string) => void;
  onStartCall: (video: boolean, screen?: boolean) => void;
  onJoinInviteServer?: (url: string) => void;
  onOpenNitro?: () => void;
  onOpenServerSettings?: (serverId: string, section?: ServerSettingsSection) => void;
  onUpdateNickname?: (serverId: string, nickname: string) => void;
  onClearLocalChat?: () => void;
  onBotQuickAction?: (action: NonNullable<ChatMessage['quickReplies']>[number]) => void;
  onInspectUser?: (
    userId: string,
    fallback?: Partial<PublicUserProfile>,
    roles?: ServerRole[]
  ) => void;
}

const QUICK_EMOJIS = ['🔥', '❤️', '😂', '👍', '🎉', '👀', '😎', '💀'];

const EMOJI_SECTIONS: {
  id: string;
  label: string;
  emojis: { char: string; keywords: string }[];
}[] = [
  {
    id: 'gente',
    label: 'Gente',
    emojis: [
      { char: '😀', keywords: 'feliz risa sonrisa happy' },
      { char: '😃', keywords: 'feliz risa happy' },
      { char: '😄', keywords: 'risa alegre lol' },
      { char: '😁', keywords: 'dientes sonrisa' },
      { char: '😆', keywords: 'risa lol xd' },
      { char: '😅', keywords: 'sudor nervioso risa' },
      { char: '😂', keywords: 'lol risa llanto' },
      { char: '🤣', keywords: 'lol carcajada' },
      { char: '😊', keywords: 'sonrisa tierno' },
      { char: '😇', keywords: 'angel santo' },
      { char: '😉', keywords: 'guiño' },
      { char: '😍', keywords: 'amor corazones love' },
      { char: '🥰', keywords: 'amor cariño love' },
      { char: '😘', keywords: 'beso amor kiss' },
      { char: '😋', keywords: 'rico lengua' },
      { char: '😜', keywords: 'loco guiño' },
      { char: '🤪', keywords: 'loco divertido' },
      { char: '🤨', keywords: 'sospecha ceja' },
      { char: '🧐', keywords: 'monoculo pensar' },
      { char: '🤓', keywords: 'nerd gafas' },
      { char: '😎', keywords: 'cool gafas sol' },
      { char: '🤩', keywords: 'estrella emocion' },
      { char: '🥳', keywords: 'fiesta cumpleanos happy' },
      { char: '😏', keywords: 'picaro' },
      { char: '😒', keywords: 'serio aburrido' },
      { char: '😔', keywords: 'triste sad' },
      { char: '🥺', keywords: 'porfavor ojitos sad' },
      { char: '😢', keywords: 'triste llanto sad' },
      { char: '😭', keywords: 'llorar triste sad' },
      { char: '😤', keywords: 'enojado humo' },
      { char: '😡', keywords: 'enojo furia' },
      { char: '🤯', keywords: 'mente explotada wow' },
      { char: '😳', keywords: 'sonrojado sorpresa' },
      { char: '😱', keywords: 'miedo susto scared' },
      { char: '🤗', keywords: 'abrazo hug' },
      { char: '🤔', keywords: 'pensar duda confused' },
      { char: '🤫', keywords: 'silencio shh' },
      { char: '🫡', keywords: 'saludo respeto yes' },
      { char: '🫠', keywords: 'derretido' },
      { char: '😈', keywords: 'diablo travesura' },
      { char: '💀', keywords: 'calavera muerto xd' },
      { char: '👻', keywords: 'fantasma boo' },
      { char: '🤖', keywords: 'bot robot' },
      { char: '👾', keywords: 'alien juego retro' },
      { char: '🫶', keywords: 'corazon manos amor love' },
      { char: '👍', keywords: 'bien like ok yes' },
      { char: '👎', keywords: 'mal no' },
      { char: '🙌', keywords: 'celebrar arriba' },
      { char: '👏', keywords: 'aplauso clap' },
      { char: '🤝', keywords: 'trato saludo' },
      { char: '🙏', keywords: 'gracias porfavor please' },
      { char: '👀', keywords: 'ojos mirar' },
    ],
  },
  {
    id: 'naturaleza',
    label: 'Naturaleza',
    emojis: [
      { char: '🔥', keywords: 'fuego fire lit' },
      { char: '✨', keywords: 'brillo estrella sparkle' },
      { char: '🌟', keywords: 'estrella' },
      { char: '💫', keywords: 'estrella fugaz' },
      { char: '⚡', keywords: 'rayo energia' },
      { char: '🌈', keywords: 'arcoiris' },
      { char: '☀️', keywords: 'sol' },
      { char: '🌙', keywords: 'luna noche' },
      { char: '🌸', keywords: 'flor sakura rosa' },
      { char: '🌺', keywords: 'flor' },
      { char: '🌻', keywords: 'girasol' },
      { char: '🌹', keywords: 'rosa amor' },
      { char: '🌿', keywords: 'hoja bambu' },
      { char: '🍀', keywords: 'trebol suerte' },
      { char: '🍁', keywords: 'otono hoja' },
      { char: '🐉', keywords: 'dragon' },
      { char: '🦊', keywords: 'zorro' },
      { char: '🐱', keywords: 'gato cat' },
      { char: '🐶', keywords: 'perro dog' },
      { char: '🐼', keywords: 'panda bambu' },
      { char: '🦋', keywords: 'mariposa' },
      { char: '🦆', keywords: 'pato' },
      { char: '🐰', keywords: 'conejo' },
      { char: '🐺', keywords: 'lobo' },
    ],
  },
  {
    id: 'comida',
    label: 'Comida',
    emojis: [
      { char: '🍕', keywords: 'pizza comida' },
      { char: '🍔', keywords: 'hamburguesa' },
      { char: '🍟', keywords: 'papas' },
      { char: '🍿', keywords: 'palomitas cine' },
      { char: '🧁', keywords: 'cupcake pastel' },
      { char: '🍰', keywords: 'pastel torta' },
      { char: '🎂', keywords: 'cumpleanos pastel' },
      { char: '🍩', keywords: 'dona' },
      { char: '🍪', keywords: 'galleta' },
      { char: '🍫', keywords: 'chocolate' },
      { char: '☕', keywords: 'cafe' },
      { char: '🧋', keywords: 'boba te' },
      { char: '🍵', keywords: 'te matcha' },
      { char: '🥂', keywords: 'brindis fiesta' },
      { char: '🍓', keywords: 'fresa' },
      { char: '🍒', keywords: 'cereza' },
    ],
  },
  {
    id: 'actividades',
    label: 'Actividades',
    emojis: [
      { char: '🎮', keywords: 'juego gaming mando' },
      { char: '🎯', keywords: 'diana' },
      { char: '🏆', keywords: 'trofeo ganar' },
      { char: '🥇', keywords: 'medalla oro' },
      { char: '🎧', keywords: 'musica audifonos' },
      { char: '🎤', keywords: 'microfono cantar' },
      { char: '🎸', keywords: 'guitarra rock' },
      { char: '⚽', keywords: 'futbol' },
      { char: '🏀', keywords: 'basquet' },
      { char: '🎲', keywords: 'dado juego' },
      { char: '🎉', keywords: 'fiesta celebracion' },
      { char: '🎊', keywords: 'confeti' },
      { char: '🎁', keywords: 'regalo gift' },
      { char: '🪩', keywords: 'disco fiesta' },
      { char: '🎨', keywords: 'arte pintar' },
      { char: '📸', keywords: 'camara foto' },
    ],
  },
  {
    id: 'viajes',
    label: 'Viajes',
    emojis: [
      { char: '🚀', keywords: 'cohete espacio' },
      { char: '🛸', keywords: 'ovni' },
      { char: '🪐', keywords: 'planeta saturno' },
      { char: '🌍', keywords: 'mundo tierra' },
      { char: '🏔️', keywords: 'montana' },
      { char: '🏖️', keywords: 'playa' },
      { char: '🏙️', keywords: 'ciudad' },
      { char: '🚗', keywords: 'auto carro' },
      { char: '🏎️', keywords: 'carreras' },
      { char: '✈️', keywords: 'avion' },
      { char: '🚂', keywords: 'tren' },
      { char: '⛵', keywords: 'barco' },
    ],
  },
  {
    id: 'simbolos',
    label: 'Símbolos',
    emojis: [
      { char: '❤️', keywords: 'corazon rojo amor love' },
      { char: '💜', keywords: 'corazon morado' },
      { char: '🩵', keywords: 'corazon celeste' },
      { char: '🖤', keywords: 'corazon negro' },
      { char: '🩷', keywords: 'corazon rosa' },
      { char: '❤️‍🔥', keywords: 'corazon fuego' },
      { char: '💯', keywords: 'cien perfecto' },
      { char: '✅', keywords: 'check si ok' },
      { char: '❌', keywords: 'no error' },
      { char: '💎', keywords: 'diamante joya' },
      { char: '👑', keywords: 'corona rey owner' },
      { char: '⚔️', keywords: 'espadas' },
      { char: '🛡️', keywords: 'escudo' },
      { char: '💬', keywords: 'chat mensaje' },
      { char: '🔊', keywords: 'voz audio' },
      { char: '🏴', keywords: 'bandera negra' },
    ],
  },
];

const COMPOSER_EMOJIS = EMOJI_SECTIONS.flatMap((s) => s.emojis.map((e) => e.char));

const GIF_CATEGORIES: {
  id: string;
  label: string;
  query: string;
  thumb: string;
}[] = [
  { id: 'populares', label: 'GIFs populares', query: 'populares', thumb: 'https://media.giphy.com/media/GeimqsH0TLDt4tScGw/giphy.gif' },
  { id: 'hello', label: 'hello', query: 'hello', thumb: 'https://media.giphy.com/media/ASd0Ukj0y3qMM/giphy.gif' },
  { id: 'lol', label: 'lol', query: 'lol', thumb: 'https://media.giphy.com/media/10JhviFuU2gWD6/giphy.gif' },
  { id: 'love', label: 'love', query: 'love', thumb: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif' },
  { id: 'happy birthday', label: 'happy birthday', query: 'happy birthday', thumb: 'https://media.giphy.com/media/26u4cqiYI30juCOGY/giphy.gif' },
  { id: 'thank you', label: 'thank you', query: 'thank you', thumb: 'https://media.giphy.com/media/3oEdva9BUHPIs2SkGk/giphy.gif' },
  { id: 'excited', label: 'excited', query: 'excited', thumb: 'https://media.giphy.com/media/5GoVLqeAOo6PK/giphy.gif' },
  { id: 'yes', label: 'yes', query: 'yes', thumb: 'https://media.giphy.com/media/NEvPzZ8bd1V4Y/giphy.gif' },
  { id: 'no', label: 'no', query: 'no', thumb: 'https://media.giphy.com/media/vyTnNTrs3wqQ0UIvwE/giphy.gif' },
  { id: 'sorry', label: 'sorry', query: 'sorry', thumb: 'https://media.giphy.com/media/3ohA2ZD9EkeK2AyfdK/giphy.gif' },
  { id: 'happy', label: 'happy', query: 'happy', thumb: 'https://media.giphy.com/media/13CoXDiaCcCoyk/giphy.gif' },
  { id: 'sad', label: 'sad', query: 'sad', thumb: 'https://media.giphy.com/media/9Y5BbDSkSTiY8/giphy.gif' },
  { id: 'thumbs up', label: 'thumbs up', query: 'thumbs up', thumb: 'https://media.giphy.com/media/111ebonMs90YLu/giphy.gif' },
  { id: 'scared', label: 'scared', query: 'scared', thumb: 'https://media.giphy.com/media/14ut8PhnIwzros/giphy.gif' },
  { id: 'bye', label: 'bye', query: 'bye', thumb: 'https://media.giphy.com/media/42D3CxaINsAFemFuId/giphy.gif' },
  { id: 'confused', label: 'confused', query: 'confused', thumb: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif' },
];

const EXTRA_SEARCHABLE_GIFS: {
  id: string;
  title: string;
  tags: string;
  url: string;
  emoji: string;
  animType: 'bounce' | 'float' | 'pulse' | 'wiggle' | 'glow' | 'sparkle';
}[] = [
  { id: 'g-hello-1', title: 'Hello Wave', tags: 'hello hola saludo populares', url: 'https://media.giphy.com/media/ASd0Ukj0y3qMM/giphy.gif', emoji: '👋', animType: 'bounce' },
  { id: 'g-lol-1', title: 'LOL Risa', tags: 'lol risa funny populares', url: 'https://media.giphy.com/media/10JhviFuU2gWD6/giphy.gif', emoji: '😂', animType: 'wiggle' },
  { id: 'g-love-1', title: 'Sending Love', tags: 'love amor corazon', url: 'https://media.giphy.com/media/26BRv0ThflsHCqDrG/giphy.gif', emoji: '❤️', animType: 'pulse' },
  { id: 'g-bday-1', title: 'Happy Birthday Party', tags: 'happy birthday cumpleanos fiesta', url: 'https://media.giphy.com/media/g5R9dok94mrIvplmZd/giphy.gif', emoji: '🎂', animType: 'sparkle' },
  { id: 'g-thanks-1', title: 'Thank You!', tags: 'thank you gracias', url: 'https://media.giphy.com/media/3oEdva9BUHPIs2SkGk/giphy.gif', emoji: '🙏', animType: 'float' },
  { id: 'g-excited-1', title: 'So Excited!', tags: 'excited emocionado hype populares', url: 'https://media.giphy.com/media/5GoVLqeAOo6PK/giphy.gif', emoji: '🤩', animType: 'bounce' },
  { id: 'g-no-1', title: 'No Way!', tags: 'no nope nunca', url: 'https://media.giphy.com/media/vyTnNTrs3wqQ0UIvwE/giphy.gif', emoji: '🙅', animType: 'wiggle' },
  { id: 'g-sorry-1', title: 'So Sorry', tags: 'sorry perdon disculpa', url: 'https://media.giphy.com/media/3ohA2ZD9EkeK2AyfdK/giphy.gif', emoji: '🥺', animType: 'float' },
  { id: 'g-sad-1', title: 'Sad Vibes', tags: 'sad triste llorar', url: 'https://media.giphy.com/media/9Y5BbDSkSTiY8/giphy.gif', emoji: '😢', animType: 'float' },
  { id: 'g-thumbs-1', title: 'Thumbs Up', tags: 'thumbs up yes bien ok', url: 'https://media.giphy.com/media/111ebonMs90YLu/giphy.gif', emoji: '👍', animType: 'pulse' },
  { id: 'g-scared-1', title: 'Shaking Scared', tags: 'scared miedo susto', url: 'https://media.giphy.com/media/14ut8PhnIwzros/giphy.gif', emoji: '😱', animType: 'wiggle' },
  { id: 'g-bye-1', title: 'Peace Out Bye', tags: 'bye adios chao', url: 'https://media.giphy.com/media/42D3CxaINsAFemFuId/giphy.gif', emoji: '✌️', animType: 'float' },
  { id: 'g-confused-1', title: 'Math Confused', tags: 'confused duda que', url: 'https://media.giphy.com/media/3o7btPCcdNniyf0ArS/giphy.gif', emoji: '🤔', animType: 'pulse' },
];

const SAMPLE_CHAT_PHOTOS = [
  { label: 'Arrakis', url: '/src/assets/images/banner_dune_1795280073636.jpg' },
  { label: 'Miyabi', url: '/src/assets/images/shop_miyabi_art_1795281106262.jpg' },
  { label: 'Lofi', url: '/src/assets/images/shop_lofi_plants_1795281107687.jpg' },
  { label: 'Eclipse', url: '/src/assets/images/shop_celestial_moon_art_1795352098726.jpg' },
];

const SLASH_COMMANDS: {
  cmd: string;
  desc: string;
  channelOnly?: boolean;
  badge: string;
}[] = [
  { cmd: '/everyone', desc: 'Menciona y envía notificación a todos los miembros', channelOnly: true, badge: 'Mención' },
  { cmd: '/shrug', desc: 'Envía ¯\\_(ツ)_/¯ al chat', badge: 'Texto' },
  { cmd: '/tableflip', desc: 'Envía (╯°□°)╯︵ ┻━┻ al chat', badge: 'Texto' },
  { cmd: '/poll', desc: 'Abre el creador rápido de encuestas interactivas', badge: 'Acción' },
  { cmd: '/nick', desc: 'Cambia tu apodo en este servidor (/nick NuevoApodo)', channelOnly: true, badge: 'Perfil' },
  { cmd: '/clear', desc: 'Limpia el borrador y cierra paneles abiertos', badge: 'Utilidad' },
];

const BOT_SLASH_COMMANDS: {
  cmd: string;
  desc: string;
  badge: string;
}[] = [
  { cmd: '/ayuda', desc: 'Muestra todos los comandos de Primordial', badge: 'Guía' },
  { cmd: '/orbs', desc: 'Cómo ganar Orbs gratis y consultar tu saldo', badge: 'Orbs' },
  { cmd: '/perfil', desc: 'Revisa y edita tu perfil, marco o insignias', badge: 'Perfil' },
  { cmd: '/tema', desc: 'Descubre los temas de interfaz en la Tienda', badge: 'Tema' },
  { cmd: '/voz', desc: 'Salas Drop-in rápidas y efectos de entrada', badge: 'Voz' },
  { cmd: '/estado', desc: 'Cómo poner notas rápidas o estados de actividad', badge: 'Notas' },
  { cmd: '/amigos', desc: 'Invita amigos por enlace directo o WhatsApp', badge: 'Social' },
  { cmd: '/tienda', desc: 'Personaliza marcos, temas e insignias', badge: 'Tienda' },
];

async function compressImageForChat(file: File): Promise<string> {
  const rawUrl: string = await new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => (typeof reader.result === 'string' ? resolve(reader.result) : reject());
    reader.onerror = () => reject();
    reader.readAsDataURL(file);
  });

  if (rawUrl.length <= 180_000) return rawUrl;

  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      const maxDim = 960;
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      const w = Math.max(1, Math.round(img.width * scale));
      const h = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, w, h);
      let compressed = canvas.toDataURL('image/jpeg', 0.78);
      if (compressed.length > 180_000) {
        compressed = canvas.toDataURL('image/jpeg', 0.56);
      }
      resolve(compressed);
    };
    img.onerror = () => resolve(rawUrl);
    img.src = rawUrl;
  });
}

function getDateBucket(timestamp: string): string {
  const lower = timestamp.toLowerCase();
  if (lower.startsWith('ayer')) return 'Ayer';
  if (lower.startsWith('hoy') || lower === 'ahora') return 'Hoy';
  return 'Historial';
}

function getShortTime(timestamp: string): string {
  const match = timestamp.match(/(\d{1,2}:\d{2})/);
  return match ? match[1] : timestamp;
}

function formatDuration(sec: number): string {
  const mins = Math.floor(sec / 60);
  const rem = sec % 60;
  return `${mins}:${rem.toString().padStart(2, '0')}`;
}

export const ChatView: React.FC<ChatViewProps> = ({
  mode,
  dm,
  server,
  channelId,
  currentUser,
  dms = [],
  allServers = [],
  liveProfilesByUid = {},
  typingLabel,
  appPreferences,
  parentCollectionPath,
  onBackMobile,
  onSendMessage,
  onSendRichMessage,
  onEditMessage,
  onDeleteMessage,
  onTogglePinMessage,
  onVotePoll,
  onForwardMessage,
  onToggleDmFavorite,
  onToggleDmMute,
  onToggleReaction,
  onStartCall,
  onJoinInviteServer,
  onOpenNitro,
  onOpenServerSettings,
  onUpdateNickname,
  onClearLocalChat,
  onBotQuickAction,
  onInspectUser,
}) => {
  const [input, setInput] = useState('');
  const [pendingPhotoUrl, setPendingPhotoUrl] = useState<string | null>(null);
  const [pendingVideoUrl, setPendingVideoUrl] = useState<string | null>(null);
  const [lightboxPhoto, setLightboxPhoto] = useState<string | null>(null);
  const [replyingTo, setReplyingTo] = useState<{
    messageId?: string;
    authorName: string;
    content: string;
  } | null>(null);
  const [showEmojiPicker, setShowEmojiPicker] = useState(false);
  const [pickerTab, setPickerTab] = useState<'emojis' | 'stickers' | 'gifs'>('emojis');
  const [stickerCategory, setStickerCategory] = useState<
    'Todos' | 'Expresiones' | 'Anime' | 'Reacciones' | 'Brillos' | 'Nitro Exclusivo'
  >('Todos');
  const [emojiSearch, setEmojiSearch] = useState('');
  const [gifSearch, setGifSearch] = useState('');
  const [stickerSearch, setStickerSearch] = useState('');
  const [activeEmojiCat, setActiveEmojiCat] = useState<string>('recent');
  const [recentEmojis, setRecentEmojis] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('primordial_recent_emojis_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed.slice(0, 16);
      }
    } catch {
      /* ignore */
    }
    return ['😂', '❤️', '🔥', '👍', '🥳', '😎', '🙏', '👀', '✨', '💀'];
  });
  const [recentStickerIds, setRecentStickerIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem('primordial_recent_stickers_v1');
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed.slice(0, 8);
      }
    } catch {
      /* ignore */
    }
    return [];
  });
  const [videoDurations, setVideoDurations] = useState<Record<string, number>>({});
  const [showAttachmentMenu, setShowAttachmentMenu] = useState(false);
  const [showMembers, setShowMembers] = useState(false);
  const [reactingMessageId, setReactingMessageId] = useState<string | null>(null);
  const [menuMessageId, setMenuMessageId] = useState<string | null>(null);
  const [confirmDeleteMsgId, setConfirmDeleteMsgId] = useState<string | null>(null);
  const [tappedGroupedMsgId, setTappedGroupedMsgId] = useState<string | null>(null);
  const [activeThreadMsg, setActiveThreadMsg] = useState<ChatMessage | null>(null);
  const [threadReplies, setThreadReplies] = useState<ThreadMessage[]>([]);
  const [threadDraft, setThreadDraft] = useState('');
  const [localThreads, setLocalThreads] = useState<Record<string, ThreadMessage[]>>({});
  const [editingMessageId, setEditingMessageId] = useState<string | null>(null);
  const [editDraft, setEditDraft] = useState('');
  const [copiedMessageId, setCopiedMessageId] = useState<string | null>(null);
  const [showPinnedDrawer, setShowPinnedDrawer] = useState(false);
  const [forwardingMessage, setForwardingMessage] = useState<ChatMessage | null>(null);
  const [showPollModal, setShowPollModal] = useState(false);
  const [pollQuestion, setPollQuestion] = useState('');
  const [pollOptions, setPollOptions] = useState<string[]>(['', '']);
  const [isRecordingVoice, setIsRecordingVoice] = useState(false);
  const [recordSeconds, setRecordSeconds] = useState(0);
  const [playingAudioId, setPlayingAudioId] = useState<string | null>(null);
  const [audioProgress, setAudioProgress] = useState<Record<string, number>>({});
  const [searchTerm, setSearchTerm] = useState('');
  const [showSearch, setShowSearch] = useState(false);
  const [translatedMsgs, setTranslatedMsgs] = useState<
    Record<string, { text: string; lang: string }>
  >({});
  const [translatingMsgId, setTranslatingMsgId] = useState<string | null>(null);

  const bottomRef = useRef<HTMLDivElement>(null);
  const photoInputRef = useRef<HTMLInputElement>(null);
  const videoInputRef = useRef<HTMLInputElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const swipeStartRef = useRef<{ x: number; y: number } | null>(null);
  const msgPressTimerRef = useRef<number | null>(null);
  const msgPressStartRef = useRef<{ x: number; y: number } | null>(null);
  const emojiSectionRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const recordRecentEmoji = (emojiChar: string) => {
    setRecentEmojis((prev) => {
      const next = [emojiChar, ...prev.filter((e) => e !== emojiChar)].slice(0, 16);
      try {
        localStorage.setItem('primordial_recent_emojis_v1', JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const recordRecentSticker = (stickerId: string) => {
    setRecentStickerIds((prev) => {
      const next = [stickerId, ...prev.filter((id) => id !== stickerId)].slice(0, 8);
      try {
        localStorage.setItem('primordial_recent_stickers_v1', JSON.stringify(next));
      } catch {
        /* ignore */
      }
      return next;
    });
  };

  const {
    isOwner = false,
    canManageServer = false,
    canManageChannels = false,
    canKickMembers = false,
    canManageRoles = false,
    canPinMessages = false,
  } = mode === 'channel'
    ? getServerPermissions(server, currentUser.id)
    : {
        isOwner: false,
        canManageServer: false,
        canManageChannels: false,
        canKickMembers: false,
        canManageRoles: false,
        canPinMessages: false,
      };
  const canManage = Boolean(isOwner || canManageServer);
  const canPin = Boolean(mode === 'dm' || canPinMessages || canManageServer);
  const fontSizeClass =
    appPreferences?.chatFontSize === 'small'
      ? 'text-[13.5px]'
      : appPreferences?.chatFontSize === 'large'
        ? 'text-[16px]'
        : 'text-[15px]';
  const compactChat = Boolean(appPreferences?.compactMode);
  const targetAppLang = appPreferences?.language || 'es';
  const showQuickTranslateAction = Boolean(appPreferences?.autoTranslateMessages);

  const handleTranslateMessage = async (msg: ChatMessage) => {
    if (!msg.content?.trim()) return;
    if (translatedMsgs[msg.id]?.lang === targetAppLang) {
      setTranslatedMsgs((prev) => {
        const next = { ...prev };
        delete next[msg.id];
        return next;
      });
      return;
    }
    setTranslatingMsgId(msg.id);
    try {
      const res = await translateChatMessageText(msg.content, targetAppLang);
      if (res.translated) {
        setTranslatedMsgs((prev) => ({
          ...prev,
          [msg.id]: { text: res.translated, lang: targetAppLang },
        }));
      }
    } finally {
      setTranslatingMsgId((cur) => (cur === msg.id ? null : cur));
    }
  };

  const getMemberRoles = (memberId: string): ServerRole[] => {
    if (!server?.roles) return [];
    const memberObj = server.members?.find((m) => m.uid === memberId);
    const ids = server.memberRoleIds?.[memberId] || memberObj?.roleIds || [];
    return server.roles.filter((r) => ids.includes(r.id) && r.id !== 'role-everyone');
  };

  const activeChannel =
    mode === 'channel' && server
      ? server.channels.find((c) => c.id === channelId) || server.channels[0]
      : undefined;

  const messages: ChatMessage[] =
    mode === 'dm' && dm ? dm.messages : activeChannel ? activeChannel.messages : [];

  const title = mode === 'dm' && dm ? dm.name : activeChannel ? activeChannel.name : 'general';

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages.length, dm?.id, activeChannel?.id]);

  // Subscribe to active thread replies when a thread drawer is open
  useEffect(() => {
    if (!activeThreadMsg) {
      setThreadReplies([]);
      return;
    }
    if (!parentCollectionPath) {
      setThreadReplies(localThreads[activeThreadMsg.id] || []);
      return;
    }
    const parentMsgPath = `${parentCollectionPath}/${activeThreadMsg.id}`;
    const unsub = subscribeToMessageThreads(parentMsgPath, (replies) => {
      setThreadReplies(replies);
    });
    return () => unsub();
  }, [activeThreadMsg?.id, parentCollectionPath, localThreads]);

  // Voice recording timer
  useEffect(() => {
    if (!isRecordingVoice) return;
    const t = setInterval(() => {
      setRecordSeconds((s) => (s >= 60 ? 60 : s + 1));
    }, 1000);
    return () => clearInterval(t);
  }, [isRecordingVoice]);

  // Simulated voice note playback timer
  useEffect(() => {
    if (!playingAudioId) return;
    const targetMsg = messages.find((m) => m.id === playingAudioId);
    const total = targetMsg?.audioNote?.durationSec || 5;
    const t = setInterval(() => {
      setAudioProgress((prev) => {
        const cur = prev[playingAudioId] ?? 0;
        if (cur + 1 >= total) {
          setPlayingAudioId(null);
          return { ...prev, [playingAudioId]: 0 };
        }
        return { ...prev, [playingAudioId]: cur + 1 };
      });
    }, 1000);
    return () => clearInterval(t);
  }, [playingAudioId, messages]);

  const sendRich = (payload: RichMessagePayload) => {
    if (onSendRichMessage) {
      onSendRichMessage(payload);
    } else {
      onSendMessage(payload.content, payload.replyTo, payload.imageUrl);
    }
  };

  const executeSlashOrSend = (rawText: string): boolean => {
    const trimmed = rawText.trim();
    if (!trimmed) return false;

    if (/^\/poll$/i.test(trimmed)) {
      setInput('');
      setShowPollModal(true);
      return true;
    }
    if (/^\/clear$/i.test(trimmed)) {
      setInput('');
      setShowEmojiPicker(false);
      setShowAttachmentMenu(false);
      setReplyingTo(null);
      onClearLocalChat?.();
      return true;
    }
    if (/^\/nick\s+(.+)/i.test(trimmed) && mode === 'channel' && server) {
      const nextNick = trimmed.replace(/^\/nick\s+/i, '').trim().slice(0, 32);
      if (nextNick) {
        onUpdateNickname?.(server.id, nextNick);
      }
      setInput('');
      return true;
    }

    const expanded = trimmed
      .replace(/^\/shrug$/i, '¯\\_(ツ)_/¯')
      .replace(/^\/tableflip$/i, '(╯°□°)╯︵ ┻━┻');

    const mentionEveryone =
      mode === 'channel' && /(^|\s)[@/]everyone(\s|$|[.,!?:;])/i.test(expanded);
    sendRich({
      content: expanded,
      mentionEveryone,
      replyTo: replyingTo || undefined,
      imageUrl: pendingPhotoUrl || undefined,
      videoUrl: pendingVideoUrl || undefined,
    });
    setInput('');
    setPendingPhotoUrl(null);
    setPendingVideoUrl(null);
    setReplyingTo(null);
    setShowEmojiPicker(false);
    setShowAttachmentMenu(false);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed && !pendingPhotoUrl && !pendingVideoUrl) return;
    if (trimmed) {
      executeSlashOrSend(trimmed);
      return;
    }
    sendRich({
      content: '',
      replyTo: replyingTo || undefined,
      imageUrl: pendingPhotoUrl || undefined,
      videoUrl: pendingVideoUrl || undefined,
    });
    setPendingPhotoUrl(null);
    setPendingVideoUrl(null);
    setReplyingTo(null);
    setShowEmojiPicker(false);
    setShowAttachmentMenu(false);
  };

  const handlePhotoFile = async (file: File) => {
    try {
      const compressed = await compressImageForChat(file);
      setPendingPhotoUrl(compressed);
      setShowAttachmentMenu(false);
    } catch {
      // Ignore invalid image files
    }
  };

  const handleVideoFile = (file: File) => {
    if (!file.type.startsWith('video/')) return;
    if (file.size <= 3_500_000) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setPendingVideoUrl(reader.result);
          setShowAttachmentMenu(false);
        }
      };
      reader.readAsDataURL(file);
      return;
    }
    const objUrl = URL.createObjectURL(file);
    setPendingVideoUrl(objUrl);
    setShowAttachmentMenu(false);
  };

  const handleSendThreadReply = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!activeThreadMsg) return;
    const clean = threadDraft.trim();
    if (!clean) return;
    setThreadDraft('');
    const nextCount = Math.max(activeThreadMsg.threadCount || 0, threadReplies.length) + 1;
    if (parentCollectionPath) {
      await sendThreadReply({
        parentMessagePath: `${parentCollectionPath}/${activeThreadMsg.id}`,
        currentUser,
        content: clean,
        nextThreadCount: nextCount,
      });
    } else {
      const localItem: ThreadMessage = {
        id: `thr-${Date.now()}`,
        authorId: currentUser.id,
        authorName: currentUser.displayName,
        authorAvatar: currentUser.avatar,
        authorTag: currentUser.serverTag,
        timestamp: 'Ahora',
        createdAtMs: Date.now(),
        content: clean,
      };
      setLocalThreads((prev) => ({
        ...prev,
        [activeThreadMsg.id]: [...(prev[activeThreadMsg.id] || []), localItem],
      }));
    }
  };

  const handleFinishVoiceRecording = () => {
    const dur = Math.max(2, recordSeconds);
    const waveform = Array.from({ length: 22 }, (_, idx) =>
      Math.round(25 + ((idx * 19 + dur * 13) % 70))
    );
    setIsRecordingVoice(false);
    setRecordSeconds(0);
    sendRich({
      content: '',
      replyTo: replyingTo || undefined,
      audioNote: { durationSec: dur, waveform },
    });
    setReplyingTo(null);
  };

  const handleCreatePoll = (e: React.FormEvent) => {
    e.preventDefault();
    const q = pollQuestion.trim();
    const cleanOpts = pollOptions.map((o) => o.trim()).filter(Boolean);
    if (!q || cleanOpts.length < 2) return;
    sendRich({
      content: '',
      poll: {
        question: q,
        options: cleanOpts.map((text, idx) => ({
          id: `opt-${Date.now()}-${idx}`,
          text,
          votes: [],
        })),
      },
    });
    setPollQuestion('');
    setPollOptions(['', '']);
    setShowPollModal(false);
  };

  const getHighestRole = (authorId: string): ServerRole | undefined => {
    if (mode !== 'channel' || !server) return undefined;
    const memberObj = server.members?.find((m) => m.uid === authorId);
    const roleIds = server.memberRoleIds?.[authorId] || memberObj?.roleIds || [];
    return (server.roles || []).find((r) => roleIds.includes(r.id) && r.id !== 'role-everyone');
  };

  const chatBgStyle: React.CSSProperties = (() => {
    if (mode !== 'channel' || !server) return {};
    switch (server.chatTheme) {
      case 'crimson':
        return { background: 'radial-gradient(circle at top right, #23060a 0%, #050203 70%)' };
      case 'emerald':
        return { background: 'radial-gradient(circle at top right, #041d11 0%, #020805 70%)' };
      case 'midnight':
        return { background: 'radial-gradient(circle at top right, #07142b 0%, #02050b 70%)' };
      case 'cyber':
        return { background: 'radial-gradient(circle at top right, #071c24 0%, #07030b 75%)' };
      case 'onyx':
        return { backgroundColor: '#090a0d' };
      case 'custom-photo':
        return server.chatWallpaperUrl
          ? {
              backgroundImage: `linear-gradient(rgba(0,0,0,0.72), rgba(0,0,0,0.82)), url(${server.chatWallpaperUrl})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }
          : { backgroundColor: '#111214' };
      default:
        return { backgroundColor: '#111214' };
    }
  })();

  const chatStyleMode = mode === 'channel' && server ? server.chatMessageStyle || 'classic' : 'classic';
  const accentColor = mode === 'channel' && server?.chatAccentColor ? server.chatAccentColor : '#059669';

  // Mention & /everyone & emoji autocomplete candidates (real users only)
  const mentionCandidates = useMemo(() => {
    const base: { id: string; name: string; avatar: AvatarKey; isBot: boolean; isEveryone?: boolean }[] = [];
    if (mode === 'channel') {
      base.push({
        id: 'everyone',
        name: 'everyone',
        avatar: currentUser.avatar,
        isBot: false,
        isEveryone: true,
      });
      for (const m of server?.members || []) {
        if (!base.some((b) => b.id === m.uid)) {
          base.push({ id: m.uid, name: m.displayName, avatar: m.avatar, isBot: false });
        }
      }
    }
    if (!base.some((b) => b.id === currentUser.id)) {
      base.push({
        id: currentUser.id,
        name: currentUser.displayName,
        avatar: currentUser.avatar,
        isBot: false,
      });
    }
    for (const d of dms) {
      if (!d.isGroup && !d.isBot && !base.some((b) => b.name.toLowerCase() === d.name.toLowerCase())) {
        base.push({ id: d.otherUid || d.id, name: d.name, avatar: d.avatar, isBot: false });
      }
    }
    return base;
  }, [mode, server?.members, dms, currentUser.id, currentUser.displayName, currentUser.avatar]);

  const mentionMatch = input.match(/(?:^|\s)@([^\s@]{0,20})$/);
  const filteredMentions = useMemo(() => {
    if (!mentionMatch) return [];
    const q = mentionMatch[1].toLowerCase();
    return mentionCandidates
      .filter((m) => m.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [mentionMatch, mentionCandidates]);

  const channelMatch =
    mode === 'channel' && !mentionMatch ? input.match(/(?:^|\s)#([^\s#]{0,24})$/) : null;
  const filteredChannelRefs = useMemo(() => {
    if (!channelMatch || !server?.channels) return [];
    const q = channelMatch[1].toLowerCase();
    return server.channels
      .filter((c) => c.name.toLowerCase().includes(q))
      .slice(0, 6);
  }, [channelMatch, server?.channels]);

  const slashMatch =
    !mentionMatch && !channelMatch ? input.match(/^\/([a-zA-Z0-9_-]{0,16})$/) : null;
  const filteredSlashCommands = useMemo(() => {
    if (!slashMatch) return [];
    const q = slashMatch[1].toLowerCase();
    const base = SLASH_COMMANDS.filter(
      (c) => (!c.channelOnly || mode === 'channel') && c.cmd.slice(1).includes(q)
    );
    if (mode === 'dm' && dm?.isBot) {
      const botCmds = BOT_SLASH_COMMANDS.filter((c) => c.cmd.slice(1).includes(q));
      return [...botCmds, ...base];
    }
    return base;
  }, [slashMatch, mode, dm?.isBot]);

  const emojiMatch = !mentionMatch && !channelMatch ? input.match(/(?:^|\s):([a-zA-Z0-9_]{1,20})$/) : null;
  const filteredCustomEmojis = useMemo(() => {
    if (!emojiMatch || !server?.customEmojis?.length) return [];
    const q = emojiMatch[1].toLowerCase();
    return server.customEmojis.filter((e) => e.name.toLowerCase().includes(q)).slice(0, 6);
  }, [emojiMatch, server?.customEmojis]);

  // Safe React inline parser (links, /everyone, mentions, custom emojis, markdown bold/italic/strike/code)
  const renderInlineSegment = (text: string, keyPrefix: string): React.ReactNode[] => {
    const tokenRegex =
      /(https?:\/\/[^\s<]+|`[^`]+`|\*\*[^*]+\*\*|~~[^~]+~~|\*[^*]+\*|:[a-zA-Z0-9_]+:|\/everyone\b|@[A-Za-z0-9_.\-\/\\]+)/g;
    const nodes: React.ReactNode[] = [];
    let lastIndex = 0;
    let match: RegExpExecArray | null;
    let idx = 0;

    while ((match = tokenRegex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        nodes.push(text.slice(lastIndex, match.index));
      }
      const token = match[0];
      const key = `${keyPrefix}-${idx++}`;

      if (token.startsWith('http://') || token.startsWith('https://')) {
        nodes.push(
          <a
            key={key}
            href={token}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sky-400 hover:underline break-all"
          >
            {token}
          </a>
        );
      } else if (token.startsWith('`') && token.endsWith('`') && token.length >= 2) {
        nodes.push(
          <code
            key={key}
            className="px-1.5 py-0.5 rounded-md bg-white/[0.08] border border-white/10 font-mono text-[12.5px] text-emerald-300"
          >
            {token.slice(1, -1)}
          </code>
        );
      } else if (token.startsWith('**') && token.endsWith('**') && token.length >= 4) {
        nodes.push(
          <strong key={key} className="font-bold text-white">
            {token.slice(2, -2)}
          </strong>
        );
      } else if (token.startsWith('~~') && token.endsWith('~~') && token.length >= 4) {
        nodes.push(
          <del key={key} className="line-through text-[var(--dc-text-muted)]">
            {token.slice(2, -2)}
          </del>
        );
      } else if (token.startsWith('*') && token.endsWith('*') && token.length >= 2) {
        nodes.push(
          <em key={key} className="italic">
            {token.slice(1, -1)}
          </em>
        );
      } else if (token.startsWith(':') && token.endsWith(':')) {
        const name = token.slice(1, -1);
        const found = server?.customEmojis?.find((em) => em.name === name);
        if (found) {
          nodes.push(
            found.imageUrl ? (
              <img
                key={key}
                src={found.imageUrl}
                alt={token}
                title={token}
                className="inline-block w-6 h-6 rounded-md object-cover align-middle mx-0.5 border border-white/10"
              />
            ) : (
              <span key={key} title={token} className="inline-block text-lg align-middle mx-0.5">
                {found.symbol || '😎'}
              </span>
            )
          );
        } else {
          nodes.push(token);
        }
      } else if (token.toLowerCase() === '/everyone' || token.toLowerCase() === '@everyone') {
        nodes.push(
          <span
            key={key}
            className="inline-block px-1.5 py-0 rounded bg-amber-500/25 border border-amber-400/35 text-amber-200 font-bold"
          >
            {token}
          </span>
        );
      } else if (token.startsWith('@')) {
        const handle = token.slice(1);
        const target = mentionCandidates.find(
          (m) => m.name.toLowerCase() === handle.toLowerCase()
        );
        nodes.push(
          <button
            key={key}
            type="button"
            onClick={() => {
              if (target && !target.isEveryone) {
                onInspectUser?.(target.id, {
                  displayName: target.name,
                  avatar: target.avatar,
                  isBot: target.isBot,
                });
              }
            }}
            className="inline-block px-1 py-0 rounded bg-[var(--dc-blurple)]/25 hover:bg-[var(--dc-blurple)]/40 text-[var(--dc-accent-bright)] font-semibold cursor-pointer transition-colors"
          >
            {token}
          </button>
        );
      } else {
        nodes.push(token);
      }

      lastIndex = match.index + token.length;
    }

    if (lastIndex < text.length) {
      nodes.push(text.slice(lastIndex));
    }
    return nodes;
  };

  const visibleMessages = searchTerm.trim()
    ? messages.filter(
        (m) =>
          m.content.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.authorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
          m.poll?.question.toLowerCase().includes(searchTerm.toLowerCase())
      )
    : messages;

  const pinnedMessages = messages.filter((m) => m.pinned);

  const scrollToMessage = (id: string) => {
    const el = document.getElementById(`chat-msg-${id}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    setShowPinnedDrawer(false);
  };

  return (
    <div
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (!t) return;
        swipeStartRef.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchEnd={(e) => {
        const start = swipeStartRef.current;
        const t = e.changedTouches[0];
        swipeStartRef.current = null;
        if (!start || !t) return;
        const dx = t.clientX - start.x;
        const dy = Math.abs(t.clientY - start.y);
        if (start.x < 70 && dx > 85 && dy < 48) {
          onBackMobile();
        }
      }}
      className="flex-1 flex h-full bg-[var(--dc-bg-chat)] min-w-0 overflow-hidden relative"
      style={chatBgStyle}
    >
      <input
        ref={photoInputRef}
        type="file"
        accept="image/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handlePhotoFile(f);
          e.target.value = '';
        }}
      />
      <input
        ref={videoInputRef}
        type="file"
        accept="video/*"
        className="hidden"
        onChange={(e) => {
          const f = e.target.files?.[0];
          if (f) handleVideoFile(f);
          e.target.value = '';
        }}
      />

      <div className="flex-1 flex flex-col min-w-0 h-full">
        {/* Top Chat Header (Discord Mobile Style) */}
        <header className="h-14 px-2.5 sm:px-4 border-b border-white/[0.06] flex items-center justify-between gap-2 shrink-0 bg-[#16171d]/95 backdrop-blur-md">
          <div className="flex items-center gap-2 min-w-0">
            <button
              onClick={onBackMobile}
              aria-label="Volver"
              className="md:hidden h-9 px-1.5 rounded-full hover:bg-white/10 flex items-center gap-1 text-[#e3e5e8] shrink-0 cursor-pointer"
            >
              <ArrowLeft className="w-5 h-5" />
              {(() => {
                const headerUnread =
                  mode === 'dm' ? dm?.unreadCount ?? 0 : activeChannel?.unreadCount ?? 0;
                if (headerUnread <= 0) return null;
                return (
                  <span className="min-w-[18px] h-[18px] px-1.5 rounded-full bg-[#da373c] text-white text-[10.5px] font-extrabold tabular-nums flex items-center justify-center">
                    {headerUnread > 99 ? '99+' : headerUnread}
                  </span>
                );
              })()}
            </button>

            {mode === 'dm' && dm ? (
              <button
                type="button"
                onClick={() =>
                  onInspectUser?.(dm.otherUid || dm.id, {
                    displayName: dm.name,
                    username: dm.username || dm.name.toLowerCase().replace(/\s+/g, ''),
                    avatar: dm.avatar,
                    customAvatarUrl: dm.customAvatarUrl,
                    status: dm.status,
                    decoration: dm.decoration,
                    nameplate: dm.nameplate,
                    serverTag: dm.serverTag,
                    displayNameStyle: dm.displayNameStyle,
                    displayNameColorPreset: dm.displayNameColorPreset,
                    displayNameCustomColors: dm.displayNameCustomColors,
                    displayNameGlow: dm.displayNameGlow,
                    nitroTier: dm.nitroTier,
                    isBot: dm.isBot,
                  })
                }
                className="flex items-center gap-2.5 min-w-0 text-left rounded-2xl px-1.5 py-1 -ml-1 hover:bg-white/[0.05] transition-colors cursor-pointer"
              >
                {dm.isGroup && dm.customIconUrl ? (
                  <div className="w-8 h-8 rounded-full overflow-hidden border border-white/15 shrink-0">
                    <img src={dm.customIconUrl} alt={dm.name} className="w-full h-full object-cover" />
                  </div>
                ) : dm.isGroup && dm.groupEmoji ? (
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm border border-white/15 shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${dm.groupColor || '#059669'} 0%, #07110d 100%)`,
                    }}
                  >
                    <span>{dm.groupEmoji}</span>
                  </div>
                ) : (
                  <UserAvatar
                    avatar={dm.avatar}
                    customAvatarUrl={dm.customAvatarUrl}
                    status={dm.status}
                    decoration={dm.decoration || 'none'}
                    size="sm"
                    borderColor="#16171d"
                  />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-1">
                    {(() => {
                      const hasCustomColor = Boolean(
                        dm.displayNameColorPreset && dm.displayNameColorPreset !== 'none'
                      );
                      const dmHeaderPres =
                        !dm.isGroup &&
                        !dm.isBot &&
                        (hasCustomColor ||
                          (dm.displayNameStyle && dm.displayNameStyle !== 'default') ||
                          dm.displayNameGlow)
                          ? getDisplayNameTextPresentation({
                              style: dm.displayNameStyle,
                              colorPreset: dm.displayNameColorPreset,
                              customColors: dm.displayNameCustomColors,
                              glow: dm.displayNameGlow,
                              nitroUnlocked: dm.nitroTier !== 'none' || hasCustomColor,
                            })
                          : null;
                      return (
                        <h2
                          className={`text-[15.5px] truncate ${
                            dmHeaderPres
                              ? dmHeaderPres.className
                              : 'font-display font-bold text-white'
                          }`}
                          style={dmHeaderPres ? dmHeaderPres.style : undefined}
                        >
                          {dm.name}
                        </h2>
                      );
                    })()}
                    {!dm.isGroup && !dm.isBot && isVerifiedAccount(dm.username) && (
                      <VerifiedBadge size="sm" />
                    )}
                    {dm.serverTag && (
                      <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-semibold text-[var(--dc-text-secondary)] shrink-0">
                        {dm.serverTag}
                      </span>
                    )}
                    {dm.isBot && (
                      <img
                        src="/assets/bot-badge.png"
                        alt="Bot"
                        referrerPolicy="no-referrer"
                        className="w-4.5 h-4.5 object-contain shrink-0"
                      />
                    )}
                    <ChevronRight className="w-4 h-4 text-[#949ba4] shrink-0" />
                  </div>
                  {typingLabel && (
                    <p className="text-[11px] text-[#3dd67d] truncate leading-none mt-0.5 font-medium">
                      {typingLabel}
                    </p>
                  )}
                </div>
              </button>
            ) : (
              <div className="flex items-center gap-1.5 min-w-0">
                {activeChannel?.type === 'announcement' ? (
                  <Megaphone className="w-5 h-5 text-[#949ba4] shrink-0" />
                ) : (
                  <Hash className="w-5 h-5 text-[#949ba4] shrink-0" />
                )}
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <h2 className="font-display font-bold text-[15.5px] text-white truncate">
                      {title}
                    </h2>
                    <ChevronRight className="w-4 h-4 text-[#949ba4] shrink-0" />
                    {server && (
                      <span className="hidden md:inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#23a55a]/15 text-[#3dd67d] text-[10.5px] font-bold tabular-nums shrink-0 ml-1">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#23a55a]" />
                        {server.onlineCount.toLocaleString('es-ES')} en línea
                      </span>
                    )}
                  </div>
                  {activeChannel?.topic && (
                    <p className="hidden sm:block text-[11px] text-[#949ba4] truncate">
                      {activeChannel.topic}
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>

          {/* Right Header Controls */}
          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={() => onStartCall(false)}
              title="Iniciar llamada de voz"
              className="w-9 h-9 rounded-full bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8] flex items-center justify-center cursor-pointer transition-colors"
            >
              <PhoneCall className="w-[16.5px] h-[16.5px]" />
            </button>
            <button
              onClick={() => onStartCall(true)}
              title="Iniciar videollamada"
              className="w-9 h-9 rounded-full bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8] flex items-center justify-center cursor-pointer transition-colors"
            >
              <Video className="w-[17px] h-[17px]" />
            </button>
            <button
              onClick={() => setShowSearch((s) => !s)}
              title="Buscar en el chat"
              className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                showSearch
                  ? 'bg-[#5865f2] text-white'
                  : 'bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8]'
              }`}
            >
              <Search className="w-[16.5px] h-[16.5px]" />
            </button>
            <button
              onClick={() => setShowPinnedDrawer((p) => !p)}
              title="Mensajes fijados"
              className={`hidden sm:flex relative w-9 h-9 rounded-full items-center justify-center cursor-pointer transition-colors ${
                showPinnedDrawer
                  ? 'bg-[#5865f2] text-white'
                  : 'bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8]'
              }`}
            >
              <Pin className="w-[16px] h-[16px]" />
              {pinnedMessages.length > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1 rounded-full bg-[#da373c] text-white text-[10px] font-bold tabular-nums flex items-center justify-center">
                  {pinnedMessages.length}
                </span>
              )}
            </button>
            <button
              onClick={() => onStartCall(false, true)}
              title="Compartir pantalla"
              className="hidden md:flex w-9 h-9 rounded-full bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8] items-center justify-center cursor-pointer transition-colors"
            >
              <Monitor className="w-[16.5px] h-[16.5px]" />
            </button>
            {mode === 'dm' && dm && (
              <>
                <button
                  onClick={onToggleDmFavorite}
                  title={dm.favorite ? 'Quitar de favoritos' : 'Añadir a favoritos'}
                  className={`hidden md:flex w-9 h-9 rounded-full items-center justify-center cursor-pointer transition-colors ${
                    dm.favorite ? 'text-amber-400 bg-amber-400/15' : 'bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8]'
                  }`}
                >
                  <Star className={`w-[16px] h-[16px] ${dm.favorite ? 'fill-amber-400' : ''}`} />
                </button>
                <button
                  onClick={onToggleDmMute}
                  title={dm.muted ? 'Activar notificaciones' : 'Silenciar conversación'}
                  className={`hidden md:flex w-9 h-9 rounded-full items-center justify-center cursor-pointer transition-colors ${
                    dm.muted ? 'text-red-400 bg-red-500/15' : 'bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8]'
                  }`}
                >
                  {dm.muted ? (
                    <BellOff className="w-[16px] h-[16px]" />
                  ) : (
                    <Bell className="w-[16px] h-[16px]" />
                  )}
                </button>
              </>
            )}
            {mode === 'channel' && server && onOpenServerSettings && (
              <>
                {canManage && (
                  <button
                    onClick={() => onOpenServerSettings(server.id, 'vista-general')}
                    title="Diseños de chat del servidor"
                    className="hidden md:flex w-9 h-9 rounded-full bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8] items-center justify-center cursor-pointer transition-colors"
                  >
                    <Palette className="w-[16.5px] h-[16.5px]" />
                  </button>
                )}
                <button
                  onClick={() => onOpenServerSettings(server.id, 'menu')}
                  title={canManage ? 'Ajustes del servidor' : 'Información y miembros'}
                  className="hidden sm:flex w-9 h-9 rounded-full bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8] items-center justify-center cursor-pointer transition-colors"
                >
                  <Settings className="w-[16.5px] h-[16.5px]" />
                </button>
              </>
            )}
            {mode === 'channel' && (
              <button
                onClick={() => setShowMembers((m) => !m)}
                title="Mostrar lista de miembros"
                className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  showMembers
                    ? 'bg-[#5865f2] text-white'
                    : 'bg-[#21232c] hover:bg-[#2b2d38] text-[#e3e5e8]'
                }`}
              >
                <Users className="w-[16.5px] h-[16.5px]" />
              </button>
            )}
          </div>
        </header>

        {/* Search Subbar */}
        {showSearch && (
          <div className="px-4 py-2 bg-[var(--dc-bg-sidebar)] border-b border-[var(--dc-border)] flex items-center gap-2">
            <Search className="w-4 h-4 text-[var(--dc-text-muted)]" />
            <input
              type="text"
              autoFocus
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Buscar mensajes, autores o encuestas..."
              className="flex-1 bg-transparent text-sm text-[var(--dc-text-primary)] placeholder:text-[var(--dc-text-muted)] focus:outline-none"
            />
            {searchTerm && (
              <span className="text-[11px] text-[var(--dc-text-muted)] tabular-nums">
                {visibleMessages.length} resultados
              </span>
            )}
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="text-xs text-[var(--dc-text-muted)] hover:text-white cursor-pointer"
              >
                Limpiar
              </button>
            )}
          </div>
        )}

        {/* Pinned Messages Drawer */}
        {showPinnedDrawer && (
          <div className="px-4 py-3 bg-[#111217] border-b border-white/10 max-h-60 overflow-y-auto space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-zinc-300">
                <Pin className="w-3.5 h-3.5 text-[var(--dc-accent-mint)]" />
                <span>Mensajes fijados ({pinnedMessages.length})</span>
              </div>
              <button
                onClick={() => setShowPinnedDrawer(false)}
                className="p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            {pinnedMessages.length === 0 ? (
              <p className="text-xs text-zinc-400 py-2">
                Aún no hay mensajes fijados en este chat. Usa el menú de un mensaje para fijarlo.
              </p>
            ) : (
              pinnedMessages.map((pm) => (
                <div
                  key={pm.id}
                  className="p-2.5 rounded-xl bg-white/[0.04] border border-white/10 flex items-start justify-between gap-2"
                >
                  <button
                    type="button"
                    onClick={() => scrollToMessage(pm.id)}
                    className="flex-1 min-w-0 text-left cursor-pointer"
                  >
                    <p className="text-xs font-bold text-white">
                      {pm.authorName}{' '}
                      <span className="text-[10px] font-normal text-zinc-400">{pm.timestamp}</span>
                    </p>
                    <p className="text-xs text-zinc-300 line-clamp-2 mt-0.5">
                      {pm.content || (pm.poll ? `Encuesta: ${pm.poll.question}` : 'Archivo adjunto')}
                    </p>
                  </button>
                  {(canPin || pm.authorId === currentUser.id || pm.authorId === 'me') && (
                    <button
                      type="button"
                      onClick={() => onTogglePinMessage?.(pm.id)}
                      title="Desfijar"
                      className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-400 hover:text-white cursor-pointer shrink-0"
                    >
                      <PinOff className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))
            )}
          </div>
        )}

        {/* Messages Scroll Area */}
        <div className="flex-1 overflow-y-auto px-3 md:px-4 py-4">
          {/* Welcome banner */}
          <div className="pb-4 mb-3 border-b border-[var(--dc-border)]">
            {mode === 'dm' && dm ? (
              <div className="space-y-2">
                <UserAvatar
                  avatar={dm.avatar}
                  status={dm.status}
                  decoration={dm.decoration || 'none'}
                  size="xl"
                  borderColor="var(--dc-bg-chat)"
                />
                {(() => {
                  const hasCustomColor = Boolean(
                    dm.displayNameColorPreset && dm.displayNameColorPreset !== 'none'
                  );
                  const dmWelcomePres =
                    !dm.isGroup &&
                    !dm.isBot &&
                    (hasCustomColor ||
                      (dm.displayNameStyle && dm.displayNameStyle !== 'default') ||
                      dm.displayNameGlow)
                      ? getDisplayNameTextPresentation({
                          style: dm.displayNameStyle,
                          colorPreset: dm.displayNameColorPreset,
                          customColors: dm.displayNameCustomColors,
                          glow: dm.displayNameGlow,
                          nitroUnlocked: dm.nitroTier !== 'none' || hasCustomColor,
                        })
                      : null;
                  return (
                    <h3
                      className={`text-2xl ${
                        dmWelcomePres
                          ? dmWelcomePres.className
                          : 'font-display font-bold text-[var(--dc-text-primary)]'
                      }`}
                      style={dmWelcomePres ? dmWelcomePres.style : undefined}
                    >
                      {dm.name}
                    </h3>
                  );
                })()}
                <p className="text-sm text-[var(--dc-text-muted)]">
                  {dm.isBot ? (
                    <>
                      Tu asistente oficial de bienvenida en Primordial. Escribe{' '}
                      <code className="px-1.5 py-0.5 rounded bg-white/10 text-purple-200 font-mono text-xs">/ayuda</code>{' '}
                      o usa los accesos interactivos de abajo.
                    </>
                  ) : (
                    <>
                      Este es el comienzo de tu historial de mensajes directos con{' '}
                      <strong className="text-[var(--dc-text-secondary)]">{dm.name}</strong>.
                    </>
                  )}
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="w-14 h-14 rounded-full bg-[var(--dc-bg-elevated)] flex items-center justify-center">
                  <Hash className="w-8 h-8 text-[var(--dc-text-primary)]" />
                </div>
                <h3 className="font-display font-bold text-2xl text-[var(--dc-text-primary)]">
                  ¡Te damos la bienvenida a #{title}!
                </h3>
                <p className="text-sm text-[var(--dc-text-muted)]">
                  Aquí empieza el canal #{title} de {server?.name}.
                </p>
              </div>
            )}
          </div>

          <div className="space-y-1">
            {(() => {
              const activeUnreadCount =
                mode === 'dm' ? dm?.unreadCount ?? 0 : activeChannel?.unreadCount ?? 0;
              const unreadStartIdx =
                activeUnreadCount > 0 && visibleMessages.length > 0
                  ? Math.max(0, visibleMessages.length - Math.min(activeUnreadCount, visibleMessages.length))
                  : -1;

              return visibleMessages.map((msg, idx) => {
                const prevMsg = idx > 0 ? visibleMessages[idx - 1] : null;
                const dateBucket = getDateBucket(msg.timestamp);
                const prevDateBucket = prevMsg ? getDateBucket(prevMsg.timestamp) : null;
                const showDateDivider = idx === 0 || dateBucket !== prevDateBucket;

                const withinFiveMinutes =
                  prevMsg?.createdAtMs && msg.createdAtMs
                    ? Math.abs(msg.createdAtMs - prevMsg.createdAtMs) < 300_000
                    : true;

                const isGrouped =
                  !showDateDivider &&
                  idx !== unreadStartIdx &&
                  chatStyleMode !== 'bubbles' &&
                  !compactChat &&
                  prevMsg !== null &&
                  prevMsg.authorId === msg.authorId &&
                  withinFiveMinutes &&
                  !msg.replyTo &&
                  !msg.forwardedFrom &&
                  !msg.embed &&
                  !msg.poll &&
                  !msg.sticker;

                const isMe = msg.authorId === currentUser.id || msg.authorId === 'me';
                const displayAvatar = isMe ? currentUser.avatar : msg.authorAvatar;
                const displayDeco = isMe
                  ? currentUser.decoration
                  : mode === 'dm' && (dm?.otherUid === msg.authorId || dm?.id === msg.authorId)
                    ? dm.decoration || 'none'
                    : 'none';
                const authorRole = getHighestRole(msg.authorId);
                const isEditing = editingMessageId === msg.id;
                const isPlayingThis = playingAudioId === msg.id;
                const currentAudioPos = audioProgress[msg.id] ?? 0;
                const showTappedTime = tappedGroupedMsgId === msg.id;

                return (
                  <React.Fragment key={msg.id}>
                    {showDateDivider && (
                      <div className="flex items-center gap-3 my-3">
                        <div className="h-px flex-1 bg-white/[0.07]" />
                        <span className="text-[11px] font-bold text-[#949ba4] px-2">
                          {dateBucket}
                        </span>
                        <div className="h-px flex-1 bg-white/[0.07]" />
                      </div>
                    )}

                    {idx === unreadStartIdx && (
                      <div className="flex items-center my-2.5 select-none">
                        <div className="h-[1px] flex-1 bg-[#f23f43]/80" />
                        <span className="px-2 py-0.5 rounded-full bg-[#f23f43] text-white text-[9.5px] font-extrabold tracking-wider uppercase">
                          NUEVOS MENSAJES
                        </span>
                        <div className="h-[1px] w-3 bg-[#f23f43]/80" />
                      </div>
                    )}

                    <div
                      id={`chat-msg-${msg.id}`}
                      onPointerDown={(e) => {
                        if (e.button === 2) return;
                        msgPressStartRef.current = { x: e.clientX, y: e.clientY };
                        if (msgPressTimerRef.current) window.clearTimeout(msgPressTimerRef.current);
                        msgPressTimerRef.current = window.setTimeout(() => {
                          setMenuMessageId(msg.id);
                          setReactingMessageId(null);
                        }, 460);
                      }}
                      onPointerMove={(e) => {
                        const s = msgPressStartRef.current;
                        if (!s || !msgPressTimerRef.current) return;
                        if (Math.abs(e.clientX - s.x) > 10 || Math.abs(e.clientY - s.y) > 10) {
                          window.clearTimeout(msgPressTimerRef.current);
                          msgPressTimerRef.current = null;
                        }
                      }}
                      onPointerUp={() => {
                        if (msgPressTimerRef.current) {
                          window.clearTimeout(msgPressTimerRef.current);
                          msgPressTimerRef.current = null;
                        }
                      }}
                      onPointerCancel={() => {
                        if (msgPressTimerRef.current) {
                          window.clearTimeout(msgPressTimerRef.current);
                          msgPressTimerRef.current = null;
                        }
                      }}
                      onDoubleClick={() => onToggleReaction(msg.id, '❤️')}
                      onClick={() => {
                        if (isGrouped) {
                          setTappedGroupedMsgId((cur) => (cur === msg.id ? null : msg.id));
                        }
                      }}
                    className={`group relative flex items-start gap-3 transition-colors select-text ${
                      isGrouped ? (compactChat ? 'mt-0' : 'mt-0.5') : compactChat ? 'mt-2' : 'mt-3'
                    } ${
                      msg.mentionEveryone
                        ? 'bg-amber-500/[0.08] border-l-2 border-amber-400 pl-2 rounded-r-xl'
                        : msg.pinned
                          ? 'bg-amber-500/[0.04] rounded-xl'
                          : ''
                    } ${
                      chatStyleMode === 'bubbles'
                        ? 'p-3 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)]'
                        : chatStyleMode === 'compact' || compactChat
                        ? 'py-0.5 px-2 -mx-2 rounded-lg hover:bg-white/[0.03]'
                        : 'py-1 px-2 -mx-2 rounded-xl hover:bg-white/[0.03]'
                    }`}
                    style={
                      chatStyleMode === 'bubbles' && isMe
                        ? { borderColor: `${accentColor}55`, backgroundColor: `${accentColor}14` }
                        : undefined
                    }
                  >
                    {/* Left gutter: Avatar or subtle timestamp for grouped messages */}
                    {isGrouped ? (
                      <div className="w-10 shrink-0 flex items-center justify-end pr-1 pt-1">
                        <span
                          className={`${
                            showTappedTime ? 'opacity-100 text-[#b5bac1]' : 'opacity-0 group-hover:opacity-100 text-[var(--dc-text-muted)]'
                          } text-[10px] tabular-nums select-none transition-opacity`}
                        >
                          {getShortTime(msg.timestamp)}
                        </span>
                      </div>
                    ) : (
                      <button
                        type="button"
                        onClick={() =>
                          onInspectUser?.(
                            msg.authorId,
                            {
                              displayName: msg.authorName,
                              avatar: msg.authorAvatar,
                              serverTag: msg.authorTag,
                              isBot: msg.authorIsBot,
                            },
                            getMemberRoles(msg.authorId)
                          )
                        }
                        className="mt-0.5 shrink-0 text-left cursor-pointer hover:opacity-90 active:scale-95 transition-transform"
                      >
                        <UserAvatar
                          avatar={displayAvatar}
                          customAvatarUrl={isMe ? currentUser.customAvatarUrl : undefined}
                          decoration={displayDeco}
                          size={chatStyleMode === 'compact' || compactChat ? 'sm' : 'md'}
                          showStatus={false}
                        />
                      </button>
                    )}

                    <div className="flex-1 min-w-0">
                      {/* Discord Curved Reply Connector */}
                      {msg.replyTo && (
                        <div className="flex items-end gap-1.5 mb-1 -ml-8 pl-2">
                          <span className="w-6 h-3 border-t-2 border-l-2 border-[#4e5058] rounded-tl-xl shrink-0 mb-0.5" />
                          <div className="inline-flex items-center gap-1.5 text-xs text-[var(--dc-text-secondary)] max-w-full min-w-0">
                            <Reply className="w-3 h-3 shrink-0 text-[var(--dc-accent-mint)]" />
                            <span className="font-semibold text-[var(--dc-text-primary)] shrink-0">
                              @{msg.replyTo.authorName}
                            </span>
                            <span className="truncate text-[var(--dc-text-muted)]">
                              {msg.replyTo.content || 'Archivo adjunto'}
                            </span>
                          </div>
                        </div>
                      )}

                      {/* Forwarded Header */}
                      {msg.forwardedFrom && (
                        <div className="flex items-center gap-1.5 text-[11px] text-zinc-400 mb-1 italic">
                          <Forward className="w-3 h-3 shrink-0" />
                          <span>
                            Reenviado de <strong>{msg.forwardedFrom.authorName}</strong> (
                            {msg.forwardedFrom.originLabel})
                          </span>
                        </div>
                      )}

                      {/* Author Line */}
                      {!isGrouped && (
                        <div className="flex items-baseline gap-2 flex-wrap">
                          {(() => {
                              const liveAuthor = !isMe
                                ? liveProfilesByUid[msg.authorId] ||
                                  (mode === 'dm' && dm && !dm.isGroup ? dm : undefined)
                                : undefined;
                              const authorStyleSource = isMe ? currentUser : liveAuthor;
                              const hasCustomAuthorColor = Boolean(
                                authorStyleSource?.displayNameColorPreset &&
                                  authorStyleSource.displayNameColorPreset !== 'none'
                              );
                              const hasAuthorStyling = Boolean(
                                authorStyleSource &&
                                  (hasCustomAuthorColor ||
                                    (authorStyleSource.displayNameStyle &&
                                      authorStyleSource.displayNameStyle !== 'default') ||
                                    authorStyleSource.displayNameGlow)
                              );
                              const authorNamePres = hasAuthorStyling && authorStyleSource
                                ? getDisplayNameTextPresentation({
                                    style: authorStyleSource.displayNameStyle,
                                    colorPreset: authorStyleSource.displayNameColorPreset,
                                    customColors: authorStyleSource.displayNameCustomColors,
                                    glow: authorStyleSource.displayNameGlow,
                                    nitroUnlocked:
                                      authorStyleSource.nitroTier !== 'none' ||
                                      hasCustomAuthorColor,
                                    fallbackColor: authorRole?.color || 'var(--dc-text-primary)',
                                  })
                                : null;
                              const useCustomGradient =
                                Boolean(authorNamePres) &&
                                hasCustomAuthorColor &&
                                (authorStyleSource?.nitroTier !== 'none' || hasCustomAuthorColor);

                              return (
                                <span
                                  onClick={() =>
                                    onInspectUser?.(
                                      msg.authorId,
                                      {
                                        displayName: msg.authorName,
                                        avatar: msg.authorAvatar,
                                        serverTag: msg.authorTag,
                                        isBot: msg.authorIsBot,
                                      },
                                      getMemberRoles(msg.authorId)
                                    )
                                  }
                                  className={`text-[15px] cursor-pointer hover:underline ${
                                    authorNamePres ? authorNamePres.className : 'font-semibold'
                                  }`}
                                  style={
                                    useCustomGradient && authorNamePres
                                      ? authorNamePres.style
                                      : authorRole?.gradientColors
                                      ? {
                                          backgroundImage: `linear-gradient(90deg, ${authorRole.gradientColors[0]}, ${authorRole.gradientColors[1]})`,
                                          WebkitBackgroundClip: 'text',
                                          color: 'transparent',
                                          ...(authorNamePres?.style.textShadow
                                            ? { textShadow: authorNamePres.style.textShadow }
                                            : {}),
                                        }
                                      : {
                                          color: authorRole?.color || 'var(--dc-text-primary)',
                                          ...(authorNamePres?.style.textShadow
                                            ? { textShadow: authorNamePres.style.textShadow }
                                            : {}),
                                        }
                                  }
                                >
                                  {isMe
                                    ? (mode === 'channel' && server
                                        ? currentUser.perServerProfiles?.[server.id]?.nickname
                                        : undefined) || currentUser.displayName
                                    : msg.authorName}
                                </span>
                              );
                            })()}
                          {(() => {
                            const liveProfile = !isMe ? liveProfilesByUid[msg.authorId] : undefined;
                            const authorUsername = isMe
                              ? currentUser.username
                              : liveProfile?.username ||
                                (mode === 'dm' && dm && !dm.isGroup ? dm.username : undefined) ||
                                server?.members?.find((m) => m.uid === msg.authorId)?.username;
                            const primaryBadgeId: BadgeId | undefined = isMe
                              ? (currentUser.equippedBadgeIds || []).find((id) =>
                                  isBadgeUnlocked(id as BadgeId, currentUser)
                                ) as BadgeId | undefined
                              : (liveProfile?.badgeIds?.[0] as BadgeId | undefined);
                            const isOwnerAuthor =
                              !msg.authorIsBot &&
                              (isOwnerUsername(authorUsername) ||
                                (isMe &&
                                  isOwnerIdentity({
                                    username: currentUser.username,
                                    email: currentUser.email,
                                  })));
                            const tagText = isMe
                              ? currentUser.serverTag ||
                                (isOwnerIdentity({
                                  username: currentUser.username,
                                  email: currentUser.email,
                                })
                                  ? '👑 Owner'
                                  : undefined)
                              : msg.authorTag ||
                                liveProfile?.serverTag ||
                                (isOwnerUsername(authorUsername) ? '👑 Owner' : undefined);
                            return (
                              <>
                                {!msg.authorIsBot && isVerifiedAccount(authorUsername) && (
                                  <VerifiedBadge size="sm" />
                                )}
                                {isOwnerAuthor && <OwnerStaffInsignia size="sm" />}
                                {primaryBadgeId && (
                                  <span className="inline-flex items-center self-center shrink-0">
                                    <BadgeArtwork
                                      badgeId={primaryBadgeId}
                                      unlocked
                                      user={isMe ? currentUser : undefined}
                                      customBg={isMe ? currentUser.ownerBadgeBg : liveProfile?.ownerBadgeBg}
                                      size="sm"
                                    />
                                  </span>
                                )}
                                {authorRole && (
                                  <span
                                    className="px-1.5 py-[1px] rounded-md text-[10px] font-bold bg-white/[0.07] border border-white/10"
                                    style={{ color: authorRole.color }}
                                  >
                                    {authorRole.name}
                                  </span>
                                )}
                                {tagText && (
                                  <span className="px-1.5 py-0.5 rounded bg-white/10 text-[10px] font-semibold text-[var(--dc-text-secondary)]">
                                    {tagText}
                                  </span>
                                )}
                              </>
                            );
                          })()}
                          {msg.authorIsBot && (
                            <img
                              src="/assets/bot-badge.png"
                              alt="Bot"
                              referrerPolicy="no-referrer"
                              className="w-5 h-5 object-contain shrink-0"
                            />
                          )}
                          <span className="text-[11px] text-[var(--dc-text-muted)] tabular-nums">
                            {msg.timestamp}
                          </span>
                          {msg.pinned && (
                            <span className="inline-flex items-center gap-0.5 text-[10px] font-semibold text-amber-300">
                              <Pin className="w-2.5 h-2.5" /> Fijado
                            </span>
                          )}
                        </div>
                      )}

                      {/* Content or Inline Editor */}
                      {isEditing ? (
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            const trimmed = editDraft.trim();
                            if (trimmed && onEditMessage) {
                              onEditMessage(msg.id, trimmed);
                            }
                            setEditingMessageId(null);
                          }}
                          className="mt-1 space-y-1.5"
                        >
                          <input
                            type="text"
                            autoFocus
                            value={editDraft}
                            onChange={(e) => setEditDraft(e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Escape') setEditingMessageId(null);
                            }}
                            className="w-full bg-[var(--dc-bg-input)] border border-[var(--dc-accent-mint)] rounded-xl px-3 py-1.5 text-sm text-[var(--dc-text-primary)] focus:outline-none"
                          />
                          <div className="flex items-center gap-2 text-[11px]">
                            <button
                              type="button"
                              onClick={() => setEditingMessageId(null)}
                              className="text-[var(--dc-text-muted)] hover:text-white cursor-pointer"
                            >
                              Cancelar (Esc)
                            </button>
                            <button
                              type="submit"
                              className="text-[var(--dc-accent-mint)] font-bold hover:underline cursor-pointer"
                            >
                              Guardar cambios (Enter)
                            </button>
                          </div>
                        </form>
                      ) : (
                        msg.content && (
                          <div>
                            <p className={`${fontSizeClass} leading-relaxed text-[var(--dc-text-primary)]/95 whitespace-pre-wrap break-words mt-0.5`}>
                              {renderInlineSegment(msg.content, msg.id)}
                              {msg.edited && (
                                <span className="text-[10.5px] text-[var(--dc-text-muted)] ml-1.5">
                                  (editado)
                                </span>
                              )}
                            </p>
                            {translatedMsgs[msg.id] && (
                              <div className="mt-1.5 px-2.5 py-1.5 rounded-xl bg-[var(--dc-blurple)]/12 border border-[var(--dc-accent-mint)]/28 text-xs text-[var(--dc-text-primary)] flex items-start justify-between gap-2">
                                <div className="min-w-0">
                                  <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--dc-accent-mint)] inline-flex items-center gap-1 mr-1.5">
                                    <Languages className="w-3 h-3" />
                                    {getLanguageOption(targetAppLang).nativeName}:
                                  </span>
                                  <span className="break-words">{translatedMsgs[msg.id].text}</span>
                                </div>
                                <button
                                  type="button"
                                  onClick={() =>
                                    setTranslatedMsgs((prev) => {
                                      const next = { ...prev };
                                      delete next[msg.id];
                                      return next;
                                    })
                                  }
                                  className="text-[var(--dc-accent-mint)] hover:text-white shrink-0 cursor-pointer"
                                  title="Ocultar traducción"
                                >
                                  <X className="w-3.5 h-3.5" />
                                </button>
                              </div>
                            )}
                          </div>
                        )
                      )}

                      {/* Sticker (Animated PNG / Multi-Frame GIF) */}
                      {msg.sticker && (
                        <div className="mt-2 inline-flex flex-col items-center gap-1.5 p-3 rounded-2xl bg-[var(--dc-bg-card)]/80 border border-[var(--dc-border)] shadow-sm">
                          {msg.sticker.imageUrl ? (
                            <div className="relative flex items-center justify-center">
                              <img
                                src={msg.sticker.imageUrl}
                                alt={msg.sticker.name}
                                referrerPolicy="no-referrer"
                                className={`w-24 h-24 sm:w-28 sm:h-28 object-contain select-none ${
                                  msg.sticker.animated !== false
                                    ? `anim-sticker-${msg.sticker.animType || 'bounce'}`
                                    : ''
                                }`}
                              />
                              {(msg.sticker.isGif || msg.sticker.nitroOnly) && (
                                <span className="absolute -top-1.5 -right-1.5 px-1.5 py-0.5 rounded-md bg-black/75 border border-white/15 text-[9px] font-extrabold tracking-wider text-[var(--dc-accent-bright)] uppercase">
                                  {msg.sticker.isGif ? 'GIF' : 'NITRO'}
                                </span>
                              )}
                            </div>
                          ) : (
                            <span
                              className={`text-5xl leading-none inline-block ${
                                msg.sticker.animated !== false
                                  ? `anim-sticker-${msg.sticker.animType || 'bounce'}`
                                  : ''
                              }`}
                            >
                              {msg.sticker.emoji}
                            </span>
                          )}
                          <span className="text-[11px] font-semibold text-[var(--dc-text-secondary)]">
                            {msg.sticker.name}
                          </span>
                        </div>
                      )}

                      {/* Audio / Voice Note */}
                      {msg.audioNote && (
                        <div className="mt-2 max-w-xs rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] px-3 py-2.5 flex items-center gap-3">
                          <button
                            type="button"
                            onClick={() => setPlayingAudioId(isPlayingThis ? null : msg.id)}
                            className="w-9 h-9 rounded-full dc-btn-primary flex items-center justify-center shrink-0 cursor-pointer"
                          >
                            {isPlayingThis ? (
                              <Pause className="w-4 h-4" />
                            ) : (
                              <Play className="w-4 h-4 ml-0.5" />
                            )}
                          </button>
                          <div className="flex-1 flex items-center gap-0.5 h-7">
                            {msg.audioNote.waveform.map((h, i) => {
                              const dur = Math.max(1, msg.audioNote?.durationSec ?? 1);
                              const len = Math.max(1, msg.audioNote?.waveform.length ?? 1);
                              const pct = (currentAudioPos / dur) * len;
                              const activeBar = isPlayingThis ? i <= pct : false;
                              return (
                                <span
                                  key={i}
                                  className={`flex-1 rounded-full transition-colors ${
                                    activeBar ? 'bg-[var(--dc-accent-bright)]' : 'bg-white/25'
                                  }`}
                                  style={{ height: `${Math.max(20, h)}%` }}
                                />
                              );
                            })}
                          </div>
                          <span className="text-[11px] font-mono text-[var(--dc-text-secondary)] tabular-nums shrink-0">
                            {isPlayingThis
                              ? formatDuration(currentAudioPos)
                              : formatDuration(msg.audioNote.durationSec)}
                          </span>
                        </div>
                      )}

                      {/* Interactive Poll */}
                      {msg.poll && (
                        <div className="mt-2 max-w-sm rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-3.5 space-y-2.5">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--dc-accent-mint)] flex items-center gap-1">
                                <BarChart2 className="w-3.5 h-3.5" /> Encuesta
                              </p>
                              <p className="font-display font-bold text-sm text-[var(--dc-text-primary)] mt-0.5">
                                {msg.poll.question}
                              </p>
                            </div>
                          </div>
                          {(() => {
                            const totalVotes = msg.poll.options.reduce(
                              (acc, o) => acc + o.votes.length,
                              0
                            );
                            return (
                              <div className="space-y-1.5">
                                {msg.poll.options.map((opt) => {
                                  const voted = opt.votes.includes(currentUser.id) || opt.votes.includes('me');
                                  const pct =
                                    totalVotes > 0
                                      ? Math.round((opt.votes.length / totalVotes) * 100)
                                      : 0;
                                  return (
                                    <button
                                      key={opt.id}
                                      type="button"
                                      onClick={() => onVotePoll?.(msg.id, opt.id)}
                                      className={`w-full relative overflow-hidden rounded-xl border px-3 py-2 text-left transition-colors cursor-pointer ${
                                        voted
                                          ? 'border-[var(--dc-accent-mint)] bg-[var(--dc-blurple)]/15'
                                          : 'border-white/10 bg-white/[0.03] hover:bg-white/[0.06]'
                                      }`}
                                    >
                                      <div
                                        className="absolute inset-y-0 left-0 bg-[var(--dc-blurple)]/25 transition-all"
                                        style={{ width: `${pct}%` }}
                                      />
                                      <div className="relative z-10 flex items-center justify-between gap-2 text-xs">
                                        <span className="font-semibold text-white flex items-center gap-1.5 truncate">
                                          {voted && <Check className="w-3.5 h-3.5 text-[var(--dc-accent-bright)] shrink-0" />}
                                          <span className="truncate">{opt.text}</span>
                                        </span>
                                        <span className="text-zinc-300 font-bold tabular-nums shrink-0">
                                          {pct}% ({opt.votes.length})
                                        </span>
                                      </div>
                                    </button>
                                  );
                                })}
                                <p className="text-[11px] text-zinc-400 tabular-nums pt-0.5">
                                  {totalVotes} {totalVotes === 1 ? 'voto' : 'votos'} · Toca una opción para votar
                                </p>
                              </div>
                            );
                          })()}
                        </div>
                      )}

                      {/* Photo */}
                      {msg.imageUrl && (
                        <button
                          type="button"
                          onClick={() => setLightboxPhoto(msg.imageUrl!)}
                          className="mt-2 block max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border border-white/10 shadow-lg cursor-pointer hover:brightness-105 transition-all"
                        >
                          <img
                            src={msg.imageUrl}
                            alt="Imagen compartida"
                            className="w-full max-h-72 object-cover"
                          />
                        </button>
                      )}

                      {/* Real HTML5 Video with Exact Duration */}
                      {msg.videoUrl && (
                        <div className="mt-2 relative max-w-xs sm:max-w-sm rounded-2xl overflow-hidden border border-purple-400/25 bg-black shadow-lg">
                          <video
                            src={msg.videoUrl}
                            controls
                            playsInline
                            preload="metadata"
                            onLoadedMetadata={(e) => {
                              const d = e.currentTarget.duration;
                              if (Number.isFinite(d) && d > 0) {
                                setVideoDurations((prev) => ({
                                  ...prev,
                                  [msg.id]: Math.round(d),
                                }));
                              }
                            }}
                            className="w-full max-h-72 bg-black"
                          />
                          {videoDurations[msg.id] ? (
                            <span className="pointer-events-none absolute top-2 right-2 px-2 py-0.5 rounded-full bg-black/75 border border-white/15 text-[10.5px] font-mono font-bold text-purple-200 tabular-nums">
                              {formatDuration(videoDurations[msg.id])}
                            </span>
                          ) : null}
                        </div>
                      )}

                      {msg.attachmentLabel && (
                        <div className="mt-2 inline-flex items-center gap-2 px-3 py-2 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] text-xs text-[var(--dc-text-secondary)]">
                          <ImagePlus className="w-4 h-4 text-[var(--dc-blurple)]" />
                          <span>{msg.attachmentLabel}</span>
                        </div>
                      )}

                      {/* Discord Invite / Embed */}
                      {msg.embed && (
                        <div className="mt-2 max-w-sm rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-3.5">
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--dc-text-muted)]">
                            {msg.embed.title}
                          </p>
                          <div className="flex items-center justify-between gap-3 mt-2">
                            <div className="min-w-0">
                              <p className="font-display font-bold text-[15px] text-[var(--dc-text-primary)] truncate">
                                {msg.embed.serverName}
                              </p>
                              <div className="flex items-center gap-2 text-xs text-[var(--dc-text-muted)] mt-0.5 tabular-nums">
                                <span className="inline-flex items-center gap-1">
                                  <span className="w-2 h-2 rounded-full bg-[#23a55a]" />
                                  {msg.embed.onlineCount} en línea
                                </span>
                                <span>·</span>
                                <span>{msg.embed.memberCount} miembros</span>
                              </div>
                            </div>
                            <button
                              onClick={() => onJoinInviteServer?.(msg.embed?.url || '')}
                              className="px-4 py-2 rounded-xl dc-btn-success text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap"
                            >
                              Unirse
                            </button>
                          </div>
                        </div>
                      )}

                      {/* Bot Quick Actions */}
                      {msg.quickReplies && msg.quickReplies.length > 0 && (
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {msg.quickReplies.map((qr) => (
                            <button
                              key={qr.id}
                              type="button"
                              onClick={() => {
                                if (onBotQuickAction) {
                                  onBotQuickAction(qr);
                                } else if (qr.command) {
                                  executeSlashOrSend(qr.command);
                                }
                              }}
                              className="px-3 py-1.5 rounded-lg bg-[#8b5cf6]/18 hover:bg-[#8b5cf6]/30 border border-[#a855f7]/35 text-xs font-semibold text-[#e9d5ff] transition-colors cursor-pointer"
                            >
                              {qr.label}
                            </button>
                          ))}
                        </div>
                      )}

                      {/* Thread Counter Pill */}
                      {((msg.threadCount ?? 0) > 0 || (localThreads[msg.id]?.length ?? 0) > 0) && (
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveThreadMsg(msg);
                          }}
                          className="mt-1.5 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-xs font-semibold text-[var(--dc-accent-mint)] cursor-pointer"
                        >
                          <span>💬</span>
                          <span>
                            {Math.max(msg.threadCount ?? 0, localThreads[msg.id]?.length ?? 0)}{' '}
                            {Math.max(msg.threadCount ?? 0, localThreads[msg.id]?.length ?? 0) === 1
                              ? 'respuesta en hilo'
                              : 'respuestas en hilo'}
                          </span>
                        </button>
                      )}

                      {/* Reactions */}
                      {msg.reactions.length > 0 && (
                        <div className="flex flex-wrap items-center gap-1.5 mt-1.5">
                          {msg.reactions.map((r) => (
                            <button
                              key={r.emoji}
                              onClick={() => onToggleReaction(msg.id, r.emoji)}
                              className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-lg text-xs font-medium tabular-nums transition-colors cursor-pointer ${
                                r.reacted
                                  ? 'bg-[var(--dc-blurple)]/25 border border-[var(--dc-blurple)] text-white'
                                  : 'bg-[var(--dc-bg-card)] border border-white/5 text-[var(--dc-text-secondary)] hover:bg-white/10'
                              }`}
                            >
                              <span>{r.emoji}</span>
                              <span>{r.count}</span>
                            </button>
                          ))}
                          <button
                            type="button"
                            onClick={() =>
                              setReactingMessageId(reactingMessageId === msg.id ? null : msg.id)
                            }
                            title="Añadir reacción"
                            className="inline-flex items-center justify-center w-6 h-6 rounded-lg bg-[var(--dc-bg-card)] border border-white/5 text-[var(--dc-text-muted)] hover:text-white hover:bg-white/10 cursor-pointer"
                          >
                            <Smile className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      )}
                    </div>

                    {/* Message Actions Bar (desktop hover + mobile quick trigger) */}
                    <div className="opacity-100 md:opacity-0 md:group-hover:opacity-100 focus-within:opacity-100 absolute -top-3 right-2 bg-[var(--dc-bg-card)] border border-[var(--dc-border)] rounded-xl shadow-lg flex items-center p-0.5 transition-opacity z-10">
                      <button
                        type="button"
                        onClick={() => {
                          setReactingMessageId(reactingMessageId === msg.id ? null : msg.id);
                          setMenuMessageId(null);
                        }}
                        title="Añadir reacción"
                        className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--dc-text-secondary)] hover:text-white cursor-pointer"
                      >
                        <Smile className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setReplyingTo({
                            messageId: msg.id,
                            authorName: isMe ? currentUser.displayName : msg.authorName,
                            content:
                              msg.content ||
                              (msg.poll
                                ? msg.poll.question
                                : msg.audioNote
                                ? 'Nota de voz'
                                : 'Archivo'),
                          });
                          inputRef.current?.focus();
                        }}
                        title="Responder"
                        className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--dc-text-secondary)] hover:text-white cursor-pointer"
                      >
                        <Reply className="w-4 h-4" />
                      </button>
                      {isMe && !msg.audioNote && !msg.poll && !msg.sticker && (
                        <button
                          type="button"
                          onClick={() => {
                            setEditingMessageId(msg.id);
                            setEditDraft(msg.content);
                            setMenuMessageId(null);
                          }}
                          title="Editar mensaje"
                          className="hidden sm:flex p-1.5 rounded-lg hover:bg-white/10 text-[var(--dc-text-secondary)] hover:text-white cursor-pointer"
                        >
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                      )}
                      {showQuickTranslateAction && msg.content && (
                        <button
                          type="button"
                          onClick={() => void handleTranslateMessage(msg)}
                          title={`Traducir a ${getLanguageOption(targetAppLang).nativeName}`}
                          className={`p-1.5 rounded-lg hover:bg-white/10 cursor-pointer ${
                            translatedMsgs[msg.id]
                              ? 'text-[var(--dc-accent-mint)]'
                              : 'text-[var(--dc-text-secondary)] hover:text-white'
                          }`}
                        >
                          <Languages className={`w-4 h-4 ${translatingMsgId === msg.id ? 'animate-pulse' : ''}`} />
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => {
                          setMenuMessageId(menuMessageId === msg.id ? null : msg.id);
                          setReactingMessageId(null);
                        }}
                        title="Más opciones"
                        className="p-1.5 rounded-lg hover:bg-white/10 text-[var(--dc-text-secondary)] hover:text-white cursor-pointer"
                      >
                        <MoreHorizontal className="w-4 h-4" />
                      </button>
                    </div>

                    {/* Quick Emoji Bar (full emoji picker trigger included) */}
                    {reactingMessageId === msg.id && (
                      <div
                        onClick={(e) => e.stopPropagation()}
                        className="absolute top-6 right-2 z-20 bg-[var(--dc-bg-card)] border border-[var(--dc-border)] rounded-2xl p-2 shadow-xl flex flex-wrap items-center gap-1 max-w-[260px]"
                      >
                        {QUICK_EMOJIS.map((em) => (
                          <button
                            key={em}
                            onClick={() => {
                              onToggleReaction(msg.id, em);
                              setReactingMessageId(null);
                            }}
                            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-base cursor-pointer"
                          >
                            {em}
                          </button>
                        ))}
                        {COMPOSER_EMOJIS.slice(8, 16).map((em) => (
                          <button
                            key={em}
                            onClick={() => {
                              onToggleReaction(msg.id, em);
                              setReactingMessageId(null);
                            }}
                            className="w-8 h-8 rounded-lg hover:bg-white/10 flex items-center justify-center text-base cursor-pointer"
                          >
                            {em}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </React.Fragment>
              );
            });
            })()}
          </div>

          <div ref={bottomRef} />
        </div>

        {/* Typing Indicator */}
        {typingLabel && (
          <div className="px-4 pb-1 flex items-center gap-2 text-xs text-zinc-400">
            <span className="inline-flex items-center gap-0.5">
              <span className="w-1.5 h-1.5 rounded-full bg-zinc-300 animate-bounce" />
              <span
                className="w-1.5 h-1.5 rounded-full bg-zinc-300 animate-bounce"
                style={{ animationDelay: '120ms' }}
              />
              <span
                className="w-1.5 h-1.5 rounded-full bg-zinc-300 animate-bounce"
                style={{ animationDelay: '240ms' }}
              />
            </span>
            <span className="font-medium text-zinc-300">{typingLabel}</span>
          </div>
        )}

        {/* Mention Autocomplete Popover */}
        {filteredMentions.length > 0 && (
          <div className="mx-3 mb-1.5 rounded-2xl bg-[#111217] border border-white/15 p-1.5 shadow-2xl space-y-0.5">
            {filteredMentions.map((m) => (
              <button
                key={m.id}
                type="button"
                onClick={() => {
                  setInput((prev) =>
                    prev.replace(/(^|\s)@([^\s@]{0,20})$/, `$1@${m.name} `)
                  );
                  inputRef.current?.focus();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-left cursor-pointer"
              >
                {m.isEveryone ? (
                  <div className="w-6 h-6 rounded-full bg-amber-500/20 border border-amber-400/40 flex items-center justify-center shrink-0">
                    <Megaphone className="w-3.5 h-3.5 text-amber-300" />
                  </div>
                ) : (
                  <UserAvatar avatar={m.avatar} size="xs" showStatus={false} />
                )}
                <span className="text-xs font-bold text-white">
                  {m.isEveryone ? '@everyone' : m.name}
                </span>
                {m.isEveryone && (
                  <span className="text-[10.5px] text-amber-200/80 ml-auto">
                    Notificar a todos
                  </span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* # Channel Autocomplete Popover */}
        {filteredChannelRefs.length > 0 && (
          <div className="mx-3 mb-1.5 rounded-2xl bg-[var(--dc-bg-sidebar)] border border-[var(--dc-border)] p-1.5 shadow-2xl space-y-0.5">
            {filteredChannelRefs.map((ch) => (
              <button
                key={ch.id}
                type="button"
                onClick={() => {
                  setInput((prev) =>
                    prev.replace(/(^|\s)#([^\s#]{0,24})$/, `$1#${ch.name} `)
                  );
                  inputRef.current?.focus();
                }}
                className="w-full flex items-center gap-2 px-2.5 py-1.5 rounded-xl hover:bg-[var(--dc-bg-card)] text-left cursor-pointer"
              >
                <Hash className="w-4 h-4 text-[var(--dc-text-muted)] shrink-0" />
                <span className="text-xs font-bold text-[var(--dc-text-primary)]">{ch.name}</span>
                {ch.category && (
                  <span className="text-[10.5px] text-[var(--dc-text-muted)] ml-auto truncate">{ch.category}</span>
                )}
              </button>
            ))}
          </div>
        )}

        {/* / Slash Commands Autocomplete Popover */}
        {filteredSlashCommands.length > 0 && (
          <div className="mx-3 mb-1.5 rounded-2xl bg-[var(--dc-bg-sidebar)] border border-[var(--dc-border)] p-1.5 shadow-2xl space-y-0.5">
            {filteredSlashCommands.map((cmdItem) => (
              <button
                key={cmdItem.cmd}
                type="button"
                onClick={() => {
                  const isImmediateBotCmd =
                    mode === 'dm' &&
                    dm?.isBot &&
                    BOT_SLASH_COMMANDS.some((b) => b.cmd === cmdItem.cmd);
                  if (cmdItem.cmd === '/poll' || cmdItem.cmd === '/clear' || isImmediateBotCmd) {
                    executeSlashOrSend(cmdItem.cmd);
                    return;
                  }
                  setInput(`${cmdItem.cmd} `);
                  inputRef.current?.focus();
                }}
                className="w-full flex items-center justify-between gap-2.5 px-3 py-2 rounded-xl hover:bg-[var(--dc-bg-card)] text-left cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-xs font-bold text-[var(--dc-text-primary)]">{cmdItem.cmd}</p>
                  <p className="text-[11px] text-[var(--dc-text-muted)] truncate">{cmdItem.desc}</p>
                </div>
                <span className="px-2 py-0.5 rounded-full bg-[var(--dc-blurple)]/20 text-[10px] font-bold text-[var(--dc-accent-mint)] shrink-0">
                  {cmdItem.badge}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* Custom Emoji Autocomplete Popover */}
        {filteredCustomEmojis.length > 0 && (
          <div className="mx-3 mb-1.5 rounded-2xl bg-[#111217] border border-white/15 p-1.5 shadow-2xl space-y-0.5">
            {filteredCustomEmojis.map((em) => (
              <button
                key={em.id}
                type="button"
                onClick={() => {
                  setInput((prev) =>
                    prev.replace(/(^|\s):([a-zA-Z0-9_]{1,20})$/, `$1:${em.name}: `)
                  );
                  inputRef.current?.focus();
                }}
                className="w-full flex items-center gap-2.5 px-2.5 py-1.5 rounded-xl hover:bg-white/10 text-left cursor-pointer"
              >
                {em.imageUrl ? (
                  <img src={em.imageUrl} alt={em.name} className="w-5 h-5 rounded object-cover" />
                ) : (
                  <span>{em.symbol || '😎'}</span>
                )}
                <span className="text-xs font-semibold text-white">:{em.name}:</span>
              </button>
            ))}
          </div>
        )}

        {/* Replying Banner */}
        {replyingTo && (
          <div className="mx-3 mb-1 px-3 py-1.5 rounded-t-xl bg-[var(--dc-bg-card)] border border-b-0 border-[var(--dc-border)] flex items-center justify-between text-xs text-[var(--dc-text-secondary)]">
            <span className="truncate">
              Respondiendo a <strong className="text-white">{replyingTo.authorName}</strong>
            </span>
            <button
              onClick={() => setReplyingTo(null)}
              className="p-1 hover:text-white cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        )}

        {/* Pending Photo Preview */}
        {pendingPhotoUrl && (
          <div className="mx-3 mb-2 p-2.5 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] flex items-center gap-3">
            <img
              src={pendingPhotoUrl}
              alt="Vista previa"
              className="w-16 h-16 rounded-xl object-cover border border-white/10 shrink-0"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white">Foto lista para enviar</p>
              <p className="text-[11px] text-zinc-400">Añade un comentario o pulsa enviar</p>
            </div>
            <button
              type="button"
              onClick={() => setPendingPhotoUrl(null)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Pending Video Preview */}
        {pendingVideoUrl && (
          <div className="mx-3 mb-2 p-2.5 rounded-2xl bg-[var(--dc-bg-card)] border border-purple-400/35 flex items-center gap-3">
            <video
              src={pendingVideoUrl}
              muted
              playsInline
              preload="metadata"
              className="w-20 h-14 rounded-xl object-cover border border-white/10 shrink-0 bg-black"
            />
            <div className="flex-1 min-w-0">
              <p className="text-xs font-bold text-white">Video listo para enviar</p>
              <p className="text-[11px] text-purple-300">Se reproducirá con su duración real</p>
            </div>
            <button
              type="button"
              onClick={() => setPendingVideoUrl(null)}
              className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Plus Attachment / Poll / Photo / Video / GIFs Menu */}
        {showAttachmentMenu && (
          <div className="mx-3 mb-2 p-3 rounded-2xl bg-[var(--dc-bg-sheet)] border border-[var(--dc-border)] space-y-3">
            <div className="grid grid-cols-5 gap-1.5">
              <button
                type="button"
                onClick={() => photoInputRef.current?.click()}
                className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-[11px] font-semibold text-[var(--dc-text-primary)] cursor-pointer"
              >
                <ImagePlus className="w-4.5 h-4.5 text-[var(--dc-accent-mint)]" />
                <span>Foto</span>
              </button>
              <button
                type="button"
                onClick={() => videoInputRef.current?.click()}
                className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-[11px] font-semibold text-[var(--dc-text-primary)] cursor-pointer"
              >
                <Video className="w-4.5 h-4.5 text-purple-400" />
                <span>Video</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAttachmentMenu(false);
                  setShowPollModal(true);
                }}
                className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-[11px] font-semibold text-[var(--dc-text-primary)] cursor-pointer"
              >
                <BarChart2 className="w-4.5 h-4.5 text-[#23a55a]" />
                <span>Encuesta</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAttachmentMenu(false);
                  setShowEmojiPicker(true);
                  setPickerTab('gifs');
                }}
                className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-[11px] font-semibold text-[var(--dc-text-primary)] cursor-pointer"
              >
                <span className="text-[11px] font-black px-1.5 py-0.5 rounded bg-[var(--dc-blurple)] text-white">GIF</span>
                <span>GIFs</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setShowAttachmentMenu(false);
                  setShowEmojiPicker(true);
                  setPickerTab('stickers');
                }}
                className="flex flex-col items-center gap-1.5 p-2 rounded-xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-[11px] font-semibold text-[var(--dc-text-primary)] cursor-pointer"
              >
                <Sticker className="w-4.5 h-4.5 text-[#f0b232]" />
                <span>Stickers</span>
              </button>
            </div>
            <div>
              <div className="flex items-center justify-between gap-2 mb-1.5">
                <p className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--dc-text-muted)]">
                  Imágenes y clip rápido
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setPendingVideoUrl('/assets/videos/chat_promo.mp4');
                    setShowAttachmentMenu(false);
                  }}
                  className="px-2.5 py-1 rounded-full bg-purple-500/20 hover:bg-purple-500/35 border border-purple-400/35 text-[10px] font-bold text-purple-200 inline-flex items-center gap-1 cursor-pointer"
                >
                  <Video className="w-3 h-3" />
                  <span>Video Primordial</span>
                </button>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {SAMPLE_CHAT_PHOTOS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => {
                      setPendingPhotoUrl(p.url);
                      setShowAttachmentMenu(false);
                    }}
                    className="h-14 rounded-xl overflow-hidden border border-[var(--dc-border)] hover:border-[var(--dc-accent-mint)] cursor-pointer relative"
                  >
                    <img src={p.url} alt={p.label} className="w-full h-full object-cover" />
                    <span className="absolute inset-x-0 bottom-0 bg-black/70 text-[9px] font-bold text-white py-0.5 text-center">
                      {p.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Message Composer (Discord Mobile Pill Row) */}
        <form onSubmit={handleSubmit} className="px-2.5 sm:px-3 pb-2.5 pt-1.5 shrink-0 bg-[#111217]">
          {isRecordingVoice ? (
            <div className="flex items-center justify-between gap-3 bg-[#1b1115] border border-red-500/40 rounded-full px-4 py-2">
              <div className="flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500" />
                <span className="text-xs font-bold text-white">Grabando nota de voz</span>
                <span className="text-xs font-mono text-red-300 tabular-nums">
                  {formatDuration(recordSeconds)}
                </span>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setIsRecordingVoice(false);
                    setRecordSeconds(0);
                  }}
                  className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-xs font-semibold text-white cursor-pointer"
                >
                  Cancelar
                </button>
                <button
                  type="button"
                  onClick={handleFinishVoiceRecording}
                  className="px-3.5 py-1.5 rounded-full dc-btn-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Square className="w-3 h-3 fill-white" />
                  <span>Enviar audio</span>
                </button>
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setShowAttachmentMenu((v) => !v);
                  setShowEmojiPicker(false);
                }}
                title="Adjuntar foto, encuesta o sticker"
                className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                  showAttachmentMenu
                    ? 'bg-[#5865f2] text-white'
                    : 'bg-[#242630] hover:bg-[#2d303c] text-[#b5bac1]'
                }`}
              >
                <Plus className="w-5 h-5" />
              </button>

              <div className="flex-1 flex items-center gap-1 bg-[#242630] rounded-full pl-3.5 pr-1.5 h-10 border border-white/[0.04] min-w-0">
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder={
                    mode === 'dm' && dm ? `Mensaje a ${dm.name}` : `Enviar mensaje a #${title}`
                  }
                  className="flex-1 bg-transparent text-[14.5px] text-white placeholder:text-[#80848e] focus:outline-none min-w-0"
                />

                <button
                  type="button"
                  onClick={onOpenNitro}
                  title="Regalar Nitro"
                  className="w-8 h-8 rounded-full hover:bg-white/10 text-[#b5bac1] hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <Gift className="w-[18px] h-[18px]" />
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setShowEmojiPicker((v) => !v);
                    setShowAttachmentMenu(false);
                  }}
                  aria-label="Selector de emojis, GIFs y stickers"
                  className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 cursor-pointer transition-colors ${
                    showEmojiPicker
                      ? 'bg-[#5865f2] text-white'
                      : 'hover:bg-white/10 text-[#b5bac1] hover:text-white'
                  }`}
                >
                  <Smile className="w-[19px] h-[19px]" />
                </button>
              </div>

              {!input.trim() && !pendingPhotoUrl && !pendingVideoUrl ? (
                <button
                  type="button"
                  onClick={() => {
                    setIsRecordingVoice(true);
                    setRecordSeconds(0);
                    setShowEmojiPicker(false);
                    setShowAttachmentMenu(false);
                  }}
                  title="Grabar nota de voz"
                  aria-label="Grabar nota de voz"
                  className="w-10 h-10 rounded-full bg-[#242630] hover:bg-[#2d303c] text-[#e3e5e8] flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <Mic className="w-[18px] h-[18px]" />
                </button>
              ) : (
                <button
                  type="submit"
                  aria-label="Enviar mensaje"
                  className="w-10 h-10 rounded-full bg-[#5865f2] hover:bg-[#4752c4] text-white flex items-center justify-center shrink-0 cursor-pointer transition-colors"
                >
                  <SendHorizontal className="w-[18px] h-[18px]" />
                </button>
              )}
            </div>
          )}
        </form>

        {/* Docked Full-Width Discord-Mobile Picker Bottom Sheet (Emojis | GIF | Stickers) */}
        {showEmojiPicker && (() => {
          const hasNitroStickerAccess =
            currentUser.nitroTier !== 'none' ||
            isOwnerIdentity({ username: currentUser.username, email: currentUser.email });

          const allSearchableGifs = [...VIRAL_MEME_GIFS, ...EXTRA_SEARCHABLE_GIFS];
          const gifSearchLower = gifSearch.trim().toLowerCase();
          const filteredSearchGifs = gifSearchLower
            ? gifSearchLower === 'populares'
              ? allSearchableGifs.slice(0, 12)
              : allSearchableGifs.filter((g) => {
                  const hay = `${g.title} ${'tags' in g ? g.tags : g.category}`.toLowerCase();
                  return hay.includes(gifSearchLower);
                })
            : [];

          const stickerSearchLower = stickerSearch.trim().toLowerCase();
          const emojiSearchLower = emojiSearch.trim().toLowerCase();

          const emojiNavItems = [
            { id: 'recent', icon: Clock, label: 'Recientes' },
            { id: 'gente', icon: Smile, label: 'Gente' },
            { id: 'naturaleza', icon: Leaf, label: 'Naturaleza' },
            { id: 'comida', icon: Pizza, label: 'Comida' },
            { id: 'actividades', icon: Trophy, label: 'Actividades' },
            { id: 'viajes', icon: Car, label: 'Viajes' },
            { id: 'simbolos', icon: Heart, label: 'Símbolos' },
          ];

          return (
            <div className="bg-[#16171d] border-t border-white/[0.07] h-[340px] sm:h-[360px] flex flex-col shrink-0">
              {/* Top 3-Tab Segmented Pill Switcher */}
              <div className="px-3 pt-2.5 pb-2 shrink-0 flex items-center gap-2">
                <div className="flex-1 bg-[#21232c] rounded-full p-1 grid grid-cols-3 gap-1">
                  <button
                    type="button"
                    onClick={() => setPickerTab('emojis')}
                    className={`py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      pickerTab === 'emojis'
                        ? 'bg-[#31333e] text-white shadow-sm'
                        : 'text-[#949ba4] hover:text-white'
                    }`}
                  >
                    Emojis
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickerTab('gifs')}
                    className={`py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      pickerTab === 'gifs'
                        ? 'bg-[#31333e] text-white shadow-sm'
                        : 'text-[#949ba4] hover:text-white'
                    }`}
                  >
                    GIF
                  </button>
                  <button
                    type="button"
                    onClick={() => setPickerTab('stickers')}
                    className={`py-1.5 rounded-full text-xs font-bold transition-colors cursor-pointer ${
                      pickerTab === 'stickers'
                        ? 'bg-[#31333e] text-white shadow-sm'
                        : 'text-[#949ba4] hover:text-white'
                    }`}
                  >
                    Stickers
                  </button>
                </div>
                <button
                  type="button"
                  onClick={() => setShowEmojiPicker(false)}
                  aria-label="Cerrar selector"
                  className="w-8 h-8 rounded-full bg-[#21232c] hover:bg-[#2b2d38] text-[#949ba4] hover:text-white flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Search Pill Row */}
              <div className="px-3 pb-2 shrink-0">
                <div className="flex items-center gap-2 bg-[#21232c] rounded-full px-3 h-9 border border-white/[0.04]">
                  <Search className="w-4 h-4 text-[#949ba4] shrink-0" />
                  <input
                    type="text"
                    value={
                      pickerTab === 'emojis'
                        ? emojiSearch
                        : pickerTab === 'gifs'
                        ? gifSearch
                        : stickerSearch
                    }
                    onChange={(e) => {
                      const v = e.target.value;
                      if (pickerTab === 'emojis') setEmojiSearch(v);
                      else if (pickerTab === 'gifs') setGifSearch(v);
                      else setStickerSearch(v);
                    }}
                    placeholder={
                      pickerTab === 'emojis'
                        ? 'Encuentra el emoji perfecto'
                        : pickerTab === 'gifs'
                        ? 'Buscar en KLIPY'
                        : 'Encuentra el sticker perfecto'
                    }
                    className="flex-1 bg-transparent text-xs text-white placeholder:text-[#80848e] focus:outline-none min-w-0"
                  />
                  {((pickerTab === 'emojis' && emojiSearch) ||
                    (pickerTab === 'gifs' && gifSearch) ||
                    (pickerTab === 'stickers' && stickerSearch)) && (
                    <button
                      type="button"
                      onClick={() => {
                        if (pickerTab === 'emojis') setEmojiSearch('');
                        else if (pickerTab === 'gifs') setGifSearch('');
                        else setStickerSearch('');
                      }}
                      className="text-[#949ba4] hover:text-white cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              {/* Active Tab Body */}
              {pickerTab === 'emojis' ? (
                <>
                  <div className="flex-1 overflow-y-auto px-3 pb-2 space-y-3">
                    {emojiSearchLower ? (
                      (() => {
                        const matched = EMOJI_SECTIONS.flatMap((s) => s.emojis).filter(
                          (e) =>
                            e.char.includes(emojiSearchLower) ||
                            e.keywords.toLowerCase().includes(emojiSearchLower)
                        );
                        return matched.length === 0 ? (
                          <p className="text-center text-xs text-[#949ba4] py-10">
                            No encontramos emojis con "{emojiSearch}"
                          </p>
                        ) : (
                          <div className="grid grid-cols-7 sm:grid-cols-9 gap-1">
                            {matched.map((em) => (
                              <button
                                key={em.char}
                                type="button"
                                onClick={() => {
                                  recordRecentEmoji(em.char);
                                  setInput((prev) => prev + em.char);
                                }}
                                className="h-10 rounded-xl hover:bg-white/10 text-2xl flex items-center justify-center cursor-pointer"
                              >
                                {em.char}
                              </button>
                            ))}
                          </div>
                        );
                      })()
                    ) : (
                      <>
                        {/* Usados frecuentemente */}
                        <div
                          ref={(el) => {
                            emojiSectionRefs.current['recent'] = el;
                          }}
                        >
                          <p className="text-[11px] font-bold uppercase tracking-wider text-[#949ba4] mb-1.5 px-1">
                            Usados frecuentemente
                          </p>
                          <div className="grid grid-cols-7 sm:grid-cols-9 gap-1">
                            {recentEmojis.map((em) => (
                              <button
                                key={`recent-${em}`}
                                type="button"
                                onClick={() => {
                                  recordRecentEmoji(em);
                                  setInput((prev) => prev + em);
                                }}
                                className="h-10 rounded-xl hover:bg-white/10 text-2xl flex items-center justify-center cursor-pointer"
                              >
                                {em}
                              </button>
                            ))}
                          </div>
                        </div>

                        {/* Server Custom Emojis */}
                        {mode === 'channel' && server?.customEmojis && server.customEmojis.length > 0 && (
                          <div>
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#949ba4] mb-1.5 px-1">
                              {server.name}
                            </p>
                            <div className="grid grid-cols-7 sm:grid-cols-9 gap-1.5">
                              {server.customEmojis.map((em) => (
                                <button
                                  key={em.id}
                                  type="button"
                                  title={`:${em.name}:`}
                                  onClick={() => setInput((prev) => `${prev}:${em.name}: `)}
                                  className="h-10 rounded-xl bg-[#21232c] hover:bg-[#2b2d38] overflow-hidden flex items-center justify-center cursor-pointer"
                                >
                                  {em.imageUrl ? (
                                    <img src={em.imageUrl} alt={em.name} className="w-7 h-7 object-contain" />
                                  ) : (
                                    <span className="text-xl">{em.symbol || '😎'}</span>
                                  )}
                                </button>
                              ))}
                            </div>
                          </div>
                        )}

                        {/* Categorized Emoji Sections */}
                        {EMOJI_SECTIONS.map((sec) => (
                          <div
                            key={sec.id}
                            ref={(el) => {
                              emojiSectionRefs.current[sec.id] = el;
                            }}
                          >
                            <p className="text-[11px] font-bold uppercase tracking-wider text-[#949ba4] mb-1.5 px-1">
                              {sec.label}
                            </p>
                            <div className="grid grid-cols-7 sm:grid-cols-9 gap-1">
                              {sec.emojis.map((em) => (
                                <button
                                  key={`${sec.id}-${em.char}`}
                                  type="button"
                                  onClick={() => {
                                    recordRecentEmoji(em.char);
                                    setInput((prev) => prev + em.char);
                                  }}
                                  className="h-10 rounded-xl hover:bg-white/10 text-2xl flex items-center justify-center cursor-pointer"
                                >
                                  {em.char}
                                </button>
                              ))}
                            </div>
                          </div>
                        ))}
                      </>
                    )}
                  </div>

                  {/* Nitro Upsell + Pinned Bottom Emoji Category Strip */}
                  {!hasNitroStickerAccess && onOpenNitro && (
                    <div className="px-3 pb-1.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => {
                          setShowEmojiPicker(false);
                          onOpenNitro();
                        }}
                        className="w-full py-1.5 px-3 rounded-full bg-[#21232c] hover:bg-[#2b2d38] flex items-center justify-center gap-1.5 text-[11px] font-semibold text-[#e3e5e8] cursor-pointer"
                      >
                        <Sparkles className="w-3.5 h-3.5 text-fuchsia-400" />
                        <span>Desbloquea emojis personalizados en cualquier lugar con Nitro</span>
                      </button>
                    </div>
                  )}
                  <div className="px-2 py-1.5 border-t border-white/[0.06] flex items-center justify-around shrink-0 bg-[#14151b]">
                    {emojiNavItems.map((nav) => {
                      const IconComp = nav.icon;
                      const isActive = activeEmojiCat === nav.id;
                      return (
                        <button
                          key={nav.id}
                          type="button"
                          title={nav.label}
                          onClick={() => {
                            setActiveEmojiCat(nav.id);
                            setEmojiSearch('');
                            emojiSectionRefs.current[nav.id]?.scrollIntoView({
                              behavior: 'smooth',
                              block: 'start',
                            });
                          }}
                          className={`w-8 h-8 rounded-lg flex items-center justify-center cursor-pointer transition-colors ${
                            isActive
                              ? 'bg-[#2b2d38] text-white'
                              : 'text-[#949ba4] hover:text-white hover:bg-white/[0.06]'
                          }`}
                        >
                          <IconComp className="w-4 h-4" />
                        </button>
                      );
                    })}
                  </div>
                </>
              ) : pickerTab === 'gifs' ? (
                <>
                  <div className="flex-1 overflow-y-auto px-3 pb-2">
                    {!gifSearchLower ? (
                      <div className="grid grid-cols-2 gap-2">
                        {GIF_CATEGORIES.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => setGifSearch(cat.query)}
                            className="relative h-20 rounded-2xl overflow-hidden bg-[#21232c] border border-white/[0.06] hover:border-[#5865f2] cursor-pointer group"
                          >
                            <img
                              src={cat.thumb}
                              alt={cat.label}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                            />
                            <div className="absolute inset-0 bg-black/45 group-hover:bg-black/35 transition-colors flex items-center justify-center px-2">
                              <span className="text-xs font-extrabold text-white tracking-tight drop-shadow">
                                {cat.label}
                              </span>
                            </div>
                          </button>
                        ))}
                      </div>
                    ) : filteredSearchGifs.length === 0 ? (
                      <div className="text-center py-10 space-y-2">
                        <p className="text-xs text-[#949ba4]">
                          No encontramos GIFs para "{gifSearch}"
                        </p>
                        <button
                          type="button"
                          onClick={() => setGifSearch('')}
                          className="px-3 py-1 rounded-full bg-[#21232c] text-xs font-bold text-white cursor-pointer"
                        >
                          Ver categorías
                        </button>
                      </div>
                    ) : (
                      <div className="grid grid-cols-2 gap-2">
                        {filteredSearchGifs.map((gif) => (
                          <button
                            key={gif.id}
                            type="button"
                            onClick={() => {
                              sendRich({
                                content: '',
                                sticker: {
                                  id: gif.id,
                                  name: gif.title,
                                  emoji: gif.emoji,
                                  imageUrl: gif.url,
                                  animated: true,
                                  animType: gif.animType,
                                  isGif: true,
                                },
                              });
                              setShowEmojiPicker(false);
                            }}
                            className="relative h-24 rounded-2xl overflow-hidden bg-[#21232c] border border-white/[0.06] hover:border-[#5865f2] cursor-pointer group"
                          >
                            <img
                              src={gif.url}
                              alt={gif.title}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                            <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded bg-black/75 text-[9px] font-black text-white">
                              GIF
                            </span>
                            <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-2 py-1 text-[10px] font-semibold text-white truncate text-left">
                              {gif.title}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>

                  {/* Quick Filter Pill Strip */}
                  <div className="px-3 py-1.5 border-t border-white/[0.06] flex items-center gap-1.5 overflow-x-auto shrink-0 bg-[#14151b]">
                    <span className="text-[10px] font-black tracking-wider text-[#949ba4] uppercase pr-1 shrink-0">
                      KLIPY
                    </span>
                    {['populares', 'hello', 'lol', 'love', 'excited', 'happy', 'sad', 'thumbs up'].map((q) => (
                      <button
                        key={q}
                        type="button"
                        onClick={() => setGifSearch(gifSearchLower === q ? '' : q)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold whitespace-nowrap cursor-pointer ${
                          gifSearchLower === q
                            ? 'bg-[#5865f2] text-white'
                            : 'bg-[#21232c] text-[#b5bac1] hover:text-white'
                        }`}
                      >
                        {q}
                      </button>
                    ))}
                  </div>
                </>
              ) : (() => {
                const stickerTabs: (
                  | 'Todos'
                  | 'Expresiones'
                  | 'Anime'
                  | 'Reacciones'
                  | 'Brillos'
                  | 'Nitro Exclusivo'
                )[] = ['Todos', 'Expresiones', 'Anime', 'Reacciones', 'Brillos', 'Nitro Exclusivo'];
                const basePack =
                  stickerCategory === 'Todos'
                    ? UPLOADED_STICKER_PACK
                    : UPLOADED_STICKER_PACK.filter((s) => s.category === stickerCategory);
                const filteredPack = stickerSearchLower
                  ? basePack.filter(
                      (s) =>
                        s.name.toLowerCase().includes(stickerSearchLower) ||
                        s.category.toLowerCase().includes(stickerSearchLower)
                    )
                  : basePack;
                const recentStickers = recentStickerIds
                  .map((id) => UPLOADED_STICKER_PACK.find((s) => s.id === id))
                  .filter((s): s is NonNullable<typeof s> => Boolean(s));

                return (
                  <div className="flex-1 overflow-y-auto px-3 pb-3 space-y-3">
                    {recentStickers.length > 0 && !stickerSearchLower && (
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#949ba4] mb-1.5">
                          Usados frecuentemente
                        </p>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                          {recentStickers.map((st) => {
                            const locked = st.nitroOnly && !hasNitroStickerAccess;
                            return (
                              <button
                                key={`rec-st-${st.id}`}
                                type="button"
                                onClick={() => {
                                  if (locked) {
                                    setShowEmojiPicker(false);
                                    onOpenNitro?.();
                                    return;
                                  }
                                  recordRecentSticker(st.id);
                                  sendRich({
                                    content: '',
                                    sticker: {
                                      id: st.id,
                                      name: st.name,
                                      emoji: st.emoji,
                                      imageUrl: st.imageUrl,
                                      animated: true,
                                      animType: st.animType,
                                      nitroOnly: st.nitroOnly,
                                    },
                                  });
                                  setShowEmojiPicker(false);
                                }}
                                className="p-1.5 rounded-xl bg-[#21232c] hover:bg-[#2b2d38] border border-white/[0.06] flex flex-col items-center gap-1 cursor-pointer"
                              >
                                <img
                                  src={st.imageUrl}
                                  alt={st.name}
                                  referrerPolicy="no-referrer"
                                  className={`w-11 h-11 object-contain ${
                                    locked ? 'grayscale-[35%] opacity-75' : `anim-sticker-${st.animType}`
                                  }`}
                                />
                                <span className="text-[9.5px] font-semibold text-[#e3e5e8] truncate w-full text-center">
                                  {st.name}
                                </span>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}

                    {server?.stickers && server.stickers.length > 0 && (
                      <div>
                        <p className="text-[11px] font-bold uppercase tracking-wider text-[#949ba4] mb-1.5">
                          Stickers de {server.name}
                        </p>
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                          {server.stickers
                            .filter((st) =>
                              stickerSearchLower ? st.name.toLowerCase().includes(stickerSearchLower) : true
                            )
                            .map((st) => (
                              <button
                                key={st.id}
                                type="button"
                                onClick={() => {
                                  sendRich({
                                    content: '',
                                    sticker: {
                                      name: st.name,
                                      emoji: st.emoji,
                                      imageUrl: st.imageUrl,
                                      animated: true,
                                      animType: 'bounce',
                                    },
                                  });
                                  setShowEmojiPicker(false);
                                }}
                                className="p-2 rounded-xl bg-[#21232c] hover:bg-[#2b2d38] border border-white/[0.06] flex flex-col items-center gap-1 cursor-pointer"
                              >
                                {st.imageUrl ? (
                                  <img src={st.imageUrl} alt={st.name} className="w-11 h-11 rounded-lg object-contain anim-sticker-bounce" />
                                ) : (
                                  <span className="text-2xl anim-sticker-bounce">{st.emoji}</span>
                                )}
                                <span className="text-[10px] font-semibold text-[#e3e5e8] truncate w-full text-center">
                                  {st.name}
                                </span>
                              </button>
                            ))}
                        </div>
                      </div>
                    )}

                    <div className="flex items-center justify-between gap-2">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#949ba4]">
                        Stickers Animados
                      </p>
                      {!hasNitroStickerAccess && onOpenNitro && (
                        <button
                          type="button"
                          onClick={() => {
                            setShowEmojiPicker(false);
                            onOpenNitro();
                          }}
                          className="px-2.5 py-1 rounded-full bg-gradient-to-r from-fuchsia-600 to-purple-600 text-[10px] font-bold text-white cursor-pointer"
                        >
                          Nitro
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
                      {stickerTabs.map((cat) => (
                        <button
                          key={cat}
                          type="button"
                          onClick={() => setStickerCategory(cat)}
                          className={`px-2.5 py-1 rounded-full text-[10.5px] font-bold whitespace-nowrap cursor-pointer ${
                            stickerCategory === cat
                              ? 'bg-[#5865f2] text-white'
                              : 'bg-[#21232c] text-[#949ba4] hover:text-white'
                          }`}
                        >
                          {cat}
                        </button>
                      ))}
                    </div>

                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {filteredPack.map((st) => {
                        const locked = st.nitroOnly && !hasNitroStickerAccess;
                        const unlockedNitro = st.nitroOnly && hasNitroStickerAccess;
                        return (
                          <button
                            key={st.id}
                            type="button"
                            onClick={() => {
                              if (locked) {
                                setShowEmojiPicker(false);
                                onOpenNitro?.();
                                return;
                              }
                              recordRecentSticker(st.id);
                              sendRich({
                                content: '',
                                sticker: {
                                  id: st.id,
                                  name: st.name,
                                  emoji: st.emoji,
                                  imageUrl: st.imageUrl,
                                  animated: true,
                                  animType: st.animType,
                                  nitroOnly: st.nitroOnly,
                                },
                              });
                              setShowEmojiPicker(false);
                            }}
                            title={
                              locked
                                ? 'Desbloquear con Nitro'
                                : unlockedNitro
                                ? `${st.name} · Desbloqueado con Nitro`
                                : st.name
                            }
                            className={`relative p-1.5 rounded-xl border flex flex-col items-center gap-1 cursor-pointer transition-all ${
                              locked
                                ? 'bg-[#1b1c24] border-fuchsia-500/25 hover:border-fuchsia-400/60 opacity-80'
                                : unlockedNitro
                                ? 'bg-gradient-to-br from-fuchsia-500/15 to-purple-600/15 border-fuchsia-400/35 hover:border-fuchsia-400'
                                : 'bg-[#21232c] hover:bg-[#2b2d38] border-white/[0.06] hover:border-[#5865f2]'
                            }`}
                          >
                            {locked && (
                              <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-black/80 border border-fuchsia-400/45 flex items-center justify-center text-fuchsia-300 z-10">
                                <Lock className="w-2.5 h-2.5" />
                              </span>
                            )}
                            {unlockedNitro && (
                              <span
                                aria-label="Desbloqueado con Nitro"
                                title="Exclusivo desbloqueado con Nitro"
                                className="absolute top-1.5 right-1.5 w-2.5 h-2.5 rounded-full bg-fuchsia-400 shadow-[0_0_8px_#e879f9] ring-2 ring-[#111217] z-10"
                              />
                            )}
                            <img
                              src={st.imageUrl}
                              alt={st.name}
                              loading="lazy"
                              referrerPolicy="no-referrer"
                              className={`w-12 h-12 object-contain ${
                                locked ? 'grayscale-[35%] opacity-75' : `anim-sticker-${st.animType}`
                              }`}
                            />
                            <span className="text-[9.5px] font-bold text-[#e3e5e8] truncate w-full text-center">
                              {st.name}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()}
            </div>
          );
        })()}
      </div>

      {/* Right Member List Drawer Grouped by Hoisted Roles */}
      {mode === 'channel' && showMembers && server && (() => {
        const rawMembers =
          server.members && server.members.length > 0
            ? server.members
            : [
                {
                  uid: currentUser.id,
                  displayName:
                    currentUser.perServerProfiles?.[server.id]?.nickname || currentUser.displayName,
                  username: currentUser.username,
                  avatar: currentUser.avatar,
                  customAvatarUrl: currentUser.customAvatarUrl,
                  status: currentUser.status,
                  roleIds: server.memberRoleIds?.[currentUser.id] || [],
                  isAdmin: canManage,
                },
              ];

        const hoistedRoles = (server.roles || []).filter(
          (r) => r.hoist && r.id !== 'role-everyone'
        );
        const assignedUids = new Set<string>();
        const groups: { key: string; title: string; color?: string; members: typeof rawMembers }[] = [];

        for (const role of hoistedRoles) {
          const matched = rawMembers.filter((m) => {
            if (assignedUids.has(m.uid)) return false;
            const roleIds = server.memberRoleIds?.[m.uid] || m.roleIds || [];
            return roleIds.includes(role.id);
          });
          if (matched.length > 0) {
            matched.forEach((m) => assignedUids.add(m.uid));
            groups.push({ key: role.id, title: role.name, color: role.color, members: matched });
          }
        }

        const remainingOnline = rawMembers.filter(
          (m) => !assignedUids.has(m.uid) && m.status !== 'offline'
        );
        if (remainingOnline.length > 0) {
          groups.push({ key: 'online', title: 'En línea', members: remainingOnline });
        }

        const remainingOffline = rawMembers.filter(
          (m) => !assignedUids.has(m.uid) && m.status === 'offline'
        );
        if (remainingOffline.length > 0) {
          groups.push({ key: 'offline', title: 'Desconectado', members: remainingOffline });
        }

        return (
          <>
            <div
              onClick={() => setShowMembers(false)}
              className="fixed inset-0 z-30 bg-black/50 lg:hidden"
            />
            <aside className="fixed inset-y-0 right-0 z-40 lg:static lg:z-auto w-64 lg:w-60 shrink-0 bg-[var(--dc-bg-sidebar)] border-l border-[var(--dc-border)] p-3 overflow-y-auto shadow-2xl lg:shadow-none space-y-4">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--dc-text-muted)] tabular-nums">
                  Miembros — {rawMembers.length}
                </p>
                <button
                  type="button"
                  onClick={() => setShowMembers(false)}
                  aria-label="Cerrar miembros"
                  className="lg:hidden p-1 text-[var(--dc-text-muted)] hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {groups.map((grp) => (
                <div key={grp.key} className="space-y-1">
                  <p
                    className="text-[11px] font-bold uppercase tracking-wider px-1 tabular-nums"
                    style={{ color: grp.color || 'var(--dc-text-muted)' }}
                  >
                    {grp.title} — {grp.members.length}
                  </p>
                  {grp.members.map((member) => {
                    const isSelf = member.uid === currentUser.id;
                    const displayName = isSelf
                      ? currentUser.perServerProfiles?.[server.id]?.nickname || currentUser.displayName
                      : member.displayName;
                    const role = getHighestRole(member.uid);
                    const isSelfRow = isSelf && currentUser.nameplate && currentUser.nameplate !== 'none';
                    const isSrvOwner = member.uid === server.ownerId;
                    const isSrvAdmin =
                      member.isAdmin || isSrvOwner || (server.adminIds || []).includes(member.uid);

                    return (
                      <div
                        key={member.uid}
                        onClick={() =>
                          onInspectUser?.(
                            member.uid,
                            {
                              displayName,
                              username: member.username,
                              avatar: member.avatar,
                              customAvatarUrl: member.customAvatarUrl,
                              status: member.status,
                              serverTag: isSelf ? currentUser.serverTag : undefined,
                            },
                            getMemberRoles(member.uid)
                          )
                        }
                        className={`flex items-center gap-2.5 p-1.5 rounded-xl relative overflow-hidden cursor-pointer ${
                          isSelfRow ? 'bg-[var(--dc-bg-card)] border border-[var(--dc-border)]' : 'hover:bg-white/5'
                        }`}
                      >
                        {isSelfRow && <NameplateStripBackground nameplate={currentUser.nameplate} />}
                        <div className="relative z-10">
                          <UserAvatar
                            avatar={isSelf ? currentUser.avatar : member.avatar}
                            customAvatarUrl={isSelf ? currentUser.customAvatarUrl : member.customAvatarUrl}
                            decoration={isSelf ? currentUser.decoration : 'none'}
                            status={isSelf ? currentUser.status : member.status}
                            size="sm"
                            borderColor="var(--dc-bg-sidebar)"
                          />
                        </div>
                        <div className="min-w-0 flex-1 z-10">
                          <div className="flex items-center gap-1">
                            {(() => {
                              const memberStyleSource = isSelf
                                ? currentUser
                                : liveProfilesByUid[member.uid];
                              const hasCustomMemberColor = Boolean(
                                memberStyleSource?.displayNameColorPreset &&
                                  memberStyleSource.displayNameColorPreset !== 'none'
                              );
                              const memberNamePres =
                                memberStyleSource &&
                                (hasCustomMemberColor ||
                                  (memberStyleSource.displayNameStyle &&
                                    memberStyleSource.displayNameStyle !== 'default') ||
                                  memberStyleSource.displayNameGlow)
                                  ? getDisplayNameTextPresentation({
                                      style: memberStyleSource.displayNameStyle,
                                      colorPreset: memberStyleSource.displayNameColorPreset,
                                      customColors: memberStyleSource.displayNameCustomColors,
                                      glow: memberStyleSource.displayNameGlow,
                                      nitroUnlocked:
                                        memberStyleSource.nitroTier !== 'none' ||
                                        hasCustomMemberColor,
                                      fallbackColor: role?.color || '#f2f3f5',
                                    })
                                  : null;
                              return (
                                <span
                                  className={`text-sm truncate ${
                                    memberNamePres
                                      ? memberNamePres.className
                                      : 'font-medium'
                                  }`}
                                  style={
                                    memberNamePres
                                      ? memberNamePres.style
                                      : { color: role?.color || '#f2f3f5' }
                                  }
                                >
                                  {displayName}
                                </span>
                              );
                            })()}
                            {!isSelf && isVerifiedAccount(member.username) && (
                              <VerifiedBadge size="sm" />
                            )}
                            {isSelf && isVerifiedAccount(currentUser.username) && (
                              <VerifiedBadge size="sm" />
                            )}
                            {(isSelf
                              ? isOwnerIdentity({
                                  username: currentUser.username,
                                  email: currentUser.email,
                                })
                              : isOwnerUsername(member.username)) && (
                              <OwnerStaffInsignia size="sm" />
                            )}
                            {(() => {
                              const liveMember = !isSelf ? liveProfilesByUid[member.uid] : undefined;
                              const badgeId = isSelf
                                ? ((currentUser.equippedBadgeIds || []).find((id) =>
                                    isBadgeUnlocked(id as BadgeId, currentUser)
                                  ) as BadgeId | undefined)
                                : (liveMember?.badgeIds?.[0] as BadgeId | undefined);
                              return badgeId ? (
                                <span className="inline-flex items-center shrink-0">
                                  <BadgeArtwork
                                    badgeId={badgeId}
                                    unlocked
                                    user={isSelf ? currentUser : undefined}
                                    customBg={isSelf ? currentUser.ownerBadgeBg : liveMember?.ownerBadgeBg}
                                    size="sm"
                                  />
                                </span>
                              ) : null;
                            })()}
                            {isSrvOwner ? (
                              <span title="Dueño del servidor">
                                <Crown className="w-3.5 h-3.5 text-[#f0b232] shrink-0" />
                              </span>
                            ) : isSrvAdmin ? (
                              <span title="Administrador">
                                <ShieldCheck className="w-3.5 h-3.5 text-[var(--dc-accent-mint)] shrink-0" />
                              </span>
                            ) : null}
                            {isSelf && (currentUser.boostsGiven > 0 || (server.boostCount ?? 0) > 0) && (
                              <span title="Usuario que mejora este servidor">
                                <BoostGemIcon className="w-3.5 h-3.5 shrink-0" />
                              </span>
                            )}
                          </div>
                          {role ? (
                            <p className="text-[10px] font-semibold truncate" style={{ color: role.color }}>
                              {role.name}
                            </p>
                          ) : (
                            <p className="text-[10px] text-[#949ba4] truncate">
                              @{member.username}
                            </p>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              ))}
            </aside>
          </>
        );
      })()}

      {/* Poll Creator Modal */}
      {showPollModal && (
        <div
          onClick={() => setShowPollModal(false)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <form
            onSubmit={handleCreatePoll}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[#111217] border border-white/15 p-5 space-y-3.5 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-white flex items-center gap-2">
                <BarChart2 className="w-4.5 h-4.5 text-[var(--dc-accent-mint)]" />
                <span>Crear encuesta</span>
              </h3>
              <button
                type="button"
                onClick={() => setShowPollModal(false)}
                className="p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <div>
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block mb-1">
                Pregunta
              </label>
              <input
                type="text"
                autoFocus
                value={pollQuestion}
                onChange={(e) => setPollQuestion(e.target.value)}
                placeholder="¿Qué jugamos esta noche?"
                className="w-full bg-[var(--dc-bg-input)] border border-[var(--dc-border)] rounded-xl px-3 py-2 text-sm text-[var(--dc-text-primary)] focus:outline-none focus:border-[var(--dc-accent-mint)]"
              />
            </div>
            <div className="space-y-2">
              <label className="text-[11px] font-bold uppercase tracking-wider text-zinc-400 block">
                Opciones
              </label>
              {pollOptions.map((opt, idx) => (
                <div key={idx} className="flex items-center gap-2">
                  <input
                    type="text"
                    value={opt}
                    onChange={(e) =>
                      setPollOptions((prev) => prev.map((v, i) => (i === idx ? e.target.value : v)))
                    }
                    placeholder={`Opción ${idx + 1}`}
                    className="flex-1 bg-[var(--dc-bg-input)] border border-[var(--dc-border)] rounded-xl px-3 py-2 text-xs text-[var(--dc-text-primary)] focus:outline-none focus:border-[var(--dc-accent-mint)]"
                  />
                  {pollOptions.length > 2 && (
                    <button
                      type="button"
                      onClick={() =>
                        setPollOptions((prev) => prev.filter((_, i) => i !== idx))
                      }
                      className="p-1.5 text-zinc-400 hover:text-red-400 cursor-pointer"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              ))}
              {pollOptions.length < 4 && (
                <button
                  type="button"
                  onClick={() => setPollOptions((prev) => [...prev, ''])}
                  className="text-xs font-semibold text-[var(--dc-accent-mint)] hover:underline cursor-pointer"
                >
                  + Añadir opción
                </button>
              )}
            </div>
            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowPollModal(false)}
                className="px-4 py-2 rounded-full dc-btn-secondary text-xs font-semibold cursor-pointer"
              >
                Cancelar
              </button>
              <button
                type="submit"
                disabled={!pollQuestion.trim() || pollOptions.filter((o) => o.trim()).length < 2}
                className="px-5 py-2 rounded-full dc-btn-primary text-xs font-bold cursor-pointer disabled:opacity-50"
              >
                Publicar encuesta
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Forward Message Modal */}
      {forwardingMessage && (
        <div
          onClick={() => setForwardingMessage(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-[var(--dc-bg-sheet)] border border-[var(--dc-border)] p-5 space-y-3 shadow-2xl"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-display font-bold text-base text-[var(--dc-text-primary)] flex items-center gap-2">
                <Forward className="w-4.5 h-4.5 text-[var(--dc-accent-mint)]" />
                <span>Reenviar mensaje</span>
              </h3>
              <button
                type="button"
                onClick={() => setForwardingMessage(null)}
                className="p-1 text-zinc-400 hover:text-white cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>
            </div>
            <p className="text-xs text-zinc-400 bg-white/[0.04] rounded-xl p-2.5 line-clamp-2">
              "{forwardingMessage.content || forwardingMessage.poll?.question || 'Contenido multimedia'}"
            </p>
            <div className="max-h-60 overflow-y-auto space-y-1">
              {dms.map((d) => (
                <button
                  key={d.id}
                  type="button"
                  onClick={() => {
                    onForwardMessage?.(forwardingMessage, {
                      type: 'dm',
                      id: d.id,
                      label: d.name,
                    });
                    setForwardingMessage(null);
                  }}
                  className="w-full flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-white/10 text-left cursor-pointer"
                >
                  <div className="flex items-center gap-2.5 min-w-0">
                    <UserAvatar avatar={d.avatar} status={d.status} size="xs" />
                    <span className="text-xs font-semibold text-white truncate">{d.name}</span>
                  </div>
                  <span className="text-[11px] font-bold text-[var(--dc-accent-mint)] shrink-0">Enviar</span>
                </button>
              ))}
              {allServers.map((srv) =>
                srv.channels
                  .filter((c) => c.type !== 'voice')
                  .map((ch) => (
                    <button
                      key={ch.id}
                      type="button"
                      onClick={() => {
                        onForwardMessage?.(forwardingMessage, {
                          type: 'channel',
                          id: ch.id,
                          serverId: srv.id,
                          label: `${srv.name} #${ch.name}`,
                        });
                        setForwardingMessage(null);
                      }}
                      className="w-full flex items-center justify-between gap-2 p-2 rounded-xl hover:bg-white/10 text-left cursor-pointer"
                    >
                      <span className="text-xs text-zinc-200 truncate">
                        {srv.name} · <strong>#{ch.name}</strong>
                      </span>
                      <span className="text-[11px] font-bold text-[var(--dc-accent-mint)] shrink-0">Enviar</span>
                    </button>
                  ))
              )}
            </div>
          </div>
        </div>
      )}

      {/* Photo Lightbox */}
      {lightboxPhoto && (
        <div
          onClick={() => setLightboxPhoto(null)}
          className="fixed inset-0 z-50 bg-black/90 backdrop-blur-xs flex items-center justify-center p-4"
        >
          <button
            onClick={() => setLightboxPhoto(null)}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/15 hover:bg-white/25 flex items-center justify-center text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <img
            src={lightboxPhoto}
            alt="Foto ampliada"
            className="max-w-full max-h-[85vh] rounded-2xl object-contain shadow-2xl"
          />
        </div>
      )}

      {/* Long-Press / Contextual Action Bottom Sheet (Discord Mobile Style) */}
      {menuMessageId && (() => {
        const target = messages.find((m) => m.id === menuMessageId);
        if (!target) return null;
        const isTargetMe = target.authorId === currentUser.id || target.authorId === 'me';
        return (
          <div
            onClick={() => setMenuMessageId(null)}
            className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md rounded-t-[28px] sm:rounded-3xl bg-[#1e1f26] border border-white/[0.08] p-4 pb-6 space-y-3 shadow-2xl animate-[slideUp_180ms_ease-out]"
            >
              <div className="sm:hidden w-10 h-1 rounded-full bg-white/25 mx-auto" />

              {/* Quick Emoji Reaction Row + Hint */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between gap-1.5 px-1">
                  {QUICK_EMOJIS.slice(0, 6).map((em) => (
                    <button
                      key={em}
                      type="button"
                      onClick={() => {
                        onToggleReaction(target.id, em);
                        setMenuMessageId(null);
                      }}
                      className="w-11 h-11 rounded-full bg-[#2b2d38] hover:bg-[#363946] flex items-center justify-center text-xl cursor-pointer transition-transform active:scale-90"
                    >
                      {em}
                    </button>
                  ))}
                  <button
                    type="button"
                    onClick={() => {
                      setReactingMessageId(target.id);
                      setMenuMessageId(null);
                    }}
                    title="Más emojis"
                    className="w-11 h-11 rounded-full bg-[#2b2d38] hover:bg-[#363946] flex items-center justify-center text-[#b5bac1] hover:text-white cursor-pointer"
                  >
                    <SmilePlus className="w-5 h-5" />
                  </button>
                </div>
                <p className="text-[11px] text-[#949ba4] text-center font-medium">
                  Toca dos veces un mensaje para ❤️ Reaccionar
                </p>
              </div>

              {/* Grouped Action Card */}
              <div className="rounded-2xl bg-[#262730] border border-white/[0.05] divide-y divide-white/[0.06] overflow-hidden text-sm font-semibold">
                {isTargetMe && !target.audioNote && !target.poll && !target.sticker && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditingMessageId(target.id);
                      setEditDraft(target.content);
                      setMenuMessageId(null);
                    }}
                    className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#e3e5e8] hover:bg-white/[0.05] text-left cursor-pointer"
                  >
                    <Pencil className="w-4.5 h-4.5 text-[#b5bac1]" />
                    <span>Editar mensaje</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setReplyingTo({
                      messageId: target.id,
                      authorName: isTargetMe ? currentUser.displayName : target.authorName,
                      content:
                        target.content ||
                        (target.poll
                          ? target.poll.question
                          : target.audioNote
                            ? 'Nota de voz'
                            : 'Archivo'),
                    });
                    setMenuMessageId(null);
                    inputRef.current?.focus();
                  }}
                  className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#e3e5e8] hover:bg-white/[0.05] text-left cursor-pointer"
                >
                  <Reply className="w-4.5 h-4.5 text-[#b5bac1]" />
                  <span>Responder</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setActiveThreadMsg(target);
                    setMenuMessageId(null);
                  }}
                  className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#e3e5e8] hover:bg-white/[0.05] text-left cursor-pointer"
                >
                  <span className="text-base leading-none">🧵</span>
                  <span>Crear o ver Hilo</span>
                </button>

                {(canPin || isTargetMe) && (
                  <button
                    type="button"
                    onClick={() => {
                      onTogglePinMessage?.(target.id);
                      setMenuMessageId(null);
                    }}
                    className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#e3e5e8] hover:bg-white/[0.05] text-left cursor-pointer"
                  >
                    {target.pinned ? (
                      <PinOff className="w-4.5 h-4.5 text-[#f0b232]" />
                    ) : (
                      <Pin className="w-4.5 h-4.5 text-[#f0b232]" />
                    )}
                    <span>{target.pinned ? 'Desfijar del canal' : 'Fijar mensaje'}</span>
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => {
                    setForwardingMessage(target);
                    setMenuMessageId(null);
                  }}
                  className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#e3e5e8] hover:bg-white/[0.05] text-left cursor-pointer"
                >
                  <Forward className="w-4.5 h-4.5 text-[#b5bac1]" />
                  <span>Reenviar</span>
                </button>

                {target.content && (
                  <button
                    type="button"
                    onClick={() => {
                      void handleTranslateMessage(target);
                      setMenuMessageId(null);
                    }}
                    className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#e3e5e8] hover:bg-white/[0.05] text-left cursor-pointer"
                  >
                    <Languages className="w-4.5 h-4.5 text-[#b5bac1]" />
                    <span>
                      {translatedMsgs[target.id]
                        ? 'Ocultar traducción'
                        : `Traducir (${getLanguageOption(targetAppLang).nativeName})`}
                    </span>
                  </button>
                )}

                {target.content && (
                  <button
                    type="button"
                    onClick={() => {
                      navigator.clipboard?.writeText(target.content).catch(() => {});
                      setCopiedMessageId(target.id);
                      setTimeout(() => setCopiedMessageId(null), 1500);
                      setMenuMessageId(null);
                    }}
                    className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#e3e5e8] hover:bg-white/[0.05] text-left cursor-pointer"
                  >
                    <Copy className="w-4.5 h-4.5 text-[#b5bac1]" />
                    <span>{copiedMessageId === target.id ? 'Texto copiado' : 'Copiar texto'}</span>
                  </button>
                )}
              </div>

              {/* Separate Destructive Action Card */}
              {(isTargetMe || (mode === 'channel' && canManage)) && (
                <div className="rounded-2xl bg-[#262730] border border-white/[0.05] overflow-hidden text-sm font-semibold">
                  <button
                    type="button"
                    onClick={() => {
                      setConfirmDeleteMsgId(target.id);
                      setMenuMessageId(null);
                    }}
                    className="w-full px-4 py-3.5 flex items-center gap-3.5 text-[#f23f43] hover:bg-[#f23f43]/10 text-left cursor-pointer"
                  >
                    <Trash2 className="w-4.5 h-4.5" />
                    <span>Eliminar mensaje</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })()}

      {/* Delete Confirmation Modal (Discord Mobile Style with Message Preview) */}
      {confirmDeleteMsgId && (() => {
        const targetDeleteMsg = messages.find((m) => m.id === confirmDeleteMsgId);
        const isDelMe =
          targetDeleteMsg?.authorId === currentUser.id || targetDeleteMsg?.authorId === 'me';
        return (
          <div
            onClick={() => setConfirmDeleteMsgId(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-[340px] rounded-3xl bg-[#21232c] border border-white/[0.08] p-5 space-y-4 shadow-2xl"
            >
              <div className="space-y-1 text-center">
                <h3 className="font-display font-bold text-lg text-white">Eliminar mensaje</h3>
                <p className="text-xs text-[#b5bac1] leading-relaxed">
                  ¿Seguro que quieres eliminar este mensaje?
                </p>
              </div>

              {targetDeleteMsg && (
                <div className="rounded-2xl bg-[#16171d] border border-white/[0.07] p-3 flex items-start gap-2.5">
                  <UserAvatar
                    avatar={isDelMe ? currentUser.avatar : targetDeleteMsg.authorAvatar}
                    customAvatarUrl={isDelMe ? currentUser.customAvatarUrl : undefined}
                    size="sm"
                    showStatus={false}
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline gap-2">
                      <span className="text-xs font-bold text-white truncate">
                        {isDelMe ? currentUser.displayName : targetDeleteMsg.authorName}
                      </span>
                      <span className="text-[10px] text-[#949ba4] shrink-0">
                        {targetDeleteMsg.timestamp}
                      </span>
                    </div>
                    <p className="text-xs text-[#dbdee1] line-clamp-3 mt-0.5 break-words">
                      {targetDeleteMsg.content ||
                        (targetDeleteMsg.sticker
                          ? `Sticker · ${targetDeleteMsg.sticker.name}`
                          : targetDeleteMsg.audioNote
                            ? 'Nota de voz'
                            : targetDeleteMsg.poll
                              ? targetDeleteMsg.poll.question
                              : 'Archivo adjunto')}
                    </p>
                  </div>
                </div>
              )}

              <div className="space-y-2 pt-0.5">
                <button
                  type="button"
                  onClick={() => {
                    onDeleteMessage?.(confirmDeleteMsgId);
                    setConfirmDeleteMsgId(null);
                  }}
                  className="w-full h-11 rounded-full bg-[#da373c] hover:bg-[#c62f34] text-white text-sm font-bold cursor-pointer transition-colors"
                >
                  Sí
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmDeleteMsgId(null)}
                  className="w-full h-11 rounded-full bg-[#323542] hover:bg-[#3c404f] text-white text-sm font-semibold cursor-pointer transition-colors"
                >
                  No
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Dedicated Message Thread Drawer */}
      {activeThreadMsg && (
        <div
          onClick={() => setActiveThreadMsg(null)}
          className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-[82vh] rounded-t-3xl sm:rounded-3xl bg-[var(--dc-bg-sheet)] border border-[var(--dc-border)] flex flex-col overflow-hidden shadow-2xl animate-[slideUp_200ms_ease-out]"
          >
            <div className="px-4 py-3 border-b border-[var(--dc-border)] flex items-center justify-between bg-[var(--dc-bg-chat)]">
              <div className="min-w-0">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--dc-accent-mint)]">Hilo</p>
                <h3 className="font-display font-bold text-sm text-[var(--dc-text-primary)] truncate">
                  {activeThreadMsg.authorName} · {activeThreadMsg.content || 'Adjunto'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveThreadMsg(null)}
                className="w-8 h-8 rounded-full bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] flex items-center justify-center text-[var(--dc-text-secondary)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3 bg-[var(--dc-bg-chat)]">
              {/* Parent message summary */}
              <div className="p-3 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] space-y-1">
                <div className="flex items-center gap-2">
                  <UserAvatar avatar={activeThreadMsg.authorAvatar} size="xs" showStatus={false} />
                  <span className="text-xs font-bold text-[var(--dc-text-primary)]">{activeThreadMsg.authorName}</span>
                  <span className="text-[10px] text-[var(--dc-text-muted)]">{activeThreadMsg.timestamp}</span>
                </div>
                <p className="text-sm text-[var(--dc-text-primary)] whitespace-pre-wrap">
                  {activeThreadMsg.content || 'Contenido multimedia'}
                </p>
              </div>

              <div className="h-px bg-[var(--dc-border)]" />

              {threadReplies.length === 0 ? (
                <p className="text-center text-xs text-[var(--dc-text-muted)] py-8">
                  Aún no hay respuestas en este hilo. ¡Inicia la conversación!
                </p>
              ) : (
                threadReplies.map((tr) => (
                  <div key={tr.id} className="flex items-start gap-2.5">
                    <UserAvatar avatar={tr.authorAvatar} size="sm" showStatus={false} />
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline gap-2">
                        <span className="text-sm font-semibold text-[var(--dc-text-primary)]">{tr.authorName}</span>
                        <span className="text-[10px] text-[var(--dc-text-muted)]">{tr.timestamp}</span>
                      </div>
                      <p className="text-sm text-[var(--dc-text-primary)] whitespace-pre-wrap break-words">
                        {tr.content}
                      </p>
                    </div>
                  </div>
                ))
              )}
            </div>

            <form
              onSubmit={handleSendThreadReply}
              className="p-3 border-t border-[var(--dc-border)] bg-[var(--dc-bg-sheet)] flex items-center gap-2"
            >
              <input
                type="text"
                autoFocus
                value={threadDraft}
                onChange={(e) => setThreadDraft(e.target.value)}
                placeholder="Responder en este hilo..."
                className="flex-1 bg-[var(--dc-bg-card)] border border-[var(--dc-border)] rounded-full px-4 py-2 text-sm text-[var(--dc-text-primary)] placeholder:text-[var(--dc-text-muted)] focus:outline-none focus:border-[var(--dc-accent-mint)]"
              />
              <button
                type="submit"
                disabled={!threadDraft.trim()}
                aria-label="Enviar respuesta al hilo"
                className="w-9 h-9 rounded-full dc-btn-primary flex items-center justify-center shrink-0 cursor-pointer disabled:opacity-40"
              >
                <SendHorizontal className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
