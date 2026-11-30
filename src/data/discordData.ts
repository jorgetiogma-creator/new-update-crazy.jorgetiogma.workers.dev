import {
  BadgeDefinition,
  ChatMessage,
  DirectMessageThread,
  DropInVoiceRoom,
  FriendActivity,
  NotificationItem,
  PublicUserProfile,
  Quest,
  Server,
  ShopBundle,
  ThemeMode,
  UserProfile,
} from '../types/discord';

export const INITIAL_USER: UserProfile = {
  id: 'guest',
  displayName: 'Usuario',
  username: 'usuario',
  pronouns: '',
  displayNameStyle: 'default',
  status: 'online',
  customStatus: '',
  bio: 'Miembro de Primordial.',
  bannerColor: '#5865F2',
  avatar: 'discord-blurple',
  decoration: 'none',
  profileEffect: 'none',
  profileFrame: 'none',
  nameplate: 'none',
  orbs: 1200,
  memberSince: 'Noviembre 2026',
  note: '',
  nitroTier: 'none',
  serverTag: '',
  unlockedBadgeIds: ['hypesquad'],
  equippedBadgeIds: ['hypesquad'],
  boostsGiven: 0,
  boostStreakMonths: 0,
  giftsSent: 0,
  streamHours: 0,
  gamesPlayedCount: 0,
  accountYears: 0,
  betaTestsCount: 0,
  perServerProfiles: {},
};

export const INITIAL_ACTIVITIES: FriendActivity[] = [];

export const INITIAL_DMS: DirectMessageThread[] = [];

export const INITIAL_SERVERS: Server[] = [];

export interface DiscoverableCommunity {
  name: string;
  category: string;
  members: string;
  online: string;
  desc: string;
  thumb: string;
}

export const DISCOVERABLE_COMMUNITIES: DiscoverableCommunity[] = [];

export interface SearchableFriendEntry {
  id: string;
  displayName: string;
  username: string;
  avatar: PublicUserProfile['avatar'];
  status: PublicUserProfile['status'];
  bio: string;
  customStatus?: string;
}

export const FRIEND_DIRECTORY: SearchableFriendEntry[] = [];

export const PRIMORDIAL_BOT_DM_ID = 'dm-primordial-bot';

export const EPHEMERAL_STATUS_PRESETS: {
  id: string;
  emoji: string;
  label: string;
  text: string;
}[] = [
  { id: 'playing', emoji: '🎮', label: 'Jugando', text: '🎮 Jugando con el squad' },
  { id: 'music', emoji: '🎧', label: 'Escuchando música', text: '🎧 Escuchando música lo-fi' },
  { id: 'chill', emoji: '☕', label: 'Chill', text: '☕ De chill, escribe para hablar' },
  { id: 'available', emoji: '💬', label: 'Disponible', text: '💬 Disponible para chatear' },
  { id: 'study', emoji: '⚡', label: 'En foco', text: '⚡ En modo estudio / proyecto' },
];

export const INITIAL_DROPIN_ROOMS: DropInVoiceRoom[] = [
  {
    id: 'dropin-cafe',
    name: 'Café Primordial',
    topic: 'Entra y sal libremente para charlar un rato',
    category: 'Social',
    accentColor: '#8b5cf6',
    emoji: '☕',
    participants: [
      { id: 'bot-host-1', name: 'Primordial', avatar: 'primordial-bot', speaking: false, muted: false },
    ],
  },
  {
    id: 'dropin-gaming',
    name: 'Gaming Drop-in',
    topic: 'Arma partida rápida sin llamada formal',
    category: 'Gaming',
    accentColor: '#22c55e',
    emoji: '🎮',
    participants: [],
  },
  {
    id: 'dropin-lofi',
    name: 'Música & Focus',
    topic: 'Sala abierta para escuchar beats o estudiar',
    category: 'Música',
    accentColor: '#06b6d4',
    emoji: '🎧',
    participants: [],
  },
];

export const CURATED_PUBLIC_SERVERS: Server[] = [
  {
    id: 'srv-public-lounge',
    name: 'Primordial Lounge',
    shortCode: 'PL',
    iconStyle: 'custom',
    customEmoji: '✨',
    accentColor: '#8b5cf6',
    bannerColor: '#3b1d7a',
    description: 'Sala principal de bienvenida, presentaciones y charlas rápidas con la comunidad.',
    memberCount: 1420,
    memberCountDisplay: '1.4k',
    onlineCount: 184,
    boostLevel: 2,
    boostCount: 7,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'PL',
    channels: [
      {
        id: 'ch-lounge-general',
        name: 'general',
        type: 'text',
        category: 'BIENVENIDA',
        topic: 'Preséntate, comparte tu nota rápida o conversa con la comunidad.',
        messages: [
          {
            id: 'msg-pub-lounge-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            timestamp: 'Hoy',
            content:
              '¡Bienvenido a **Primordial Lounge**! Puedes saludar aquí, probar salas Drop-in de voz o ganar Orbs gratis con cada mensaje.',
            reactions: [
              { emoji: '👋', count: 18, reacted: false },
              { emoji: '💜', count: 12, reacted: false },
            ],
          },
        ],
      },
      {
        id: 'ch-lounge-presentaciones',
        name: 'presentaciones',
        type: 'text',
        category: 'BIENVENIDA',
        topic: 'Cuenta qué te gusta hacer y encuentra gente con gustos similares.',
        messages: [
          {
            id: 'msg-pub-lounge-2',
            authorId: 'primordial-bot',
            authorName: 'Primordial',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            timestamp: 'Hoy',
            content: '¿Qué juegas o escuchas últimamente? Deja tu saludo para romper el hielo.',
            reactions: [{ emoji: '🔥', count: 7, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-lounge-voz',
        name: 'Café Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Entrada rápida sin llamada formal',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-gaming',
    name: 'Gaming & Squads',
    shortCode: 'GS',
    iconStyle: 'custom',
    customEmoji: '🎮',
    accentColor: '#22c55e',
    bannerColor: '#0f3d26',
    description: 'Encuentra dúo o squad para Valorant, Minecraft, Fortnite, ZZZ y juegos cooperativos.',
    memberCount: 2850,
    memberCountDisplay: '2.8k',
    onlineCount: 312,
    boostLevel: 3,
    boostCount: 14,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'GG',
    channels: [
      {
        id: 'ch-gaming-lfg',
        name: 'buscar-equipo',
        type: 'text',
        category: 'SQUADS',
        topic: 'Di tu juego y región para armar partida al instante.',
        messages: [
          {
            id: 'msg-pub-gaming-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            timestamp: 'Hoy',
            content: '¿Buscas equipo? Escribe el juego y únete directo al canal **Voz Squad**.',
            reactions: [{ emoji: '🎮', count: 21, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-gaming-clips',
        name: 'clips-y-logros',
        type: 'text',
        category: 'SQUADS',
        topic: 'Comparte capturas y mejores momentos.',
        messages: [],
      },
      {
        id: 'ch-gaming-voz',
        name: 'Voz Squad Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Salta directo a jugar',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-music',
    name: 'Música & Lo-Fi',
    shortCode: 'ML',
    iconStyle: 'custom',
    customEmoji: '🎧',
    accentColor: '#06b6d4',
    bannerColor: '#0d3647',
    description: 'Playlists compartidas, sesiones lo-fi, recomendaciones musicales y salas de escucha.',
    memberCount: 980,
    memberCountDisplay: '980',
    onlineCount: 95,
    boostLevel: 1,
    boostCount: 4,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'FM',
    channels: [
      {
        id: 'ch-music-now',
        name: 'que-escuchas',
        type: 'text',
        category: 'SONIDO',
        topic: 'Comparte el tema que tienes en bucle hoy.',
        messages: [
          {
            id: 'msg-pub-music-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            timestamp: 'Hoy',
            content: 'Deja aquí tu canción del día o entra a **Radio Lo-Fi** mientras chateas.',
            reactions: [{ emoji: '🎵', count: 14, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-music-voz',
        name: 'Radio Lo-Fi Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Sala relajada de audio abierto',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-art',
    name: 'Arte, Diseño & Tech',
    shortCode: 'AT',
    iconStyle: 'custom',
    customEmoji: '🎨',
    accentColor: '#ec4899',
    bannerColor: '#4c1138',
    description: 'Espacio para ilustradores, desarrolladores, editores y creadores digitales.',
    memberCount: 1140,
    memberCountDisplay: '1.1k',
    onlineCount: 118,
    boostLevel: 2,
    boostCount: 6,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'ART',
    channels: [
      {
        id: 'ch-art-showcase',
        name: 'galeria-y-proyectos',
        type: 'text',
        category: 'ESTUDIO',
        topic: 'Muestra diseños, avatares, código o ideas en progreso.',
        messages: [
          {
            id: 'msg-pub-art-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            timestamp: 'Hoy',
            content: 'Comparte tu último proyecto o pide feedback de diseño y desarrollo.',
            reactions: [{ emoji: '✨', count: 15, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-art-voz',
        name: 'Mesa Creativa',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Charla abierta mientras creas',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
  {
    id: 'srv-public-anime',
    name: 'Anime & Cultura',
    shortCode: 'AC',
    iconStyle: 'custom',
    customEmoji: '🌙',
    accentColor: '#f59e0b',
    bannerColor: '#4a260a',
    description: 'Debates de estrenos, manga, bandas sonoras y recomendaciones sin spoilers.',
    memberCount: 1760,
    memberCountDisplay: '1.7k',
    onlineCount: 204,
    boostLevel: 2,
    boostCount: 9,
    isDiscoverable: true,
    communityEnabled: true,
    activeServerTag: 'ANI',
    channels: [
      {
        id: 'ch-anime-general',
        name: 'estrenos-y-manga',
        type: 'text',
        category: 'CULTURA',
        topic: 'Habla de tus series favoritas y pide recomendaciones.',
        messages: [
          {
            id: 'msg-pub-anime-1',
            authorId: 'primordial-bot',
            authorName: 'Primordial',
            authorAvatar: 'primordial-bot',
            authorIsBot: true,
            timestamp: 'Hoy',
            content: '¿Qué serie o manga recomiendas para ver este fin de semana?',
            reactions: [{ emoji: '🍿', count: 19, reacted: false }],
          },
        ],
      },
      {
        id: 'ch-anime-voz',
        name: 'Watchparty Drop-in',
        type: 'voice',
        category: 'VOZ ABIERTA',
        topic: 'Sala rápida de comentarios',
        voiceParticipants: [],
        messages: [],
      },
    ],
  },
];

export function createWelcomeBotThread(displayName?: string): DirectMessageThread {
  const safeName = displayName && displayName !== 'Usuario' ? displayName : 'viajero';
  return {
    id: PRIMORDIAL_BOT_DM_ID,
    name: 'Primordial',
    username: 'primordial.bot',
    avatar: 'primordial-bot',
    isBot: true,
    pinned: true,
    favorite: true,
    status: 'online',
    lastMessagePreview: '👋 ¡Bienvenido! Prueba /ayuda o personaliza tu perfil.',
    lastTimestamp: 'Fijado',
    messages: [
      {
        id: 'bot-welcome-1',
        authorId: 'primordial-bot',
        authorName: 'Primordial',
        authorAvatar: 'primordial-bot',
        authorIsBot: true,
        timestamp: 'Hoy',
        pinned: true,
        content:
          `¡Hola **${safeName}**! Soy **Primordial**, tu guía interactivo.\n\nDesde aquí puedes configurar tu perfil, probar comandos como **/ayuda**, **/orbs**, **/tema**, **/voz** o descubrir comunidades activas con un clic.`,
        reactions: [{ emoji: '💜', count: 1, reacted: true }],
        quickReplies: [
          { id: 'qr-help', label: '⚡ Probar /ayuda', command: '/ayuda' },
          { id: 'qr-orbs', label: '💎 ¿Cómo gano Orbs?', command: '/orbs' },
          { id: 'qr-profile', label: '🎨 Configurar perfil', navigateTo: 'tu' },
          { id: 'qr-discover', label: '🧭 Explorar servidores', navigateTo: 'discover' },
          { id: 'qr-shop', label: '🛍️ Ir a Tienda', navigateTo: 'tienda' },
        ],
      },
    ],
  };
}

export function generateBotReply(
  rawInput: string,
  user: UserProfile,
  currentTheme: ThemeMode
): ChatMessage {
  const clean = rawInput.trim().toLowerCase();
  let content = '';
  let quickReplies: ChatMessage['quickReplies'] = [
    { id: 'qr-cmd-ayuda', label: '📜 Ver comandos', command: '/ayuda' },
    { id: 'qr-cmd-orbs', label: '💎 Ver mis Orbs', command: '/orbs' },
    { id: 'qr-nav-tienda', label: '🛍️ Tienda', navigateTo: 'tienda' },
  ];

  if (clean.startsWith('/ayuda') || clean === 'ayuda' || clean === 'help') {
    content =
      '✨ **Comandos disponibles de Primordial**\n' +
      '• **/perfil** — Revisa tu perfil, insignia y personalización\n' +
      '• **/orbs** — Consulta tu saldo y cómo ganar Orbs gratis\n' +
      '• **/tema** — Opciones de temas de interfaz de la Tienda\n' +
      '• **/voz** — Salas Drop-in y efectos de entrada de voz\n' +
      '• **/estado** — Cómo publicar notas rápidas efímeras\n' +
      '• **/amigos** — Genera tu enlace directo para invitar amigos';
    quickReplies = [
      { id: 'qr-1', label: '💎 /orbs', command: '/orbs' },
      { id: 'qr-2', label: '🎨 /perfil', command: '/perfil' },
      { id: 'qr-3', label: '🎙️ /voz', command: '/voz' },
      { id: 'qr-4', label: '🔗 /amigos', command: '/amigos' },
    ];
  } else if (clean.startsWith('/orbs') || clean.includes('orb')) {
    content =
      `💎 Tienes **${user.orbs.toLocaleString('es-ES')} Orbs** en tu cuenta.\n\n` +
      'Ganas **Orbs gratis por tu actividad**:\n' +
      '• **+15 Orbs** al enviar mensajes en chats y servidores\n' +
      '• **+25 Orbs** al publicar una nota o estado rápido\n' +
      '• **+30 Orbs** al entrar a una sala de voz Drop-in o comunidad\n' +
      '• **+100 Orbs** al compartir o abrir un enlace de invitación';
    quickReplies = [
      { id: 'qr-shop-orbs', label: '🛍️ Canjear en Tienda', navigateTo: 'tienda' },
      { id: 'qr-quests-orbs', label: '🏆 Ver Misiones', navigateTo: 'misiones' },
      { id: 'qr-voice-orbs', label: '🎙️ Probar sala Drop-in', navigateTo: 'voice' },
    ];
  } else if (clean.startsWith('/perfil')) {
    content =
      `🪪 **Resumen de tu perfil**: **${user.displayName}** (@${user.username})\n` +
      `• Accesorio activo: **${user.decoration || 'none'}**\n` +
      `• Insignias equipadas: **${user.equippedBadgeIds.length}**\n\n` +
      'Toca el botón de abajo para editar tu biografía, foto, color del nombre o accesorio animado.';
    quickReplies = [
      { id: 'qr-edit-prof', label: '✏️ Abrir Mi Perfil', navigateTo: 'tu' },
      { id: 'qr-shop-prof', label: '✨ Accesorios y Temas', navigateTo: 'tienda' },
    ];
  } else if (clean.startsWith('/tema')) {
    content =
      `🎨 Tu tema actual de interfaz es **${currentTheme}**.\n` +
      'En la **Tienda** puedes desbloquear los temas **Cyber Neón**, **Esmeralda** y **Carmesí Nocturno** usando tus Orbs ganados por actividad.';
    quickReplies = [
      { id: 'qr-open-shop-theme', label: '🎨 Ver Temas en Tienda', navigateTo: 'tienda' },
    ];
  } else if (clean.startsWith('/voz')) {
    content =
      '🎙️ Las **Salas Drop-in** te permiten entrar y salir de voz con un toque, sin llamadas formales.\n' +
      `Tu efecto de entrada actual es: **${user.voiceEntryEffect || 'Estándar'}**. ¡Consigue sonidos Arcade, Cyber Warp o Aurora en la Tienda!`;
    quickReplies = [
      { id: 'qr-join-dropin', label: '🔊 Entrar a Café Primordial', navigateTo: 'voice' },
      { id: 'qr-shop-voice', label: '🎵 Ver Efectos de Voz', navigateTo: 'tienda' },
    ];
  } else if (clean.startsWith('/estado') || clean.startsWith('/nota')) {
    content =
      '📝 En la parte superior de **Mensajes**, toca **"+ Tu nota"** para compartir qué estás jugando, escuchando música o si estás disponible. ¡Además te da **+25 Orbs**!';
    quickReplies = [
      { id: 'qr-friends-note', label: '👥 Invitar amigos', command: '/amigos' },
    ];
  } else if (clean.startsWith('/amigos') || clean.startsWith('/invitar')) {
    content =
      '🔗 Desde **Añadir amigo** puedes copiar tu **enlace de invitación directo** o enviarlo por **WhatsApp** con un clic para sumar amigos externos y ganar **+100 Orbs**.';
    quickReplies = [
      { id: 'qr-open-friends', label: '🔗 Abrir Invitaciones', navigateTo: 'amigos' },
    ];
  } else if (clean.startsWith('/tienda')) {
    content =
      '🛍️ En la **Tienda** encontrarás marcos desde **60 Orbs**, temas completos para la app, efectos de entrada en salas de voz e insignias exclusivas.';
    quickReplies = [{ id: 'qr-go-tienda', label: '🛍️ Ir a Tienda ahora', navigateTo: 'tienda' }];
  } else {
    content =
      `¡Recibido, **${user.displayName}**! 😊 Puedes escribir **/ayuda** para ver todos mis comandos o elegir una acción rápida debajo:`;
    quickReplies = [
      { id: 'qr-f-1', label: '⚡ /ayuda', command: '/ayuda' },
      { id: 'qr-f-2', label: '🧭 Descubrir comunidades', navigateTo: 'discover' },
      { id: 'qr-f-3', label: '🎙️ Sala Drop-in', navigateTo: 'voice' },
      { id: 'qr-f-4', label: '🔗 Invitar amigos', navigateTo: 'amigos' },
    ];
  }

  return {
    id: `bot-reply-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
    authorId: 'primordial-bot',
    authorName: 'Primordial',
    authorAvatar: 'primordial-bot',
    authorIsBot: true,
    timestamp: new Date().toLocaleTimeString('es-ES', { hour: '2-digit', minute: '2-digit' }),
    createdAtMs: Date.now(),
    content,
    reactions: [],
    quickReplies,
  };
}

export const INITIAL_QUESTS: Quest[] = [
  {
    id: 'q-dune',
    title: 'MISIÓN DUNE: PART THREE',
    sponsor: 'Warner Bros. Pictures',
    endsAt: 'Acaba el 27/11',
    rewardOrbs: 200,
    nitroMultiplier: 'Desbloquea x1,2',
    description: '¡Ve el vídeo completo para ganar 200 Orbs!',
    ctaLabel: 'Ver 10 s',
    secondaryLabel: 'Unirse al servid...',
    durationSeconds: 10,
    videoUrl: '/assets/videos/quest_dune.mp4',
    artVariant: 'dune',
    claimed: false,
  },
  {
    id: 'q-badges',
    title: 'MISIÓN BADGES 2.0',
    sponsor: 'Primordial',
    endsAt: 'Acaba el 30/11',
    rewardOrbs: 200,
    nitroMultiplier: 'Desbloquea x1,2',
    description: '¡Ve el vídeo completo para ganar 200 Orbs!',
    ctaLabel: 'Ver 8 s',
    secondaryLabel: 'Más información',
    durationSeconds: 8,
    videoUrl: '/assets/videos/quest_badges.mp4',
    artVariant: 'badges',
    claimed: false,
  },
  {
    id: 'q-exterminauts',
    title: 'MISIÓN EXTERMINAUTS TRAILER',
    sponsor: 'Level Infinite',
    endsAt: 'Acaba el 16/12',
    rewardOrbs: 200,
    nitroMultiplier: 'Desbloquea x1,2',
    description: '¡Ve el vídeo completo para ganar 200 Orbs!',
    ctaLabel: 'Ver 12 s',
    secondaryLabel: 'Más información',
    durationSeconds: 12,
    videoUrl: '/assets/videos/quest_exterminauts.mp4',
    artVariant: 'exterminauts',
    claimed: false,
  },
  {
    id: 'q-dec4-01',
    title: 'ANUNCIO CYBERPUNK 2077: PHANTOM LIBERTY',
    sponsor: 'CD PROJEKT RED',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 250,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Ve el vídeo de Dogtown para conseguir 250 Orbs.',
    ctaLabel: 'Ver 11 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 11,
    videoUrl: '/assets/videos/quest_cyberpunk.mp4',
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Videojuego',
    adBrand: 'CYBERPUNK 2077',
    adTagline: 'Edición Definitiva · Dogtown te espera',
    bannerGradient: ['#b91c1c', '#18181b', '#eab308'],
    claimed: false,
  },
  {
    id: 'q-dec4-02',
    title: 'ANUNCIO VALORANT: ACTO INVIERNO',
    sponsor: 'Riot Games',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 300,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Mira el tráiler real del pase de batalla por 300 Orbs.',
    ctaLabel: 'Ver 9 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 9,
    videoUrl: '/assets/videos/quest_valorant.mp4',
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Esports',
    adBrand: 'VALORANT',
    adTagline: 'Nuevo mapa y colección Nocturnum',
    bannerGradient: ['#e11d48', '#0f172a', '#38bdf8'],
    claimed: false,
  },
  {
    id: 'q-dec4-03',
    title: 'ANUNCIO SPOTIFY WRAPPED EN DIRECTO',
    sponsor: 'Spotify',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 200,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Descubre el vídeo musical del año y gana 200 Orbs.',
    ctaLabel: 'Ver 8 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 8,
    videoUrl: '/assets/videos/quest_spotify.mp4',
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Música',
    adBrand: 'SPOTIFY',
    adTagline: 'Tu banda sonora de todo el año',
    bannerGradient: ['#16a34a', '#052e16', '#18181b'],
    claimed: false,
  },
  {
    id: 'q-dec4-04',
    title: 'ANUNCIO MONSTER HUNTER WILDS',
    sponsor: 'Capcom',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 280,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Explora las Tierras Prohibidas en este tráiler por 280 Orbs.',
    ctaLabel: 'Ver 14 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 14,
    videoUrl: '/assets/videos/quest_mh.mp4',
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Videojuego',
    adBrand: 'MONSTER HUNTER',
    adTagline: 'Caza cooperativa de nueva generación',
    bannerGradient: ['#b45309', '#1c1917', '#dc2626'],
    claimed: false,
  },
  {
    id: 'q-dec4-05',
    title: 'ANUNCIO NVIDIA GEFORCE RTX SERIE 50',
    sponsor: 'NVIDIA GeForce',
    endsAt: 'Acaba el 4/12',
    rewardOrbs: 300,
    nitroMultiplier: 'Máx. 300 Orbs',
    description: 'Ve la presentación real y gana 300 Orbs.',
    ctaLabel: 'Ver 10 s',
    secondaryLabel: 'Detalles',
    durationSeconds: 10,
    videoUrl: '/assets/videos/quest_nvidia.mp4',
    artVariant: 'ad',
    isLimitedTime: true,
    category: 'Hardware',
    adBrand: 'NVIDIA RTX',
    adTagline: 'Trazado de rayos completo e IA local',
    bannerGradient: ['#65a30d', '#09090b', '#1e293b'],
    claimed: false,
  },
];

export const SHOP_FRAME_CATALOG: {
  frameId:
    | 'frame-eclipse'
    | 'frame-lavender-crest'
    | 'frame-angel-frost'
    | 'frame-cyber-wings'
    | 'frame-sakura-vine'
    | 'frame-amethyst-wings'
    | 'frame-imperial-crown'
    | 'frame-shadow-vortex'
    | 'frame-panda-bamboo';
  bundleId: string;
  title: string;
  shortTitle: string;
  imageUrl: string;
  accent: string;
  swatches: string[];
  priceOrbs: number;
  priceUsd: string;
  profileEffectId?: 'vortice-sombra';
  effectTitle?: string;
}[] = [
  {
    frameId: 'frame-shadow-vortex',
    bundleId: 'bundle-frame-shadow-vortex',
    title: 'Vórtice de Sombra',
    shortTitle: 'Vórtice Sombra',
    imageUrl: '/assets/frames/frame_shadow_vortex.png',
    accent: '#9333ea',
    swatches: ['#581c87', '#9333ea', '#c084fc'],
    priceOrbs: 380,
    priceUsd: '4,99 US$',
    profileEffectId: 'vortice-sombra',
    effectTitle: 'Efecto Vórtice de Sombra',
  },
  {
    frameId: 'frame-panda-bamboo',
    bundleId: 'bundle-frame-panda-bamboo',
    title: 'Panda de Bambú',
    shortTitle: 'Panda Bambú',
    imageUrl: '/assets/frames/frame_panda_bamboo.png',
    accent: '#22c55e',
    swatches: ['#22c55e', '#84cc16', '#38bdf8'],
    priceOrbs: 290,
    priceUsd: '3,79 US$',
  },
  {
    frameId: 'frame-eclipse',
    bundleId: 'bundle-frame-eclipse',
    title: 'Eclipse Carmesí & Orbe',
    shortTitle: 'Eclipse Carmesí',
    imageUrl: '/assets/frames/frame_1.png',
    accent: '#a855f7',
    swatches: ['#991b1b', '#a855f7', '#e2e8f0'],
    priceOrbs: 220,
    priceUsd: '2,99 US$',
  },
  {
    frameId: 'frame-lavender-crest',
    bundleId: 'bundle-frame-lavender-crest',
    title: 'Cresta Real Lavanda',
    shortTitle: 'Cresta Lavanda',
    imageUrl: '/assets/frames/frame_2.png',
    accent: '#c084fc',
    swatches: ['#c084fc', '#fde68a', '#e9d5ff'],
    priceOrbs: 250,
    priceUsd: '3,49 US$',
  },
  {
    frameId: 'frame-angel-frost',
    bundleId: 'bundle-frame-angel-frost',
    title: 'Alas de Cristal Glacial',
    shortTitle: 'Alas Cristalinas',
    imageUrl: '/assets/frames/frame_3.png',
    accent: '#38bdf8',
    swatches: ['#38bdf8', '#e0f2fe', '#c084fc'],
    priceOrbs: 300,
    priceUsd: '3,99 US$',
  },
  {
    frameId: 'frame-cyber-wings',
    bundleId: 'bundle-frame-cyber-wings',
    title: 'Alas Prisma Neón',
    shortTitle: 'Alas Prisma',
    imageUrl: '/assets/frames/frame_4.png',
    accent: '#818cf8',
    swatches: ['#3b82f6', '#c084fc', '#f59e0b'],
    priceOrbs: 320,
    priceUsd: '4,49 US$',
  },
  {
    frameId: 'frame-sakura-vine',
    bundleId: 'bundle-frame-sakura-vine',
    title: 'Enredadera Sakura',
    shortTitle: 'Sakura Mística',
    imageUrl: '/assets/frames/frame_5.png',
    accent: '#ec4899',
    swatches: ['#ec4899', '#fbcfe8', '#581c87'],
    priceOrbs: 240,
    priceUsd: '3,29 US$',
  },
  {
    frameId: 'frame-amethyst-wings',
    bundleId: 'bundle-frame-amethyst-wings',
    title: 'Alas Amatista Real',
    shortTitle: 'Alas Amatista',
    imageUrl: '/assets/frames/frame_6.png',
    accent: '#9333ea',
    swatches: ['#9333ea', '#38bdf8', '#e2e8f0'],
    priceOrbs: 280,
    priceUsd: '3,79 US$',
  },
  {
    frameId: 'frame-imperial-crown',
    bundleId: 'bundle-frame-imperial-crown',
    title: 'Corona Imperial Violeta',
    shortTitle: 'Corona Imperial',
    imageUrl: '/assets/frames/frame_7.png',
    accent: '#a855f7',
    swatches: ['#7c3aed', '#f472b6', '#60a5fa'],
    priceOrbs: 350,
    priceUsd: '4,99 US$',
  },
];

export const SHOP_ACCESSORY_CATALOG = SHOP_FRAME_CATALOG;

const BASE_SHOP_BUNDLES: ShopBundle[] = SHOP_FRAME_CATALOG.map((f) => ({
  id: f.bundleId,
  title: f.title,
  shortTitle: f.shortTitle,
  category: 'personalizacion',
  priceOrbs: f.priceOrbs,
  priceUsd: f.priceUsd,
  colorSwatches: f.swatches,
  artVariant: f.frameId,
  items: [
    {
      id: `item-${f.frameId}`,
      name: f.title,
      kind: 'Accesorio de perfil',
      decorationId: f.frameId,
    },
    ...(f.profileEffectId
      ? [
          {
            id: `item-${f.profileEffectId}`,
            name: f.effectTitle || f.title,
            kind: 'Efecto de perfil' as const,
            profileEffectId: f.profileEffectId,
          },
        ]
      : []),
  ],
}));

const TENAZAS_ENTE_BUNDLE: ShopBundle = {
  id: 'bundle-tenazas-ente',
  title: 'Tenazas del Ente',
  shortTitle: 'Tenazas Carmesí',
  category: 'personalizacion',
  priceOrbs: 340,
  priceUsd: '4,49 US$',
  colorSwatches: ['#9f283b', '#7f1d1d', '#be185d'],
  artVariant: 'tenazas-ente',
  items: [
    {
      id: 'item-tenazas-ente',
      name: 'Tenazas del Ente',
      kind: 'Accesorio de perfil',
      decorationId: 'tenazas-ente',
    },
  ],
};

export const INITIAL_SHOP_BUNDLES: ShopBundle[] = [
  ...BASE_SHOP_BUNDLES.slice(0, 2),
  TENAZAS_ENTE_BUNDLE,
  ...BASE_SHOP_BUNDLES.slice(2),
];

export interface StickerPackItem {
  id: string;
  name: string;
  emoji: string;
  imageUrl: string;
  category: 'Expresiones' | 'Anime' | 'Reacciones' | 'Brillos' | 'Nitro Exclusivo';
  animType: 'bounce' | 'float' | 'pulse' | 'wiggle' | 'glow' | 'sparkle';
  nitroOnly: boolean;
}

const STICKER_ANIMS: StickerPackItem['animType'][] = [
  'bounce',
  'float',
  'pulse',
  'wiggle',
  'glow',
  'sparkle',
];

const STICKER_CATEGORIES: StickerPackItem['category'][] = [
  'Expresiones',
  'Anime',
  'Reacciones',
  'Brillos',
  'Nitro Exclusivo',
];

const STICKER_EMOJIS = ['✨', '💜', '🔥', '😎', '🌸', '⚡', '💫', '🎭', '🥳', '💎'];

export const UPLOADED_STICKER_PACK: StickerPackItem[] = Array.from({ length: 165 }, (_, idx) => {
  const num = idx + 1;
  const padded = String(num).padStart(3, '0');
  const isNitro = num % 3 === 0 || num > 110;
  const category = isNitro
    ? 'Nitro Exclusivo'
    : STICKER_CATEGORIES[idx % 4];
  return {
    id: `stk-${padded}`,
    name: `Sticker #${num}`,
    emoji: STICKER_EMOJIS[idx % STICKER_EMOJIS.length],
    imageUrl: `/assets/stickers/pack/stk_${padded}.png`,
    category,
    animType: STICKER_ANIMS[idx % STICKER_ANIMS.length],
    nitroOnly: isNitro,
  };
});

export interface ViralGifItem {
  id: string;
  title: string;
  category: 'Memes Virales' | 'Reacciones' | 'Gaming & Anime' | 'Hype & Fiesta';
  url: string;
  emoji: string;
  animType: 'bounce' | 'float' | 'pulse' | 'wiggle' | 'glow' | 'sparkle';
}

export const VIRAL_MEME_GIFS: ViralGifItem[] = [
  {
    id: 'gif-cat-vibe',
    title: 'Cat Vibing',
    category: 'Memes Virales',
    emoji: '🐱',
    url: 'https://media.giphy.com/media/GeimqsH0TLDt4tScGw/giphy.gif',
    animType: 'bounce',
  },
  {
    id: 'gif-stonks',
    title: 'Stonks Max',
    category: 'Memes Virales',
    emoji: '📈',
    url: 'https://media.giphy.com/media/YnkMcHgNIMW4Yfmjxr/giphy.gif',
    animType: 'pulse',
  },
  {
    id: 'gif-this-is-fine',
    title: 'This Is Fine',
    category: 'Memes Virales',
    emoji: '🔥',
    url: 'https://media.giphy.com/media/QMHoU66sBXqqLqYvGO/giphy.gif',
    animType: 'wiggle',
  },
  {
    id: 'gif-elmo-fire',
    title: 'Elmo Caos',
    category: 'Memes Virales',
    emoji: '😈',
    url: 'https://media.giphy.com/media/yr7n0u3qzO9nG/giphy.gif',
    animType: 'glow',
  },
  {
    id: 'gif-mind-blown',
    title: 'Mind Blown',
    category: 'Reacciones',
    emoji: '🤯',
    url: 'https://media.giphy.com/media/xT0xeJpnrWC4XWblEk/giphy.gif',
    animType: 'sparkle',
  },
  {
    id: 'gif-leonardo-cheers',
    title: 'Brindis Épico',
    category: 'Reacciones',
    emoji: '🥂',
    url: 'https://media.giphy.com/media/g9582DNuQppxC/giphy.gif',
    animType: 'float',
  },
  {
    id: 'gif-pikachu-shock',
    title: 'Pikachu Shocked',
    category: 'Reacciones',
    emoji: '⚡',
    url: 'https://media.giphy.com/media/6nWhy3ulBL7GSCvKw6/giphy.gif',
    animType: 'bounce',
  },
  {
    id: 'gif-nod-respect',
    title: 'Respeto Total',
    category: 'Reacciones',
    emoji: '🫡',
    url: 'https://media.giphy.com/media/NEvPzZ8bd1V4Y/giphy.gif',
    animType: 'pulse',
  },
  {
    id: 'gif-hacker-type',
    title: 'Modo Pro Gamer',
    category: 'Gaming & Anime',
    emoji: '💻',
    url: 'https://media.giphy.com/media/B4dt6rXq6nABilHTYM/giphy.gif',
    animType: 'glow',
  },
  {
    id: 'gif-anime-hype',
    title: 'Aura Poderosa',
    category: 'Gaming & Anime',
    emoji: '⚡',
    url: 'https://media.giphy.com/media/GRSnxyhJnPsaQy9YLn/giphy.gif',
    animType: 'sparkle',
  },
  {
    id: 'gif-gg-victory',
    title: 'GG Victoria',
    category: 'Gaming & Anime',
    emoji: '🏆',
    url: 'https://media.giphy.com/media/l0MYt5jPR6QX5pnqM/giphy.gif',
    animType: 'bounce',
  },
  {
    id: 'gif-kermit-tea',
    title: 'Observando el Chat',
    category: 'Gaming & Anime',
    emoji: '🍵',
    url: 'https://media.giphy.com/media/Nw8z2olm0nGHC/giphy.gif',
    animType: 'float',
  },
  {
    id: 'gif-party-parrot',
    title: 'Fiesta Total',
    category: 'Hype & Fiesta',
    emoji: '🎉',
    url: 'https://media.giphy.com/media/l3q2Z6S6n38zjPswo/giphy.gif',
    animType: 'wiggle',
  },
  {
    id: 'gif-confetti-win',
    title: 'Celebración W',
    category: 'Hype & Fiesta',
    emoji: '🥳',
    url: 'https://media.giphy.com/media/26u4cqiYI30juCOGY/giphy.gif',
    animType: 'sparkle',
  },
  {
    id: 'gif-dance-vibe',
    title: 'Baile Viral',
    category: 'Hype & Fiesta',
    emoji: '🕺',
    url: 'https://media.giphy.com/media/13CoXDiaCcCoyk/giphy.gif',
    animType: 'bounce',
  },
  {
    id: 'gif-applause',
    title: 'Aplauso Maestro',
    category: 'Hype & Fiesta',
    emoji: '👏',
    url: 'https://media.giphy.com/media/nbvFVPiEiJH6JOGIok/giphy.gif',
    animType: 'pulse',
  },
];

export const INITIAL_NOTIFICATIONS: NotificationItem[] = [];

export const BADGE_DEFINITIONS: BadgeDefinition[] = [
  {
    id: 'hypesquad',
    title: 'ESPADA DE AVENTURERO',
    shortTitle: 'HypeSquad',
    description: 'Participaste en eventos oficiales y misiones destacadas de Primordial.',
    hasNotificationDot: true,
    tiers: [
      { id: 'hs-1', name: 'Aventurero', requirementLabel: 'Desbloqueada', threshold: 1, color: '#38bdf8' },
    ],
  },
  {
    id: 'misiones',
    title: 'MISIONES COMPLETADAS',
    shortTitle: 'Misiones',
    description: 'Completa Misiones de Primordial para conseguir Orbs y esta insignia exclusiva.',
    tiers: [
      { id: 'mis-1', name: 'Explorador de Misiones', requirementLabel: '1 misión', threshold: 1, color: '#818cf8' },
    ],
  },
  {
    id: 'nitro',
    title: 'PRIMORDIAL NITRO',
    shortTitle: 'Nitro',
    description: 'Suscríbete a Primordial Nitro para desbloquear y hacer evolucionar esta insignia con tu racha.',
    ctaLabel: 'Obtener Nitro',
    tiers: [
      { id: 'ni-1', name: '1 mes', requirementLabel: '1 mes', threshold: 1, color: '#a855f7' },
      { id: 'ni-2', name: '3 meses', requirementLabel: '3 meses', threshold: 3, color: '#ec4899' },
      { id: 'ni-3', name: '6 meses', requirementLabel: '6 meses', threshold: 6, color: '#f43f5e' },
      { id: 'ni-4', name: '1 año', requirementLabel: '1 año', threshold: 12, color: '#f59e0b' },
    ],
  },
  {
    id: 'mejora',
    title: 'MEJORA DEL SERVIDOR',
    shortTitle: 'Mejora del servidor',
    description: 'Boost 1 server to unlock this badge.',
    ctaLabel: 'Mejorar un servidor',
    tiers: [
      { id: 'mj-1', name: '1 mes', requirementLabel: '1 mes', threshold: 1, color: '#f472b6' },
      { id: 'mj-2', name: '2 meses', requirementLabel: '2 meses', threshold: 2, color: '#f472b6' },
      { id: 'mj-3', name: '3 meses', requirementLabel: '3 meses', threshold: 3, color: '#ec4899' },
      { id: 'mj-4', name: '6 meses', requirementLabel: '6 meses', threshold: 6, color: '#e879f9' },
      { id: 'mj-5', name: '9 meses', requirementLabel: '9 meses', threshold: 9, color: '#d946ef' },
      { id: 'mj-6', name: '12 meses', requirementLabel: '12 meses', threshold: 12, color: '#f472b6', accent: '#fde047' },
      { id: 'mj-7', name: '15 meses', requirementLabel: '15 meses', threshold: 15, color: '#e879f9', accent: '#fde047' },
      { id: 'mj-8', name: '18 meses', requirementLabel: '18 meses', threshold: 18, color: '#d946ef', accent: '#fde047' },
      { id: 'mj-9', name: 'Más de 24 meses', requirementLabel: 'Más de 24 meses', threshold: 24, color: '#f43f5e', accent: '#facc15' },
    ],
  },
  {
    id: 'antiguedad',
    title: 'ANTIGÜEDAD DE LA CUENTA',
    shortTitle: 'Antigüedad',
    description: 'Ten una cuenta de Primordial activa durante 1 año para desbloquear esta insignia.',
    tiers: [
      { id: 'ag-1', name: 'Semilla', requirementLabel: '1 año', threshold: 1, color: '#94a3b8' },
      { id: 'ag-2', name: 'Brote', requirementLabel: '2 años', threshold: 2, color: '#84cc16' },
      { id: 'ag-3', name: 'Retoño', requirementLabel: '3 años', threshold: 3, color: '#22c55e' },
      { id: 'ag-4', name: 'Cogollo', requirementLabel: '4 años', threshold: 4, color: '#14b8a6' },
      { id: 'ag-5', name: 'Flor', requirementLabel: '5 años', threshold: 5, color: '#0ea5e9' },
      { id: 'ag-6', name: 'Roble', requirementLabel: '6 años', threshold: 6, color: '#2563eb' },
      { id: 'ag-7', name: 'Secuoya', requirementLabel: '7 años', threshold: 7, color: '#7c3aed' },
      { id: 'ag-8', name: 'Pino', requirementLabel: '8 años', threshold: 8, color: '#c026d3' },
      { id: 'ag-9', name: 'Estromatolito', requirementLabel: '9 años', threshold: 9, color: '#e11d48' },
      { id: 'ag-10', name: 'Primordial', requirementLabel: 'Más de 10 años', threshold: 10, color: '#f59e0b' },
    ],
  },
  {
    id: 'orbs',
    title: 'APRENDIZ DE ORBS',
    shortTitle: 'Aprendiz de Orbs',
    description: 'Completa misiones o acumula Orbs en Primordial para desbloquear esta insignia prismática.',
    ctaLabel: 'Ir a Misiones',
    tiers: [
      { id: 'orb-1', name: 'Aprendiz de Orbs', requirementLabel: 'Reclama una misión', threshold: 1, color: '#38bdf8' },
    ],
  },
  {
    id: 'regalos',
    title: 'HACER REGALOS',
    shortTitle: 'Hacer regalos',
    description: 'Envía 1 regalo para desbloquear esta insignia.',
    ctaLabel: 'Enviar regalo',
    tiers: [
      { id: 'rg-1', name: 'Mecenas', requirementLabel: '1 regalo', threshold: 1, color: '#2563eb' },
      { id: 'rg-2', name: 'Campeón', requirementLabel: '2 regalos', threshold: 2, color: '#10b981' },
      { id: 'rg-3', name: 'Portento', requirementLabel: '3 regalos', threshold: 3, color: '#ec4899' },
      { id: 'rg-4', name: 'Icono', requirementLabel: '6 regalos', threshold: 6, color: '#a855f7' },
      { id: 'rg-5', name: 'Adalid', requirementLabel: '10 regalos', threshold: 10, color: '#6366f1', accent: '#84cc16' },
      { id: 'rg-6', name: 'Leyenda', requirementLabel: 'Más de 20 regalos', threshold: 20, color: '#4f46e5', accent: '#f59e0b' },
    ],
  },
  {
    id: 'transmision',
    title: 'TRANSMISIÓN',
    shortTitle: 'Transmisión',
    description: 'Transmite a otros usuarios durante 1 hora para desbloquear esta insignia.',
    hasNotificationDot: true,
    ctaLabel: 'Transmitir (+1 hora)',
    tiers: [
      { id: 'tr-1', name: 'Recién llegado', requirementLabel: '1 hora', threshold: 1, color: '#94a3b8' },
      { id: 'tr-2', name: 'Aprendiz', requirementLabel: '5 horas', threshold: 5, color: '#84cc16' },
      { id: 'tr-3', name: 'Rompedor', requirementLabel: '20 horas', threshold: 20, color: '#22c55e' },
      { id: 'tr-4', name: 'Destacado', requirementLabel: '75 horas', threshold: 75, color: '#14b8a6' },
      { id: 'tr-5', name: 'Marcado de tendencias', requirementLabel: '150 horas', threshold: 150, color: '#0ea5e9' },
      { id: 'tr-6', name: 'Titular', requirementLabel: '300 horas', threshold: 300, color: '#2563eb' },
      { id: 'tr-7', name: 'Estrella', requirementLabel: '500 horas', threshold: 500, color: '#7c3aed' },
      { id: 'tr-8', name: 'Sensación', requirementLabel: '1.000 horas', threshold: 1000, color: '#d946ef' },
      { id: 'tr-9', name: 'Visionario', requirementLabel: '2.000 horas', threshold: 2000, color: '#ef4444' },
      { id: 'tr-10', name: 'Fenómeno', requirementLabel: 'Más de 5.000 horas', threshold: 5000, color: '#f59e0b' },
    ],
  },
  {
    id: 'juegos',
    title: 'VARIEDAD DE JUEGO',
    shortTitle: 'Variedad de juego',
    description: 'Juega a 2 juegos de PC detectables con Primordial abierto para desbloquear esta insignia.',
    ctaLabel: 'Detectar juego (+1 juego)',
    tiers: [
      { id: 'jg-1', name: 'Probador', requirementLabel: '2 juegos', threshold: 2, color: '#94a3b8' },
      { id: 'jg-2', name: 'Aficionado', requirementLabel: '5 juegos', threshold: 5, color: '#84cc16' },
      { id: 'jg-3', name: 'Entusiasta', requirementLabel: '10 juegos', threshold: 10, color: '#22c55e' },
      { id: 'jg-4', name: 'Explorador', requirementLabel: '15 juegos', threshold: 15, color: '#14b8a6' },
      { id: 'jg-5', name: 'Aventurero', requirementLabel: '20 juegos', threshold: 20, color: '#0ea5e9' },
      { id: 'jg-6', name: 'Viajante', requirementLabel: '30 juegos', threshold: 30, color: '#2563eb' },
      { id: 'jg-7', name: 'Trotamundos', requirementLabel: '40 juegos', threshold: 40, color: '#7c3aed' },
      { id: 'jg-8', name: 'Rebelde', requirementLabel: '60 juegos', threshold: 60, color: '#d946ef' },
      { id: 'jg-9', name: 'Erudito', requirementLabel: '80 juegos', threshold: 80, color: '#ef4444' },
      { id: 'jg-10', name: 'Universalista', requirementLabel: 'Más de 100 juegos', threshold: 100, color: '#f59e0b' },
    ],
  },
  {
    id: 'pionero',
    title: 'PIONERO PRIMORDIAL',
    shortTitle: 'Pionero',
    description: 'Insignia exclusiva obtenible en la Tienda usando Orbs ganados por actividad o apoyo.',
    ctaLabel: 'Ir a Tienda',
    tiers: [
      { id: 'pio-1', name: 'Pionero', requirementLabel: 'Adquirida en Tienda', threshold: 1, color: '#a855f7', accent: '#e9d5ff' },
    ],
  },
  {
    id: 'beta',
    title: 'PROBADOR BETA',
    shortTitle: 'Probador Beta',
    description: 'Acceso anticipado a funciones experimentales y nuevas versiones de Primordial.',
    tiers: [
      { id: 'beta-1', name: 'Probador Beta', requirementLabel: 'Acceso Beta activo', threshold: 1, color: '#8b5cf6', accent: '#38bdf8' },
    ],
  },
  {
    id: 'cazabugs',
    title: 'CAZADOR DE BUGS BETA',
    shortTitle: 'Cazador de Bugs',
    description: 'Prueba funciones Beta y reporta hallazgos para hacer evolucionar tu emblema QA.',
    ctaLabel: 'Registrar prueba Beta (+1)',
    tiers: [
      { id: 'bug-1', name: 'Explorador Beta', requirementLabel: '1 prueba Beta', threshold: 1, color: '#22c55e' },
      { id: 'bug-2', name: 'Cazador de Bugs', requirementLabel: '3 pruebas Beta', threshold: 3, color: '#06b6d4', accent: '#67e8f9' },
      { id: 'bug-3', name: 'Guardián QA Dorado', requirementLabel: '6 pruebas Beta', threshold: 6, color: '#f59e0b', accent: '#fde68a' },
    ],
  },
];

export const USER_PROFILES_DIRECTORY: Record<string, PublicUserProfile> = {};

export function resolvePublicUserProfile(
  idOrKey: string,
  fallback?: Partial<PublicUserProfile>
): PublicUserProfile {
  const cleanKey = idOrKey.replace(/^dm-/, '');
  const found = USER_PROFILES_DIRECTORY[idOrKey] || USER_PROFILES_DIRECTORY[cleanKey];
  if (found) {
    return {
      ...found,
      ...fallback,
      displayName: fallback?.displayName || found.displayName,
      avatar: fallback?.avatar || found.avatar,
      status: fallback?.status || found.status,
    };
  }
  return {
    id: cleanKey,
    displayName: fallback?.displayName || cleanKey,
    username: fallback?.username || cleanKey.toLowerCase().replace(/[^a-z0-9._-]/g, ''),
    displayNameStyle: fallback?.displayNameStyle,
    displayNameColorPreset: fallback?.displayNameColorPreset,
    displayNameCustomColors: fallback?.displayNameCustomColors,
    displayNameGlow: fallback?.displayNameGlow,
    avatar: fallback?.avatar || 'madara',
    customAvatarUrl: fallback?.customAvatarUrl,
    status: fallback?.status || 'online',
    bio: fallback?.bio || 'Miembro real de Primordial.',
    bannerColor: fallback?.bannerColor || '#5865F2',
    bannerImage: fallback?.bannerImage,
    decoration: fallback?.decoration || 'none',
    profileEffect: fallback?.profileEffect || 'none',
    profileFrame: fallback?.profileFrame || 'none',
    nameplate: fallback?.nameplate || 'none',
    serverTag: fallback?.serverTag,
    nitroTier: fallback?.nitroTier || 'none',
    badgeIds: fallback?.badgeIds || ['hypesquad'],
    ownerBadgeBg: fallback?.ownerBadgeBg,
    memberSince: fallback?.memberSince || 'Noviembre 2026',
    isBot: false,
    mutualServers: fallback?.mutualServers || [],
    customStatus: fallback?.customStatus,
  };
}


