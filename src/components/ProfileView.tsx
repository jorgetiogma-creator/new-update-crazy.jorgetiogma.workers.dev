import React, { useEffect, useRef, useState } from 'react';
import {
  Ban,
  CalendarDays,
  Camera,
  Check,
  ChevronDown,
  ChevronRight,
  ChevronUp,
  Compass,
  Crown,
  Heart,
  Image as ImageIcon,
  Lock,
  Pencil,
  Plus,
  Search,
  Settings,
  ShoppingBag,
  Smile,
  Sparkles,
  Store,
  Upload,
  User,
  X,
} from 'lucide-react';
import {
  AvatarKey,
  BadgeId,
  DecorationId,
  DisplayNameColorPreset,
  DisplayNameStyle,
  MainScreen,
  NameplateId,
  PresenceStatus,
  ProfileEffectId,
  Server,
  ShopBundle,
  UserProfile,
} from '../types/discord';
import { BADGE_DEFINITIONS, SHOP_ACCESSORY_CATALOG } from '../data/discordData';
import { BadgeArtwork, isBadgeUnlocked } from './BadgesView';
import {
  AvatarDecorationRing,
  FilledStoreIcon,
  getNameplateArtworkUrl,
  NameplateRowDecor,
  NameplateStripBackground,
  NitroWheelIcon,
  OrbsCrystalIcon,
  OwnerStaffInsignia,
  PrimordialAppIcon,
  PROFILE_EFFECT_META,
  ProfileEffectAnimationOverlay,
  ServerIconArt,
  StatusIndicator,
  UserAvatar,
  VerifiedBadge,
} from './DiscordArt';
import { isOwnerUsername, isVerifiedAccount } from '../utils/ownerAccess';
import {
  findBundleForCosmetic,
  getOwnedCosmetics,
  NITRO_EXCLUSIVE_DECORATIONS,
  NITRO_EXCLUSIVE_EFFECTS,
} from '../utils/shopOwnership';
import {
  DISPLAY_NAME_COLOR_OPTIONS,
  DISPLAY_NAME_FONT_OPTIONS,
  getDisplayNameStyleClass,
  getDisplayNameTextPresentation,
} from '../utils/displayNameStyle';
import { useTranslation } from '../utils/i18n';

interface ProfileViewProps {
  user: UserProfile;
  servers: Server[];
  friendsPreview?: { id: string; name: string; avatar: AvatarKey; customAvatarUrl?: string }[];
  unreadTotal: number;
  wishlistIds: string[];
  ownedBundleIds: string[];
  shopBundles: ShopBundle[];
  hasUnclaimedQuests: boolean;
  isOwner?: boolean;
  onOpenOwnerPanel?: () => void;
  profileViewTrigger?: number;
  initialEditorRequest?: { tab: 'principal' | 'servidor'; serverId?: string } | null;
  onConsumeEditorRequest?: () => void;
  onClose: () => void;
  onNavigate: (screen: MainScreen) => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onOpenBundle: (bundle: ShopBundle) => void;
  onQueueNitroNameStyle?: (patch: Partial<UserProfile>) => void;
  onShowToast?: (msg: string) => void;
}

const BANNER_PRESETS = ['#282a32', '#3f4350', '#525866', '#5865F2', '#f59e0b', '#C41212', '#18181b'];

const DECORATION_OPTIONS: { id: DecorationId; label: string }[] = [
  { id: 'none', label: 'Ninguno' },
  { id: 'tenazas-ente', label: 'Tenazas del Ente' },
  ...SHOP_ACCESSORY_CATALOG.map((f) => ({ id: f.frameId as DecorationId, label: f.shortTitle })),
  { id: 'tentempie', label: 'Tentempié de medianoche' },
  { id: 'espectro', label: 'Espectro' },
  { id: 'almas', label: 'Almas atrapadas' },
  { id: 'observador', label: 'Observador' },
  { id: 'polilla', label: 'Polilla fantasma' },
  { id: 'flores-luna', label: 'Flores de luna' },
  { id: 'cuernos', label: 'Cuernos de demonio' },
  { id: 'fuegos-fatuos', label: 'Fuegos fatuos' },
  { id: 'el-ente', label: 'El Ente' },
  { id: 'luna-oscura', label: 'Luna oscura' },
  { id: 'red-sangre', label: 'Red de Sangre' },
  { id: 'calabazas', label: 'Calabazas inquietantes' },
  { id: 'luces-camara', label: '¡Luces, cámara!' },
  { id: 'onda-cosmica', label: '¡Onda cósmica!' },
  { id: 'boveda', label: 'La bóveda' },
  { id: 'claptrap', label: '¡Estoy bailando!' },
  { id: 'saqueo', label: '¡Saqueo!' },
  { id: 'luna-mistica', label: 'Luna mística' },
  { id: 'estrella-nocturna', label: 'Estrella nocturna' },
  { id: 'flores-lunares', label: 'Flores lunares' },
  { id: 'trebol', label: 'Trébol de cuatro hojas' },
  { id: 'jardin-secreto', label: 'Jardín secreto' },
  { id: 'lirio', label: 'Estanque de nenúfares' },
  { id: 'adorable', label: '¡Adorable!' },
  { id: 'random-xd', label: '¡So random!' },
  { id: 'scene-xd', label: 'Estética scene' },
  { id: 'gojo', label: 'Satoru Gojo' },
  { id: 'sukuna', label: 'Ryomen Sukuna' },
  { id: 'yuji', label: 'Yuji Itadori' },
  { id: 'orejas', label: 'Orejas de gato' },
  { id: 'llama', label: 'Llama infernal' },
  { id: 'cerbero', label: 'Cerbero' },
  { id: 'pesadilla', label: 'Hora de pesadilla' },
  { id: 'pato', label: 'el mismo pato' },
  { id: 'grabado', label: 'Grabado japonés' },
  { id: 'lobo', label: 'Lobo y Luna' },
  { id: 'miyabi', label: 'Hoshimi Miyabi' },
  { id: 'ellen', label: 'Ellen Joe' },
  { id: 'burnice', label: 'Burnice' },
  { id: 'deadpool', label: 'Deadpool' },
  { id: 'wolverine', label: 'Wolverine' },
  { id: 'dbd', label: 'Dead by Daylight' },
  { id: 'plantas', label: 'Vibras lofi' },
  { id: 'croma', label: 'Onda cromática' },
  { id: 'gato', label: 'Gato cómodo' },
  { id: 'zorro-aurora-noir', label: 'Zorro de la aurora (noir)' },
  { id: 'no-te-quito-ojo', label: 'No te quito ojo' },
  { id: 'rabia-bunny', label: 'Rabia Dark Mode' },
  { id: 'garras-abisales', label: 'Garras abisales' },
  { id: 'angel-caido', label: 'Ángel caído (sombranoche)' },
  { id: 'nitro-disco', label: 'Fragmento Tóxico' },
  { id: 'nitro-auris', label: 'Auriculares Neón' },
  { id: 'nitro-chip', label: 'Placa Cyber' },
];

const PROFILE_EFFECT_OPTIONS: { id: ProfileEffectId; label: string; desc: string }[] = [
  { id: 'none', label: 'Ninguno', desc: 'Sin efecto animado' },
  { id: 'observador', label: 'Observador', desc: 'Ojos que emergen desde la oscuridad' },
  { id: 'almas', label: 'Almas atrapadas', desc: 'Manos espectrales sobre el perfil' },
  { id: 'hombre-polilla', label: 'Hombre Polilla', desc: 'Alas sombrías y ojos luminosos' },
  { id: 'flores-luna', label: 'Flores de luna', desc: 'Resplandor floral nocturno' },
  { id: 'diablo-jersey', label: 'Diablo de Jersey', desc: 'Bruma oscura y silueta alada' },
  { id: 'llorona', label: 'La Llorona', desc: 'Aparición espectral entre niebla' },
  { id: 'jackalope', label: 'Jackalope', desc: 'Chispas místicas del bosque' },
  { id: 'gancho', label: 'En el gancho', desc: 'Niebla y destellos de gancho DBD' },
  { id: 'cuervos-luna', label: 'Cuervos bajo la luna', desc: 'Bandada bajo luna llena' },
  { id: 'red-sangre', label: 'Red de Sangre', desc: 'Cristales y energía carmesí' },
  { id: 'el-ente', label: 'El Ente · DBD', desc: 'Garras ígneas del Ente' },
  { id: 'boveda', label: 'Más allá de la bóveda', desc: 'Portal eridio de Borderlands 4' },
  { id: 'saqueo', label: 'Saqueo legendario', desc: 'Haces de botín dorado y violeta' },
  { id: 'trebol', label: 'Lluvia de tréboles', desc: 'Brisa esmeralda de buena suerte' },
  { id: 'jardin-secreto', label: 'Jardín secreto', desc: 'Luciérnagas y pétalos dorados' },
  { id: 'luna-mistica', label: 'Eclipse místico', desc: 'Polvo estelar violeta celestial' },
  { id: 'adorable', label: 'Explosión kawaii', desc: 'Corazones, estrellas y brillo neón' },
  { id: 'scene-xd', label: 'Caos Rawr xD', desc: 'Destellos scene Y2K eléctricos' },
  { id: 'gojo', label: 'Satoru Gojo · Vacío Púrpura', desc: 'Energía infinita azul y púrpura' },
  { id: 'sukuna', label: 'Ryomen Sukuna · Santuario', desc: 'Cortes y llamas carmesí' },
  { id: 'yuji', label: 'Yuji Itadori · Destello Negro', desc: 'Relámpagos de energía maldita' },
  { id: 'cerbero', label: 'Cerbero · Inframundo', desc: 'Fuego espectral y neblina magenta' },
  { id: 'pesadilla', label: 'Hora de pesadilla', desc: 'Destello monocromático abisal' },
  { id: 'jugar', label: 'Vamos a jugar', desc: 'Aparición de manga de terror' },
  { id: 'grabado', label: 'Grabado japonés', desc: 'Tinta sumi-e y pétalos sakura' },
  { id: 'lobo', label: 'Lobo y Luna', desc: 'Luz lunar violeta y destellos' },
  { id: 'miyabi', label: 'Corte de Escarcha · Miyabi', desc: 'Tajo azul glacial animado' },
  { id: 'ellen', label: 'Mordida Glacial · Ellen', desc: 'Destello glacial tiburón' },
  { id: 'burnice', label: 'Chispas de Fuego · Burnice', desc: 'Explosión Nitro Fuel' },
  { id: 'deadpool', label: 'Deadpool & Wolverine', desc: 'Cortes de garras y katanas' },
  { id: 'dbd', label: 'La Entidad · DBD', desc: 'Niebla carmesí del Ente' },
  { id: 'sparks', label: 'Chispas Neón', desc: 'Destellos eléctricos flotantes' },
  { id: 'cyber', label: 'Lluvia Cibernética', desc: 'Holograma táctico oscuro' },
  { id: 'crimson', label: 'Aura Carmesí', desc: 'Resplandor rojo chakra intenso' },
  { id: 'rabia-bunny', label: 'Dark Mode Friday', desc: 'Conejo gótico monocromático y bruma oscura' },
  { id: 'garras-abisales', label: 'No me sueltes', desc: 'Garras monocromáticas emergiendo de la sombra' },
  { id: 'nunca-mas', label: 'Nunca más', desc: 'Bandada de cuervos y plumas nocturnas' },
  { id: 'vortice-sombra', label: 'Vórtice de Sombra', desc: 'Remolino de sombras violeta abisal' },
];

const NAMEPLATE_OPTIONS: { id: NameplateId; label: string; gradient?: string }[] = [
  { id: 'none', label: 'Ninguno' },
  { id: 'observador', label: 'Observador', gradient: 'from-zinc-400/25 to-black/70' },
  { id: 'acechador', label: 'Acechador acuático', gradient: 'from-zinc-500/30 to-slate-950/85' },
  { id: 'almas', label: 'Almas atrapadas', gradient: 'from-zinc-400/25 to-black/85' },
  { id: 'polilla', label: 'Polilla fantasma', gradient: 'from-slate-500/35 to-zinc-950/85' },
  { id: 'flores-luna', label: 'Flores de luna', gradient: 'from-emerald-500/30 to-lime-950/80' },
  { id: 'diablo-jersey', label: 'Diablo de Jersey', gradient: 'from-slate-600/35 to-zinc-950/85' },
  { id: 'fuegos-fatuos', label: 'Fuegos fatuos', gradient: 'from-teal-500/30 to-emerald-950/85' },
  { id: 'jackalope', label: 'Jackalope', gradient: 'from-amber-500/30 to-stone-950/80' },
  { id: 'marcas-aranazos', label: 'Marcas de arañazos', gradient: 'from-red-600/35 to-black/85' },
  { id: 'luna-oscura', label: 'Luna oscura', gradient: 'from-slate-400/25 to-slate-950/90' },
  { id: 'red-sangre', label: 'Red de Sangre', gradient: 'from-rose-700/40 to-black/85' },
  { id: 'conejito-fresero', label: 'Conejito fresero', gradient: 'from-pink-500/35 to-rose-950/75' },
  { id: 'el-mismo-pato', label: 'El mismo pato', gradient: 'from-cyan-500/35 to-sky-950/80' },
  { id: 'marea-lluvia', label: 'Marea de lluvia', gradient: 'from-indigo-500/35 to-slate-950/80' },
  { id: 'jardin-secreto', label: 'Jardín secreto', gradient: 'from-emerald-600/35 to-teal-950/80' },
  { id: 'rama', label: 'Rama en flor', gradient: 'from-rose-500/35 to-red-950/60' },
  { id: 'vader', label: 'Darth Vader', gradient: 'from-red-700/40 to-black/80' },
  { id: 'condenacion', label: 'Condenación eterna', gradient: 'from-cyan-500/35 to-slate-950/80' },
  { id: 'cerbero', label: 'Cerbero', gradient: 'from-fuchsia-600/35 to-amber-900/50' },
  { id: 'gojo', label: 'Satoru Gojo', gradient: 'from-sky-500/35 to-indigo-950/70' },
  { id: 'sukuna', label: 'Ryomen Sukuna', gradient: 'from-orange-600/35 to-red-950/75' },
  { id: 'yuji', label: 'Yuji Itadori', gradient: 'from-pink-500/35 to-rose-950/70' },
  { id: 'lobo', label: 'Lobo y Luna', gradient: 'from-violet-600/35 to-indigo-950/75' },
  { id: 'sakura', label: 'Sakura', gradient: 'from-pink-500/30 to-rose-900/40' },
  { id: 'miyabi', label: 'Miyabi', gradient: 'from-sky-500/30 to-slate-900/50' },
  { id: 'deadpool', label: 'Deadpool', gradient: 'from-red-600/35 to-zinc-900/60' },
  { id: 'wolverine', label: 'Wolverine', gradient: 'from-yellow-500/30 to-zinc-900/60' },
  { id: 'dbd', label: 'Dead by Daylight', gradient: 'from-orange-700/35 to-black/70' },
  { id: 'no-te-quito-ojo', label: 'No te quito ojo', gradient: 'from-zinc-500/35 to-black/90' },
  { id: 'rabia-bunny', label: 'Corazón Dark Mode', gradient: 'from-zinc-400/30 to-zinc-950/90' },
  { id: 'garras-abisales', label: 'Abrazo sombrío', gradient: 'from-zinc-500/30 to-black/90' },
  { id: 'angel-caido', label: 'Alas sombranoche', gradient: 'from-violet-600/35 to-zinc-950/90' },
];

const AVATAR_PRESETS: { id: AvatarKey; label: string }[] = [
  { id: 'discord-blurple', label: 'Azul Primordial' },
  { id: 'discord-green', label: 'Verde Esmeralda' },
  { id: 'discord-yellow', label: 'Amarillo' },
  { id: 'discord-red', label: 'Rojo Carmesí' },
  { id: 'discord-pink', label: 'Rosa Nitro' },
  { id: 'discord-cyan', label: 'Celeste' },
];

const ProfileInventoryCard: React.FC<{
  user: UserProfile;
  ownedBundles: ShopBundle[];
  ownedBanners: { id: string; name: string; bannerUrl: string }[];
  onNavigate: (screen: MainScreen) => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
}> = ({ user, ownedBundles, ownedBanners, onNavigate, onUpdateUser }) => {
  const [expanded, setExpanded] = useState(false);

  const equippedCount = ownedBundles.filter((bundle) => {
    const deco = bundle.items.find((i) => i.decorationId)?.decorationId;
    const plate = bundle.items.find((i) => i.nameplateId)?.nameplateId;
    const effect = bundle.items.find((i) => i.profileEffectId)?.profileEffectId;
    const banner = bundle.items.find((i) => i.bannerUrl)?.bannerUrl;
    return Boolean(
      (deco && user.decoration === deco) ||
        (plate && user.nameplate === plate) ||
        (effect && user.profileEffect === effect) ||
        (banner && user.bannerImage === banner)
    );
  }).length;

  return (
    <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-4 space-y-3">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="flex items-center gap-2.5 min-w-0 flex-1 text-left cursor-pointer group"
        >
          <div className="w-9 h-9 rounded-xl bg-[var(--dc-blurple)]/15 text-[var(--dc-accent-mint)] flex items-center justify-center shrink-0">
            <ShoppingBag className="w-4.5 h-4.5" />
          </div>
          <div className="min-w-0">
            <p className="text-[14px] font-semibold text-[var(--dc-text-primary)] truncate">
              Objetos de Tienda ({ownedBundles.length})
            </p>
            <p className="text-xs text-[var(--dc-text-muted)] truncate">
              {ownedBundles.length === 0
                ? 'Aún no tienes artículos comprados'
                : expanded
                ? `${equippedCount} equipado(s) · Toca para ocultar`
                : `${equippedCount} equipado(s) · Oculto · Toca para mostrar`}
            </p>
          </div>
        </button>

        <div className="flex items-center gap-1.5 shrink-0">
          {ownedBundles.length > 0 && (
            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full dc-btn-secondary text-xs font-semibold cursor-pointer"
            >
              <span>{expanded ? 'Ocultar' : 'Mostrar'}</span>
              {expanded ? <ChevronUp className="w-3.5 h-3.5" /> : <ChevronDown className="w-3.5 h-3.5" />}
            </button>
          )}
          <button
            type="button"
            onClick={() => onNavigate('tienda')}
            className="px-3 py-1.5 rounded-full dc-btn-primary text-xs font-bold whitespace-nowrap cursor-pointer"
          >
            Tienda
          </button>
        </div>
      </div>

      {ownedBundles.length === 0 ? (
        <div className="rounded-xl bg-[var(--dc-bg-input)] border border-[var(--dc-border)] px-3.5 py-3 text-xs text-[var(--dc-text-muted)]">
          Aún no has comprado lotes en la Tienda. Visita la Tienda para adquirir decoraciones, placas, efectos y banners y dejarlos en tu perfil.
        </div>
      ) : (
        expanded && (
          <div className="space-y-2.5 pt-1 border-t border-[var(--dc-border)]">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-80 overflow-y-auto pr-0.5">
              {ownedBundles.map((bundle) => {
                const deco = bundle.items.find((i) => i.decorationId)?.decorationId;
                const plate = bundle.items.find((i) => i.nameplateId)?.nameplateId;
                const effect = bundle.items.find((i) => i.profileEffectId)?.profileEffectId;
                const banner = bundle.items.find((i) => i.bannerUrl)?.bannerUrl;
                const isEquipped =
                  (deco && user.decoration === deco) ||
                  (plate && user.nameplate === plate) ||
                  (effect && user.profileEffect === effect) ||
                  (banner && user.bannerImage === banner);

                return (
                  <div
                    key={bundle.id}
                    className={`rounded-xl p-2.5 border flex items-center justify-between gap-2.5 ${
                      isEquipped
                        ? 'bg-[var(--dc-blurple)]/15 border-[var(--dc-accent-mint)]/55'
                        : 'bg-[var(--dc-bg-input)] border-[var(--dc-border)]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <UserAvatar
                        avatar={user.avatar}
                        customAvatarUrl={user.customAvatarUrl}
                        decoration={deco || 'none'}
                        size="sm"
                        showStatus={false}
                      />
                      <div className="min-w-0">
                        <p className="text-xs font-bold text-[var(--dc-text-primary)] truncate">
                          {bundle.title}
                        </p>
                        <p className="text-[11px] text-[var(--dc-text-muted)] truncate">
                          {bundle.items.map((i) => i.kind.split(' ')[0]).join(' · ')}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        if (isEquipped) {
                          onUpdateUser({
                            ...(deco && user.decoration === deco ? { decoration: 'none' } : {}),
                            ...(plate && user.nameplate === plate ? { nameplate: 'none' } : {}),
                            ...(effect && user.profileEffect === effect ? { profileEffect: 'none' } : {}),
                            ...(banner && user.bannerImage === banner ? { bannerImage: undefined } : {}),
                          });
                        } else {
                          onUpdateUser({
                            ...(deco ? { decoration: deco } : {}),
                            ...(plate ? { nameplate: plate } : {}),
                            ...(effect ? { profileEffect: effect } : {}),
                            ...(banner ? { bannerImage: banner } : {}),
                          });
                        }
                      }}
                      className={`px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 cursor-pointer ${
                        isEquipped ? 'dc-btn-secondary' : 'dc-btn-success'
                      }`}
                    >
                      {isEquipped ? 'Quitar' : 'Equipar'}
                    </button>
                  </div>
                );
              })}
            </div>

            {ownedBanners.length > 0 && (
              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-1">
                <button
                  type="button"
                  onClick={() => onUpdateUser({ bannerImage: undefined })}
                  className={`h-11 px-3 rounded-xl border text-xs font-semibold shrink-0 cursor-pointer transition-all ${
                    !user.bannerImage
                      ? 'ring-2 ring-[var(--dc-accent-bright)] border-transparent bg-[var(--dc-bg-elevated)] text-[var(--dc-text-primary)]'
                      : 'border-[var(--dc-border)] bg-[var(--dc-bg-input)] text-[var(--dc-text-secondary)]'
                  }`}
                >
                  Color sólido
                </button>
                {ownedBanners.map((b) => {
                  const equipped = user.bannerImage === b.bannerUrl;
                  return (
                    <button
                      key={b.id}
                      type="button"
                      onClick={() => onUpdateUser({ bannerImage: b.bannerUrl })}
                      className={`relative w-24 h-11 rounded-xl overflow-hidden shrink-0 border cursor-pointer transition-all ${
                        equipped
                          ? 'ring-2 ring-[#23a55a] border-transparent shadow-md'
                          : 'border-[var(--dc-border)] opacity-80 hover:opacity-100'
                      }`}
                      title={b.name}
                    >
                      <img
                        src={b.bannerUrl}
                        alt={b.name}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                      <span className="absolute bottom-1 left-1.5 right-1.5 text-[10px] font-bold text-white truncate text-left">
                        {b.name}
                      </span>
                      {equipped && (
                        <span className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[#23a55a] text-white flex items-center justify-center">
                          <Check className="w-2.5 h-2.5" />
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        )
      )}
    </div>
  );
};

const ProfileEffectOverlay: React.FC<{ effect?: ProfileEffectId }> = ({ effect }) => {
  if (!effect || effect === 'none') return null;
  if (effect === 'miyabi') {
    return (
      <svg
        viewBox="0 0 360 120"
        className="absolute right-0 bottom-0 h-full w-48 pointer-events-none opacity-70 anim-slash"
      >
        <path d="M40 105 Q150 55 340 20 Q230 95 95 110 Z" fill="#38bdf8" />
      </svg>
    );
  }
  if (effect === 'crimson') {
    return (
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_80%_20%,rgba(239,68,68,0.38),transparent_60%)]" />
    );
  }
  if (effect === 'cyber') {
    return (
      <div className="absolute inset-0 pointer-events-none bg-[linear-gradient(135deg,rgba(56,189,248,0.18)_0%,transparent_50%,rgba(88,101,242,0.22)_100%)]" />
    );
  }
  if (effect === 'sparks') {
    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="absolute top-4 right-12 w-1.5 h-1.5 rounded-full bg-amber-300 animate-ping" />
        <span className="absolute bottom-6 left-16 w-1.5 h-1.5 rounded-full bg-sky-300 animate-pulse" />
        <span className="absolute top-10 left-1/2 w-1 h-1 rounded-full bg-white animate-ping" />
      </div>
    );
  }
  return null;
};

export const ProfileView: React.FC<ProfileViewProps> = ({
  user,
  servers,
  wishlistIds,
  ownedBundleIds,
  shopBundles,
  hasUnclaimedQuests,
  isOwner = false,
  onOpenOwnerPanel,
  profileViewTrigger = 0,
  initialEditorRequest,
  onConsumeEditorRequest,
  onNavigate,
  onUpdateUser,
  onOpenBundle,
  onQueueNitroNameStyle,
  onShowToast,
}) => {
  const { t } = useTranslation();
  const [showActivityDetails, setShowActivityDetails] = useState(false);
  const [showEditProfile, setShowEditProfile] = useState(false);
  const [editorTab, setEditorTab] = useState<'principal' | 'servidor'>('principal');
  const [selectedEditorServerId, setSelectedEditorServerId] = useState<string>(
    servers[0]?.id || ''
  );
  const [effectPlayKey, setEffectPlayKey] = useState(1);
  const [editorEffectPlayKey, setEditorEffectPlayKey] = useState(1);

  const [showStatusSheet, setShowStatusSheet] = useState(false);
  const [showCustomStatusModal, setShowCustomStatusModal] = useState(false);

  // Picker sheets inside full-screen Perfil editor
  const [activePickerSheet, setActivePickerSheet] = useState<
    | null
    | 'banner'
    | 'avatar'
    | 'name-style-info'
    | 'decoration'
    | 'effect'
    | 'nameplate'
    | 'server-tag'
  >(null);
  const [serverTagSearch, setServerTagSearch] = useState('');
  const [nitroPreviewActive, setNitroPreviewActive] = useState(false);

  // Draft state for editor
  const [draftName, setDraftName] = useState(user.displayName);
  const [draftNameStyle, setDraftNameStyle] = useState<DisplayNameStyle>(
    user.displayNameStyle || 'default'
  );
  const [draftNameColorPreset, setDraftNameColorPreset] = useState<DisplayNameColorPreset>(
    user.displayNameColorPreset || 'none'
  );
  const [draftNameCustomColors, setDraftNameCustomColors] = useState<[string, string]>(
    user.displayNameCustomColors || ['#ef233c', '#06b6d4']
  );
  const [draftNameGlow, setDraftNameGlow] = useState<boolean>(
    user.displayNameColorPreset && user.displayNameColorPreset !== 'none'
      ? Boolean(user.displayNameGlow)
      : true
  );
  const [draftPronouns, setDraftPronouns] = useState(user.pronouns || '');
  const [draftBio, setDraftBio] = useState(user.bio);
  const [draftBanner, setDraftBanner] = useState(user.bannerColor);
  const [draftBannerImage, setDraftBannerImage] = useState<string | undefined>(user.bannerImage);
  const [draftAvatar, setDraftAvatar] = useState<AvatarKey>(user.avatar);
  const [draftCustomAvatarUrl, setDraftCustomAvatarUrl] = useState<string | undefined>(
    user.customAvatarUrl
  );
  const [draftDeco, setDraftDeco] = useState<DecorationId>(user.decoration);
  const [draftEffect, setDraftEffect] = useState<ProfileEffectId>(user.profileEffect || 'none');
  const [draftNameplate, setDraftNameplate] = useState<NameplateId>(user.nameplate);
  const [draftServerTag, setDraftServerTag] = useState<string>(user.serverTag || '');
  const [draftPerServer, setDraftPerServer] = useState(user.perServerProfiles || {});
  const [draftCustomStatus, setDraftCustomStatus] = useState(user.customStatus);

  const bannerFileRef = useRef<HTMLInputElement>(null);
  const avatarFileRef = useRef<HTMLInputElement>(null);
  const serverBannerFileRef = useRef<HTMLInputElement>(null);

  const wishlistedBundles = shopBundles.filter((b) => wishlistIds.includes(b.id));
  const ownedCosmetics = getOwnedCosmetics(ownedBundleIds, shopBundles);
  const nitroEffectsUnlocked = isOwner || user.nitroTier === 'nitro' || user.nitroTier === 'basic';
  const ownedBundles = shopBundles.filter((b) => ownedBundleIds.includes(b.id));

  const isDecoOwned = (id: DecorationId) =>
    ownedCosmetics.decorations.has(id) ||
    (nitroEffectsUnlocked && NITRO_EXCLUSIVE_DECORATIONS.includes(id));
  const isEffectOwned = (id: ProfileEffectId) =>
    ownedCosmetics.effects.has(id) ||
    (nitroEffectsUnlocked && NITRO_EXCLUSIVE_EFFECTS.includes(id));
  const isNameplateOwned = (id: NameplateId) => ownedCosmetics.nameplates.has(id);

  const ownedBanners = shopBundles.flatMap((bundle) => {
    if (!ownedBundleIds.includes(bundle.id)) return [];
    const bannerItem = bundle.items.find((item) => item.bannerUrl);
    if (!bannerItem?.bannerUrl) return [];
    return [
      {
        id: bannerItem.id,
        name: bannerItem.name,
        bundleTitle: bundle.title,
        bannerUrl: bannerItem.bannerUrl,
      },
    ];
  });

  const syncDraftFromUser = () => {
    setDraftName(user.displayName);
    setDraftNameStyle(user.displayNameStyle || 'default');
    setDraftNameColorPreset(user.displayNameColorPreset || 'none');
    setDraftNameCustomColors(user.displayNameCustomColors || ['#ef233c', '#06b6d4']);
    setDraftNameGlow(
      user.displayNameColorPreset && user.displayNameColorPreset !== 'none'
        ? Boolean(user.displayNameGlow)
        : true
    );
    setDraftPronouns(user.pronouns || '');
    setDraftBio(user.bio);
    setDraftBanner(user.bannerColor);
    setDraftBannerImage(user.bannerImage);
    setDraftAvatar(user.avatar);
    setDraftCustomAvatarUrl(user.customAvatarUrl);
    setDraftDeco(user.decoration);
    setDraftEffect(user.profileEffect || 'none');
    setDraftNameplate(user.nameplate);
    setDraftServerTag(user.serverTag || '');
    setDraftPerServer(user.perServerProfiles || {});
    setNitroPreviewActive(false);
  };

  const openEditor = (tab: 'principal' | 'servidor' = 'principal', srvId?: string) => {
    syncDraftFromUser();
    setEditorTab(tab);
    setSelectedEditorServerId(srvId || servers[0]?.id || '');
    setShowEditProfile(true);
  };

  useEffect(() => {
    if (initialEditorRequest) {
      openEditor(initialEditorRequest.tab, initialEditorRequest.serverId);
      onConsumeEditorRequest?.();
    }
  }, [initialEditorRequest]);

  useEffect(() => {
    setEffectPlayKey((k) => k + 1);
  }, [profileViewTrigger, user.profileEffect]);

  const activeProfileEffect: ProfileEffectId =
    user.profileEffect && user.profileEffect !== 'none' ? user.profileEffect : 'none';

  const saveProfile = () => {
    if (!nitroEffectsUnlocked && draftNameColorPreset !== 'none') {
      onQueueNitroNameStyle?.({
        displayNameStyle: draftNameStyle,
        displayNameColorPreset: draftNameColorPreset,
        displayNameCustomColors: draftNameCustomColors,
        displayNameGlow: draftNameGlow,
      });
      onShowToast?.('Activa Nitro para guardar el color con brillo en tu nombre.');
    }
    onUpdateUser({
      displayName: draftName.trim() || user.displayName,
      displayNameStyle: draftNameStyle,
      displayNameColorPreset: nitroEffectsUnlocked ? draftNameColorPreset : 'none',
      displayNameCustomColors: draftNameCustomColors,
      displayNameGlow: nitroEffectsUnlocked ? draftNameGlow : false,
      pronouns: draftPronouns.trim(),
      bio: draftBio.slice(0, 300),
      bannerColor: draftBanner,
      bannerImage: draftBannerImage,
      avatar: draftAvatar,
      customAvatarUrl: draftCustomAvatarUrl,
      decoration: draftDeco,
      profileEffect: draftEffect,
      profileFrame: 'none',
      nameplate: draftNameplate,
      serverTag: draftServerTag,
      perServerProfiles: draftPerServer,
    });
    setShowEditProfile(false);
    setActivePickerSheet(null);
    setEffectPlayKey((k) => k + 1);
  };

  const saveCustomStatus = () => {
    onUpdateUser({ customStatus: draftCustomStatus.trim() });
    setShowCustomStatusModal(false);
  };

  const readFileAsDataUrl = (file: File, onLoad: (url: string) => void) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') onLoad(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const getServerTagLabel = (srv: Server) => {
    const raw = (srv.activeServerTag || srv.shortCode || 'ZN').trim();
    return raw.includes('⚡') || raw.includes('⚔') ? raw : `⚡ ${raw}`;
  };

  const filteredServersForTag = servers.filter((srv) => {
    const q = serverTagSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      srv.name.toLowerCase().includes(q) ||
      srv.shortCode.toLowerCase().includes(q) ||
      (srv.activeServerTag || '').toLowerCase().includes(q)
    );
  });

  const currentServerProfileTarget =
    servers.find((s) => s.id === selectedEditorServerId) || servers[0];
  const currentServerDraft = currentServerProfileTarget
    ? draftPerServer[currentServerProfileTarget.id] || {}
    : {};

  const updateCurrentServerDraft = (patch: Partial<(typeof draftPerServer)[string]>) => {
    if (!currentServerProfileTarget) return;
    setDraftPerServer((prev) => ({
      ...prev,
      [currentServerProfileTarget.id]: {
        ...(prev[currentServerProfileTarget.id] || {}),
        ...patch,
      },
    }));
  };

  const unlockedBadgesCount = BADGE_DEFINITIONS.filter((b) => isBadgeUnlocked(b.id, user)).length;
  const activityFilledRatio = Math.min(
    1,
    Math.max(0.28, (servers.length + ownedBundles.length + unlockedBadgesCount) / 14)
  );
  const wishlistDisplayBundles =
    wishlistedBundles.length > 0
      ? wishlistedBundles.slice(0, 3)
      : shopBundles.slice(0, 3);

  return (
    <div className="flex-1 flex flex-col h-full bg-[#0e0f14] text-white relative overflow-hidden">
      <div className="flex-1 overflow-y-auto pb-8">
        <div className="relative max-w-2xl mx-auto">
          {/* Full-Screen Entrance Profile Effect */}
          <ProfileEffectAnimationOverlay
            effect={activeProfileEffect}
            playKey={effectPlayKey}
            fullscreen
          />

          {/* Top Bar: "Tú" + Settings Gear */}
          <div className="px-4 pt-3 pb-2.5 flex items-center justify-between gap-2 relative z-20">
            <h1 className="font-display font-extrabold text-[23px] tracking-tight text-white">
              Tú
            </h1>

            <div className="flex items-center gap-2">
              {isOwner && onOpenOwnerPanel && (
                <button
                  type="button"
                  onClick={onOpenOwnerPanel}
                  title="Abrir Panel de Owner"
                  className="h-8 inline-flex items-center gap-1 px-2.5 rounded-full bg-gradient-to-r from-pink-500 to-rose-500 hover:brightness-110 text-white text-[11px] font-black transition-all cursor-pointer shadow-md active:scale-95"
                >
                  <Crown className="w-3 h-3 stroke-[2.5]" />
                  <span>Owner</span>
                </button>
              )}
              {activeProfileEffect !== 'none' && (
                <button
                  type="button"
                  onClick={() => setEffectPlayKey((k) => k + 1)}
                  title="Volver a reproducir efecto de perfil"
                  className="h-8 inline-flex items-center gap-1 px-2.5 rounded-full bg-white/[0.07] hover:bg-white/[0.12] border border-white/10 text-purple-300 text-[11px] font-semibold transition-all cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Efecto</span>
                </button>
              )}
              <button
                type="button"
                onClick={() => onNavigate('ajustes')}
                aria-label="Ajustes"
                title="Ajustes"
                className="w-9 h-9 rounded-full hover:bg-white/[0.08] text-zinc-400 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Rounded Simple Dark-Purple Banner with Centered Avatar */}
          <div className="px-4">
            <div
              className="relative h-[132px] sm:h-[144px] w-full rounded-[20px] overflow-hidden border border-white/[0.08] flex items-center justify-center"
              style={{
                backgroundColor: user.bannerImage ? '#141020' : user.bannerColor || '#1e1633',
                backgroundImage: user.bannerImage
                  ? undefined
                  : 'linear-gradient(180deg, #271b40 0%, #161420 100%)',
              }}
            >
              {user.bannerImage && (
                <img
                  src={user.bannerImage}
                  alt="Banner de perfil"
                  referrerPolicy="no-referrer"
                  className="absolute inset-0 w-full h-full object-cover object-center opacity-85"
                />
              )}
              <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-black/35 pointer-events-none" />
              <ProfileEffectOverlay effect={activeProfileEffect} />

              <button
                type="button"
                onClick={() => setShowStatusSheet(true)}
                title="Cambiar estado en línea"
                className="relative z-10 rounded-full p-1 bg-[#141020]/70 ring-2 ring-purple-500/45 hover:scale-[1.03] active:scale-95 transition-transform cursor-pointer"
              >
                <UserAvatar
                  avatar={user.avatar}
                  customAvatarUrl={user.customAvatarUrl}
                  status={user.status}
                  decoration={user.decoration}
                  size="xl"
                  borderColor="#141020"
                />
              </button>
            </div>
          </div>

          {/* Centered Display Name + Verified/Owner Insignia + Badges Pill */}
          <div className="px-4 pt-3 flex flex-col items-center text-center">
            {(() => {
              const namePres = getDisplayNameTextPresentation({
                style: user.displayNameStyle,
                colorPreset: user.displayNameColorPreset,
                customColors: user.displayNameCustomColors,
                glow: user.displayNameGlow,
                nitroUnlocked: nitroEffectsUnlocked,
              });
              return (
                <button
                  type="button"
                  onClick={() => setShowStatusSheet(true)}
                  className="inline-flex items-center justify-center gap-2 text-[22px] font-bold text-white tracking-tight hover:opacity-90 cursor-pointer"
                >
                  <span className={namePres.className} style={namePres.style}>
                    {user.displayName}
                  </span>
                  {isVerifiedAccount(user.username) && <VerifiedBadge size="md" />}
                  {(isOwner || isOwnerUsername(user.username)) && (
                    <OwnerStaffInsignia size="md" />
                  )}
                </button>
              );
            })()}

            {user.customStatus && (
              <button
                type="button"
                onClick={() => {
                  setDraftCustomStatus(user.customStatus);
                  setShowCustomStatusModal(true);
                }}
                className="mt-1 text-xs text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer truncate max-w-[280px]"
              >
                {user.customStatus}
              </button>
            )}

            <button
              type="button"
              onClick={() => onNavigate('insignias')}
              className="mt-2 px-3.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10px] font-bold uppercase tracking-wider text-zinc-400 hover:text-zinc-200 transition-colors cursor-pointer"
            >
              INSIGNIAS DEL PERFIL
            </button>

            <button
              type="button"
              onClick={() => onNavigate('insignias')}
              title="Ver y personalizar insignias"
              className="mt-2.5 flex items-center justify-center gap-2.5 flex-wrap cursor-pointer hover:opacity-90 transition-opacity"
            >
              {(isOwner || isOwnerUsername(user.username)) && (
                <OwnerStaffInsignia size="lg" />
              )}
              {(user.equippedBadgeIds || ['hypesquad', 'misiones'])
                .filter((id) => isBadgeUnlocked(id as BadgeId, user))
                .map((badgeId) => (
                  <span key={badgeId} className="inline-flex items-center justify-center">
                    <BadgeArtwork
                      badgeId={badgeId as BadgeId}
                      unlocked
                      user={user}
                      size="profile"
                      customBg={user.ownerBadgeBg}
                    />
                  </span>
                ))}
            </button>

            {/* Full-Width Dark Pill "Editar perfil" Button */}
            <button
              type="button"
              onClick={() => openEditor('principal')}
              className="mt-4 w-full h-[42px] rounded-full bg-[#242530] hover:bg-[#2d2e3b] border border-white/[0.08] text-zinc-100 font-semibold text-[14px] flex items-center justify-center gap-2 transition-colors active:scale-[0.985] cursor-pointer"
            >
              <Pencil className="w-3.5 h-3.5 text-purple-400" />
              <span>{t('profile.editFull')}</span>
            </button>
          </div>

          {/* 2-Column Simple Purple Cards: Primordial Core & Tienda */}
          <div className="px-4 mt-3.5 grid grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => onNavigate('nitro')}
              className="rounded-2xl bg-[#161720] hover:bg-[#1c1d28] border border-purple-500/35 hover:border-purple-400/60 px-3 py-2.5 flex items-center gap-2.5 text-left transition-colors active:scale-[0.98] cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#221d33] border border-purple-400/20 flex items-center justify-center shrink-0">
                <PrimordialAppIcon className="w-6 h-6 rounded-full" />
              </div>
              <span className="text-[13.5px] font-semibold leading-tight text-white">
                Primordial Core
              </span>
            </button>

            <button
              type="button"
              onClick={() => onNavigate('tienda')}
              className="rounded-2xl bg-[#161720] hover:bg-[#1c1d28] border border-purple-500/35 hover:border-purple-400/60 px-3 py-2.5 flex items-center gap-2.5 text-left transition-colors active:scale-[0.98] cursor-pointer"
            >
              <div className="w-9 h-9 rounded-full bg-[#221d33] border border-purple-400/20 flex items-center justify-center shrink-0">
                <FilledStoreIcon className="w-5 h-5 text-purple-400" />
              </div>
              <span className="text-[13.5px] font-semibold text-white">{t('nav.shop')}</span>
            </button>
          </div>

          {/* Balance & Member Since Card */}
          <div className="px-4 mt-3">
            <button
              type="button"
              onClick={() => onNavigate('misiones')}
              className="w-full rounded-2xl bg-[#161720] hover:bg-[#1c1d28] border border-white/[0.08] px-3.5 py-3 flex items-center gap-3.5 text-left transition-colors cursor-pointer"
            >
              <div className="relative w-14 h-14 rounded-full bg-[#111218] border border-purple-400/20 flex items-center justify-center shrink-0">
                <OrbsCrystalIcon className="w-9 h-9" />
                {hasUnclaimedQuests && (
                  <span
                    aria-label="Misiones disponibles"
                    className="absolute top-0.5 right-0.5 w-3 h-3 rounded-full bg-amber-400 border-2 border-[#161720]"
                  />
                )}
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[15.5px] font-bold text-white tabular-nums truncate">
                  Saldo de Cristales: {user.orbs}
                </p>
                <p className="text-[12px] text-zinc-400 mt-0.5">{t('profile.memberSince')}</p>
                <div className="flex items-center gap-1.5 text-[12.5px] font-medium text-zinc-200 mt-0.5 tabular-nums">
                  <CalendarDays className="w-3.5 h-3.5 text-zinc-400 shrink-0" />
                  <span>{user.memberSince}</span>
                </div>
              </div>
            </button>
          </div>

          {/* Inline Actividad Section with Milestone Track */}
          <div className="px-4 mt-5">
            <button
              type="button"
              onClick={() => setShowActivityDetails((v) => !v)}
              className="w-full text-left group cursor-pointer"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display font-bold text-[17px] text-white">Actividad</h2>
                <span className="text-[11px] font-semibold text-zinc-400 group-hover:text-purple-300 transition-colors">
                  {showActivityDetails ? 'Ocultar' : `${servers.length} comunidades`}
                </span>
              </div>

              <div className="mt-2.5 flex items-center gap-2">
                {/* Left Node */}
                <div className="w-7 h-7 rounded-lg bg-[#1d1c29] border border-purple-500/35 flex items-center justify-center shrink-0">
                  <PrimordialAppIcon className="w-4 h-4 rounded-full" />
                </div>

                {/* Progress Track */}
                <div className="relative flex-1 h-6 flex items-center">
                  <div className="w-full h-1.5 rounded-full bg-[#242632] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-purple-500 transition-all duration-300"
                      style={{ width: `${Math.round(activityFilledRatio * 100)}%` }}
                    />
                  </div>
                  <span className="absolute left-[14%] w-2 h-2 rounded-full bg-purple-400" />
                  <span className="absolute left-[31%] w-2 h-2 rounded-full bg-purple-300" />
                  <div className="absolute left-1/2 -translate-x-1/2 w-7 h-7 rounded-lg bg-[#1e1b2d] border border-purple-500/50 flex items-center justify-center">
                    <Sparkles className="w-3.5 h-3.5 text-purple-300" />
                  </div>
                  <span className="absolute left-[68%] w-1.5 h-1.5 rounded-full bg-zinc-600" />
                  <span className="absolute left-[84%] w-1.5 h-1.5 rounded-full bg-zinc-600" />
                </div>

                {/* Right Node */}
                <div className="w-7 h-7 rounded-lg bg-[#181922] border border-white/15 flex items-center justify-center shrink-0">
                  <Crown className="w-3.5 h-3.5 text-zinc-400" />
                </div>
              </div>
            </button>

            {showActivityDetails && (
              <div className="mt-3 rounded-2xl bg-[#161720] border border-white/[0.08] p-3.5 space-y-3">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-zinc-400">
                      Estado actual
                    </p>
                    <p className="text-xs font-semibold text-white truncate mt-0.5">
                      {user.customStatus || 'Sin estado personalizado activo'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setDraftCustomStatus(user.customStatus);
                      setShowCustomStatusModal(true);
                    }}
                    className="px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/15 text-xs font-semibold text-white cursor-pointer shrink-0"
                  >
                    Editar estado
                  </button>
                </div>

                {servers.length === 0 ? (
                  <div className="py-2 text-center space-y-1.5">
                    <Compass className="w-6 h-6 text-zinc-500 mx-auto" />
                    <p className="text-xs text-zinc-400">
                      Aún no te has unido a ningún servidor.
                    </p>
                  </div>
                ) : (
                  <div className="divide-y divide-white/[0.06] border-t border-white/[0.06] pt-2">
                    {servers.slice(0, 5).map((srv) => (
                      <div
                        key={srv.id}
                        className="py-2 first:pt-0 last:pb-0 flex items-center justify-between gap-2.5"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <div className="w-8 h-8 rounded-lg overflow-hidden border border-white/10 shrink-0">
                            <ServerIconArt server={srv} />
                          </div>
                          <div className="min-w-0">
                            <p className="text-xs font-semibold text-white truncate">{srv.name}</p>
                            <p className="text-[11px] text-zinc-400 tabular-nums">
                              {srv.memberCount.toLocaleString('es-ES')} miembros
                            </p>
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => openEditor('servidor', srv.id)}
                          className="px-2.5 py-1 rounded-full bg-white/[0.08] hover:bg-white/[0.14] text-[11px] font-semibold text-zinc-200 cursor-pointer shrink-0"
                        >
                          Personalizar
                        </button>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Inline Lista de deseos Section with 3 Hexagonal Simple Purple Cards */}
          <div className="px-4 mt-5">
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-display font-bold text-[17px] text-white">Lista de deseos</h2>
              <button
                type="button"
                onClick={() => onNavigate('tienda')}
                className="text-xs font-semibold text-purple-400 hover:text-purple-300 transition-colors cursor-pointer"
              >
                Ver tienda
              </button>
            </div>

            <div className="grid grid-cols-3 gap-3">
              {wishlistDisplayBundles.map((bundle) => {
                const isWishlisted = wishlistIds.includes(bundle.id);
                const plateId = bundle.items.find((i) => i.nameplateId)?.nameplateId;
                const bannerArt =
                  bundle.items.find((i) => i.bannerUrl)?.bannerUrl ||
                  (plateId ? getNameplateArtworkUrl(plateId) : undefined);
                const decoId = bundle.items.find((i) => i.decorationId)?.decorationId;
                const hexClip = 'polygon(50% 2%, 96% 24%, 96% 78%, 50% 98%, 4% 78%, 4% 24%)';

                return (
                  <button
                    key={bundle.id}
                    type="button"
                    title={bundle.title}
                    onClick={() => onOpenBundle(bundle)}
                    className="group relative aspect-square flex items-center justify-center cursor-pointer transition-transform hover:scale-[1.03] active:scale-95"
                  >
                    <div
                      className="w-full h-full p-[1.5px] bg-purple-500/55"
                      style={{ clipPath: hexClip }}
                    >
                      <div
                        className="w-full h-full bg-[#13141c] relative overflow-hidden flex items-center justify-center"
                        style={{ clipPath: hexClip }}
                      >
                        {bannerArt ? (
                          <img
                            src={bannerArt}
                            alt={bundle.title}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                        ) : decoId ? (
                          <div className="scale-90">
                            <UserAvatar
                              avatar={user.avatar}
                              customAvatarUrl={user.customAvatarUrl}
                              decoration={decoId}
                              size="md"
                              showStatus={false}
                            />
                          </div>
                        ) : (
                          <Store className="w-7 h-7 text-purple-400" />
                        )}
                        <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-black/85 via-black/40 to-transparent flex items-end justify-center pb-1.5 px-2">
                          <span className="text-[9.5px] font-bold text-white truncate max-w-full">
                            {bundle.title}
                          </span>
                        </div>
                      </div>
                    </div>

                    {isWishlisted && (
                      <span className="absolute top-1.5 right-1.5 z-10 w-5 h-5 rounded-full bg-[#14151c] border border-purple-400/50 flex items-center justify-center shadow">
                        <Heart className="w-2.5 h-2.5 text-rose-400 fill-rose-400" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Collapsible Owned Shop Cosmetics Inventory */}
          {ownedBundles.length > 0 && (
            <div className="px-4 mt-5">
              <ProfileInventoryCard
                user={user}
                ownedBundles={ownedBundles}
                ownedBanners={ownedBanners}
                onNavigate={onNavigate}
                onUpdateUser={onUpdateUser}
              />
            </div>
          )}
        </div>
      </div>

      {/* =================================================================== */}
      {/* FULL-SCREEN DISCORD PERFIL EDITOR (Screenshots 140532/140541/140544) */}
      {/* =================================================================== */}
      {showEditProfile && (
        <div className="fixed inset-0 z-50 bg-[var(--dc-bg-chat)] text-[var(--dc-text-primary)] flex flex-col">
          {/* Hidden file inputs */}
          <input
            ref={bannerFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                if (!nitroEffectsUnlocked) {
                  onShowToast?.(
                    'Necesitas Nitro para subir un banner de tu galería. Sin Nitro solo puedes usar colores.'
                  );
                } else {
                  readFileAsDataUrl(f, (url) => setDraftBannerImage(url));
                }
              }
              e.target.value = '';
            }}
          />
          <input
            ref={avatarFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) readFileAsDataUrl(f, (url) => setDraftCustomAvatarUrl(url));
              e.target.value = '';
            }}
          />
          <input
            ref={serverBannerFileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) {
                if (!nitroEffectsUnlocked) {
                  onShowToast?.(
                    'Necesitas Nitro para subir un banner de galería por servidor. Puedes elegir colores gratis.'
                  );
                } else {
                  readFileAsDataUrl(f, (url) => updateCurrentServerDraft({ bannerImage: url }));
                }
              }
              e.target.value = '';
            }}
          />

          {/* Simple Top Bar: X | Editar Perfil | Guardar */}
          <header className="h-14 px-4 bg-[#0e0f14] flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={() => {
                  setShowEditProfile(false);
                  setActivePickerSheet(null);
                }}
                aria-label="Cerrar editor de perfil"
                className="w-9 h-9 rounded-full hover:bg-white/[0.08] flex items-center justify-center text-zinc-300 hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
              <h2 className="font-display font-bold text-[18px] text-white">Editar Perfil</h2>
            </div>

            <button
              type="button"
              onClick={saveProfile}
              className="px-4 h-8 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Guardar
            </button>
          </header>

          {/* Segmented Pill Tabs: Perfil Global | Por Espacio */}
          <div className="px-4 pb-3 bg-[#0e0f14] shrink-0">
            <div className="max-w-xl mx-auto rounded-full bg-[#171821] border border-white/[0.08] p-1 grid grid-cols-2">
              <button
                type="button"
                onClick={() => setEditorTab('principal')}
                className={`py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                  editorTab === 'principal'
                    ? 'bg-[#21222e] border border-white/60 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Perfil Global
              </button>
              <button
                type="button"
                onClick={() => setEditorTab('servidor')}
                className={`py-1.5 rounded-full text-[13px] font-semibold transition-all cursor-pointer ${
                  editorTab === 'servidor'
                    ? 'bg-[#21222e] border border-white/60 text-white'
                    : 'text-zinc-400 hover:text-zinc-200'
                }`}
              >
                Por Espacio
              </button>
            </div>
          </div>

          {/* Editor Scroll Content */}
          <div className="flex-1 overflow-y-auto bg-[#0e0f14] px-4 pb-8">
            {editorTab === 'principal' ? (
              <div className="max-w-xl mx-auto space-y-3">
                {/* Preview Card with Centered Avatar + Name + Badges + Estado personalizado */}
                <div className="relative rounded-2xl bg-[#161720] border border-white/[0.08] overflow-hidden">
                  <ProfileEffectAnimationOverlay
                    effect={nitroPreviewActive ? 'sparks' : draftEffect}
                    playKey={editorEffectPlayKey}
                    className="z-30"
                  />

                  {/* Subtle Purple Banner Backdrop */}
                  <div
                    className="relative pt-6 pb-5 px-4 flex flex-col items-center text-center"
                    style={{
                      backgroundColor: draftBannerImage ? '#161422' : draftBanner || '#1e1633',
                      backgroundImage: draftBannerImage
                        ? undefined
                        : 'linear-gradient(180deg, rgba(124,58,237,0.28) 0%, rgba(22,23,32,0.96) 100%)',
                    }}
                  >
                    {draftBannerImage && (
                      <img
                        src={draftBannerImage}
                        alt="Banner"
                        referrerPolicy="no-referrer"
                        className="absolute inset-0 w-full h-full object-cover opacity-55"
                      />
                    )}
                    <ProfileEffectOverlay
                      effect={nitroPreviewActive ? 'sparks' : draftEffect}
                    />

                    {/* Subtle Banner Edit Button */}
                    <button
                      type="button"
                      onClick={() => setActivePickerSheet('banner')}
                      aria-label="Editar banner"
                      title="Cambiar banner"
                      className="absolute top-3 right-3 z-20 w-8 h-8 rounded-full bg-black/45 hover:bg-black/65 border border-white/15 flex items-center justify-center text-zinc-200 cursor-pointer"
                    >
                      <ImageIcon className="w-4 h-4" />
                    </button>

                    {/* Centered Avatar with Purple Ring & Camera Edit Button */}
                    <button
                      type="button"
                      onClick={() => setActivePickerSheet('avatar')}
                      className="relative z-10 rounded-full p-1 bg-[#14131c] ring-2 ring-purple-500/65 cursor-pointer group"
                    >
                      <UserAvatar
                        avatar={draftAvatar}
                        customAvatarUrl={draftCustomAvatarUrl}
                        status={user.status}
                        decoration={draftDeco}
                        size="xl"
                        borderColor="#14131c"
                        showStatus={false}
                      />
                      <span className="absolute bottom-0 right-0 w-7 h-7 rounded-full bg-[#7c3aed] border-2 border-[#14131c] flex items-center justify-center text-white group-hover:bg-[#6d28d9] transition-colors">
                        <Camera className="w-3.5 h-3.5" />
                      </span>
                    </button>

                    {/* Centered Display Name + Badges */}
                    <div className="relative z-10 mt-3 flex items-center justify-center gap-1.5 flex-wrap">
                      {(() => {
                        const effectivePreset: DisplayNameColorPreset =
                          nitroPreviewActive && draftNameColorPreset === 'none'
                            ? 'crimson-cyan'
                            : draftNameColorPreset;
                        const draftPres = getDisplayNameTextPresentation({
                          style: draftNameStyle,
                          colorPreset: effectivePreset,
                          customColors: draftNameCustomColors,
                          glow: draftNameGlow,
                          nitroUnlocked: nitroEffectsUnlocked || nitroPreviewActive,
                        });
                        return (
                          <h3
                            className={`text-[21px] font-bold leading-tight ${
                              effectivePreset === 'none' || !(nitroEffectsUnlocked || nitroPreviewActive)
                                ? 'text-white'
                                : ''
                            } ${draftPres.className}`}
                            style={draftPres.style}
                          >
                            {draftName || user.displayName}
                          </h3>
                        );
                      })()}
                      {(isOwner || isOwnerUsername(user.username)) && (
                        <OwnerStaffInsignia size="sm" />
                      )}
                      {(user.equippedBadgeIds || ['hypesquad', 'misiones'])
                        .filter((id) => isBadgeUnlocked(id as BadgeId, user))
                        .slice(0, 2)
                        .map((badgeId) => (
                          <BadgeArtwork
                            key={badgeId}
                            badgeId={badgeId as BadgeId}
                            unlocked
                            user={user}
                            size="sm"
                            customBg={user.ownerBadgeBg}
                          />
                        ))}
                    </div>

                    <p className="relative z-10 mt-1 text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                      INSIGNIAS DEL PERFIL
                    </p>

                    <button
                      type="button"
                      onClick={() => {
                        setDraftCustomStatus(user.customStatus);
                        setShowCustomStatusModal(true);
                      }}
                      className="relative z-10 mt-2.5 px-4 py-1.5 rounded-full bg-[#222330] hover:bg-[#2a2b3a] border border-purple-500/35 text-xs font-semibold text-purple-300 flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span className="truncate max-w-[200px]">
                        {user.customStatus || 'Estado personalizado'}
                      </span>
                    </button>
                  </div>
                </div>

                {/* Card 1: Nombre visible */}
                <div className="rounded-2xl bg-[#161720] border border-white/[0.08] p-3.5 space-y-2">
                  <label className="text-[13px] font-semibold text-white block">
                    Nombre visible
                  </label>
                  <div className="flex items-center gap-2.5 bg-[#111219] border border-white/[0.06] rounded-xl px-3 h-11">
                    <span className="w-7 h-7 rounded-full bg-purple-500/20 text-purple-400 flex items-center justify-center shrink-0">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={draftName}
                      onChange={(e) => setDraftName(e.target.value)}
                      placeholder={user.username}
                      className="flex-1 bg-transparent text-[14.5px] text-white placeholder:text-zinc-500 focus:outline-none min-w-0"
                    />
                    {draftName && (
                      <button
                        type="button"
                        onClick={() => setDraftName('')}
                        aria-label="Borrar nombre"
                        className="text-purple-400 hover:text-purple-300 cursor-pointer shrink-0"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </div>

                {/* Card 2: Estilo de nombre */}
                <div className="rounded-2xl bg-[#161720] border border-white/[0.08] p-3.5 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13px] font-semibold text-white">
                      Estilo de nombre
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-[10.5px] font-semibold text-zinc-300">
                      {nitroEffectsUnlocked ? 'Brillo Core activo' : 'Exclusivo Core'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <div className="flex-1 min-w-0 rounded-xl bg-[#111219] border border-white/[0.08] px-3.5 h-10 flex items-center">
                      {(() => {
                        const previewPreset: DisplayNameColorPreset =
                          nitroPreviewActive && draftNameColorPreset === 'none'
                            ? 'crimson-cyan'
                            : draftNameColorPreset;
                        const pres = getDisplayNameTextPresentation({
                          style: draftNameStyle,
                          colorPreset: previewPreset,
                          customColors: draftNameCustomColors,
                          glow: draftNameGlow,
                          nitroUnlocked: nitroEffectsUnlocked || nitroPreviewActive,
                        });
                        return (
                          <span
                            className={`text-[17px] font-bold leading-none truncate ${
                              previewPreset === 'none' || !(nitroEffectsUnlocked || nitroPreviewActive)
                                ? 'text-white'
                                : ''
                            } ${pres.className}`}
                            style={pres.style}
                          >
                            {draftName || user.displayName}
                          </span>
                        );
                      })()}
                    </div>

                    <button
                      type="button"
                      onClick={() => setActivePickerSheet('name-style-info')}
                      className="px-4 h-10 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
                    >
                      Personalizar
                    </button>
                  </div>
                </div>

                {/* Card 3: Potencia tu identidad con Primordial Core! */}
                <div className="rounded-2xl bg-[#24193a] border border-purple-500/35 px-4 py-3 flex items-center justify-between gap-3">
                  <p className="text-[13px] font-semibold text-white leading-snug">
                    Potencia tu identidad con
                    <br />
                    Primordial Core!
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (nitroEffectsUnlocked) {
                        setShowEditProfile(false);
                        onNavigate('nitro');
                      } else {
                        setNitroPreviewActive((p) => !p);
                      }
                    }}
                    className="px-4 h-8 rounded-full bg-[#7c3aed] hover:bg-[#6d28d9] text-white text-xs font-bold shrink-0 cursor-pointer transition-colors"
                  >
                    {nitroPreviewActive ? 'Activo' : 'Probar'}
                  </button>
                </div>

                {/* Clean Simple Additional Customization Section */}
                <div className="rounded-2xl bg-[#161720] border border-white/[0.08] p-3.5 space-y-3">
                  <p className="text-[12px] font-bold uppercase tracking-wider text-zinc-400">
                    Más personalización
                  </p>

                  {/* Pronombres */}
                  <input
                    type="text"
                    value={draftPronouns}
                    onChange={(e) => setDraftPronouns(e.target.value)}
                    placeholder="Pronombres (opcional)"
                    className="w-full h-10 rounded-xl bg-[#111219] border border-white/[0.06] px-3 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500"
                  />

                  {/* Biografía */}
                  <div className="relative">
                    <textarea
                      rows={3}
                      maxLength={300}
                      value={draftBio}
                      onChange={(e) => setDraftBio(e.target.value)}
                      placeholder="Biografía..."
                      className="w-full rounded-xl bg-[#111219] border border-white/[0.06] px-3 py-2.5 pb-6 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500 resize-none"
                    />
                    <span className="absolute bottom-2 right-3 text-[11px] text-zinc-500 tabular-nums">
                      {300 - draftBio.length}
                    </span>
                  </div>

                  {/* Compact Picker Rows */}
                  <div className="divide-y divide-white/[0.06] rounded-xl bg-[#111219] border border-white/[0.06] overflow-hidden">
                    <button
                      type="button"
                      onClick={() => setActivePickerSheet('decoration')}
                      className="w-full px-3 py-2.5 flex items-center justify-between text-xs hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="text-zinc-300 font-medium">Decoración de avatar</span>
                      <span className="flex items-center gap-1.5 text-purple-300 font-semibold truncate max-w-[55%]">
                        <span className="truncate">
                          {DECORATION_OPTIONS.find((d) => d.id === draftDeco)?.label || 'Ninguno'}
                        </span>
                        <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActivePickerSheet('effect')}
                      className="w-full px-3 py-2.5 flex items-center justify-between text-xs hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="text-zinc-300 font-medium">Efecto de perfil</span>
                      <span className="flex items-center gap-1.5 text-purple-300 font-semibold truncate max-w-[55%]">
                        <span className="truncate">
                          {PROFILE_EFFECT_OPTIONS.find((e) => e.id === draftEffect)?.label || 'Ninguno'}
                        </span>
                        <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActivePickerSheet('nameplate')}
                      className="w-full px-3 py-2.5 flex items-center justify-between text-xs hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="text-zinc-300 font-medium">Placa de identificación</span>
                      <span className="flex items-center gap-1.5 text-purple-300 font-semibold truncate max-w-[55%]">
                        <span className="truncate">
                          {NAMEPLATE_OPTIONS.find((n) => n.id === draftNameplate)?.label || 'Ninguno'}
                        </span>
                        <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setServerTagSearch('');
                        setActivePickerSheet('server-tag');
                      }}
                      className="w-full px-3 py-2.5 flex items-center justify-between text-xs hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="text-zinc-300 font-medium">Etiqueta del espacio</span>
                      <span className="flex items-center gap-1.5 text-purple-300 font-semibold truncate max-w-[55%]">
                        <span className="truncate">{draftServerTag || 'Ninguna'}</span>
                        <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        saveProfile();
                        onNavigate('insignias');
                      }}
                      className="w-full px-3 py-2.5 flex items-center justify-between text-xs hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span className="text-zinc-300 font-medium">Gestionar insignias</span>
                      <ChevronRight className="w-4 h-4 text-zinc-500 shrink-0" />
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              /* TAB 2: Por Espacio */
              <div className="max-w-xl mx-auto space-y-4">
                <div className="rounded-2xl bg-[#161720] border border-white/[0.08] p-4 space-y-3">
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Tus espacios ({servers.length})
                  </p>
                  <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
                    {servers.map((srv) => {
                      const active = srv.id === currentServerProfileTarget?.id;
                      return (
                        <button
                          key={srv.id}
                          type="button"
                          onClick={() => setSelectedEditorServerId(srv.id)}
                          className={`flex items-center gap-2 px-3 py-2 rounded-xl border shrink-0 cursor-pointer transition-colors ${
                            active
                              ? 'bg-purple-500/20 border-purple-500 text-white'
                              : 'bg-[#111219] border-white/10 text-zinc-400 hover:text-white'
                          }`}
                        >
                          <div className="w-6 h-6 rounded-lg overflow-hidden shrink-0">
                            <ServerIconArt server={srv} />
                          </div>
                          <span className="text-xs font-semibold">{srv.name}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {currentServerProfileTarget ? (
                  <div className="rounded-2xl bg-[#161720] border border-white/[0.08] overflow-hidden">
                    <div
                      className="h-24 w-full relative"
                      style={{
                        backgroundColor:
                          currentServerDraft.bannerColor ||
                          currentServerProfileTarget.bannerColor ||
                          '#1e1633',
                      }}
                    >
                      {currentServerDraft.bannerImage && (
                        <img
                          src={currentServerDraft.bannerImage}
                          alt="Banner de perfil de servidor"
                          className="w-full h-full object-cover"
                        />
                      )}
                      {nitroEffectsUnlocked ? (
                        <button
                          type="button"
                          onClick={() => serverBannerFileRef.current?.click()}
                          className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/65 border border-white/15 text-xs font-semibold text-white flex items-center gap-1 cursor-pointer"
                        >
                          <Upload className="w-3 h-3" />
                          <span>Subir banner</span>
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            setShowEditProfile(false);
                            onNavigate('nitro');
                            onShowToast?.(
                              'Los banners de galería requieren Nitro. Sin Nitro puedes usar colores sólidos.'
                            );
                          }}
                          className="absolute top-2.5 right-2.5 px-2.5 py-1 rounded-full bg-black/75 border border-purple-400/40 text-xs font-semibold text-purple-200 flex items-center gap-1 cursor-pointer"
                        >
                          <Lock className="w-3 h-3" />
                          <span>Galería · Core</span>
                        </button>
                      )}
                    </div>

                    <div className="p-4 space-y-4">
                      <div>
                        <p className="text-[12px] font-semibold text-zinc-400 mb-2">
                          Color de banner en {currentServerProfileTarget.name}
                        </p>
                        <div className="flex items-center gap-2 flex-wrap">
                          {BANNER_PRESETS.slice(0, 8).map((c) => (
                            <button
                              key={c}
                              type="button"
                              onClick={() =>
                                updateCurrentServerDraft({
                                  bannerColor: c,
                                  bannerImage: undefined,
                                })
                              }
                              style={{ backgroundColor: c }}
                              className={`w-7 h-7 rounded-full cursor-pointer transition-transform ${
                                !currentServerDraft.bannerImage &&
                                (currentServerDraft.bannerColor ||
                                  currentServerProfileTarget.bannerColor) === c
                                  ? 'ring-2 ring-white scale-110'
                                  : 'border border-white/20'
                              }`}
                            />
                          ))}
                        </div>
                      </div>
                      <div>
                        <label className="text-[13px] font-semibold text-zinc-300 block mb-1.5">
                          Apodo en {currentServerProfileTarget.name}
                        </label>
                        <input
                          type="text"
                          value={currentServerDraft.nickname || ''}
                          onChange={(e) =>
                            updateCurrentServerDraft({ nickname: e.target.value })
                          }
                          placeholder={draftName || user.displayName}
                          className="w-full h-11 rounded-xl bg-[#111219] border border-white/10 px-3.5 text-sm text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>

                      <div>
                        <label className="text-[13px] font-semibold text-zinc-300 block mb-1.5">
                          Pronombres del espacio
                        </label>
                        <input
                          type="text"
                          value={currentServerDraft.pronouns || ''}
                          onChange={(e) =>
                            updateCurrentServerDraft({ pronouns: e.target.value })
                          }
                          placeholder={draftPronouns || 'Pronombres personalizados'}
                          className="w-full h-11 rounded-xl bg-[#111219] border border-white/10 px-3.5 text-sm text-white focus:outline-none focus:border-purple-500"
                        />
                      </div>

                      <div>
                        <label className="text-[13px] font-semibold text-zinc-300 block mb-1.5">
                          Biografía en este espacio
                        </label>
                        <textarea
                          rows={3}
                          maxLength={300}
                          value={currentServerDraft.bio || ''}
                          onChange={(e) => updateCurrentServerDraft({ bio: e.target.value })}
                          placeholder={draftBio || 'Biografía para este espacio...'}
                          className="w-full rounded-xl bg-[#111219] border border-white/10 px-3.5 py-2.5 text-sm text-white focus:outline-none focus:border-purple-500 resize-none"
                        />
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="rounded-2xl bg-[#161720] border border-white/10 p-6 text-center text-sm text-zinc-400">
                    Únete o crea un espacio para configurar perfiles por espacio.
                  </div>
                )}
              </div>
            )}
          </div>

          {/* PICKER SHEETS INSIDE PERFIL EDITOR */}
          {activePickerSheet === 'server-tag' && (
            <div
              onClick={() => setActivePickerSheet(null)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-white/10 p-4 pb-6 space-y-3.5 max-h-[85vh] flex flex-col shadow-2xl"
              >
                <div className="w-10 h-1 bg-white/25 rounded-full mx-auto shrink-0" />
                <h3 className="font-display font-bold text-[19px] text-center text-white">
                  Cambiar etiqueta de servidor
                </h3>

                {/* Search tus servidores */}
                <div className="relative shrink-0">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    value={serverTagSearch}
                    onChange={(e) => setServerTagSearch(e.target.value)}
                    placeholder="Buscar tus servidores"
                    className="w-full h-11 rounded-xl bg-[var(--dc-bg-input)] border border-white/10 pl-10 pr-4 text-[14.5px] text-white placeholder:text-zinc-500 focus:outline-none focus:border-[var(--dc-blurple)]"
                  />
                </div>

                {/* Card List: Ninguno + ONLY added/joined servers */}
                <div className="flex-1 overflow-y-auto rounded-2xl bg-[var(--dc-bg-card)] border border-white/[0.08] divide-y divide-white/[0.06]">
                  {/* Ninguno option */}
                  <button
                    type="button"
                    onClick={() => {
                      setDraftServerTag('');
                      setActivePickerSheet(null);
                    }}
                    className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-white/[0.04] transition-colors cursor-pointer"
                  >
                    <span className="text-[15.5px] font-semibold text-white">Ninguno</span>
                    <span
                      className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                        !draftServerTag ? 'border-[var(--dc-blurple)] bg-[var(--dc-blurple)]' : 'border-zinc-500'
                      }`}
                    >
                      {!draftServerTag && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
                    </span>
                  </button>

                  {filteredServersForTag.map((srv) => {
                    const tagVal = getServerTagLabel(srv);
                    const selected = draftServerTag === tagVal;
                    return (
                      <button
                        key={srv.id}
                        type="button"
                        onClick={() => {
                          setDraftServerTag(tagVal);
                          setActivePickerSheet(null);
                        }}
                        className="w-full px-4 py-3 flex items-center justify-between gap-3 hover:bg-white/[0.04] transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="w-10 h-10 rounded-xl overflow-hidden border border-white/10 shrink-0">
                            <ServerIconArt server={srv} />
                          </div>
                          <span className="text-[15px] font-semibold text-white truncate text-left">
                            {srv.name}
                          </span>
                        </div>

                        <div className="flex items-center gap-3 shrink-0">
                          <span className="px-2 py-0.5 rounded-md bg-[var(--dc-bg-elevated)] border border-white/10 text-[12px] font-bold text-white">
                            {tagVal}
                          </span>
                          <span
                            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                              selected ? 'border-[var(--dc-blurple)] bg-[var(--dc-blurple)]' : 'border-zinc-500'
                            }`}
                          >
                            {selected && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activePickerSheet === 'banner' && (
            <div
              onClick={() => setActivePickerSheet(null)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-white/10 p-5 space-y-4 max-h-[85vh] overflow-y-auto"
              >
                <div className="w-10 h-1 bg-white/25 rounded-full mx-auto" />
                <h3 className="font-display font-bold text-lg text-white text-center">
                  Cambiar banner
                </h3>

                {nitroEffectsUnlocked ? (
                  <button
                    type="button"
                    onClick={() => bannerFileRef.current?.click()}
                    className="w-full h-11 rounded-full dc-btn-primary text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Upload className="w-4 h-4" />
                    <span>Subir imagen desde tu galería</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setActivePickerSheet(null);
                      setShowEditProfile(false);
                      onNavigate('nitro');
                      onShowToast?.(
                        'Sin Nitro solo puedes elegir colores sólidos. ¡Activa Nitro para subir imágenes de tu galería!'
                      );
                    }}
                    className="w-full py-2.5 px-4 rounded-2xl bg-[var(--dc-bg-elevated)] hover:bg-[var(--dc-bg-elevated)] border border-fuchsia-400/35 text-xs font-bold text-fuchsia-200 flex items-center justify-between gap-2 cursor-pointer transition-colors"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Lock className="w-4 h-4 text-fuchsia-300 shrink-0" />
                      <span>Subir imagen de tu galería (Solo con Nitro)</span>
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-fuchsia-500/20 text-[11px] font-extrabold text-white shrink-0">
                      Nitro
                    </span>
                  </button>
                )}

                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 mb-2">
                    Color sólido {nitroEffectsUnlocked ? '' : '· Disponible gratis'}
                  </p>
                  <div className="flex items-center gap-2.5 flex-wrap">
                    {BANNER_PRESETS.map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => {
                          setDraftBanner(c);
                          setDraftBannerImage(undefined);
                        }}
                        style={{ backgroundColor: c }}
                        className={`w-9 h-9 rounded-full cursor-pointer transition-transform ${
                          !draftBannerImage && draftBanner === c
                            ? 'ring-2 ring-white scale-110'
                            : 'border border-white/20'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                      Banners de Tienda ({ownedBanners.length})
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setActivePickerSheet(null);
                        setShowEditProfile(false);
                        onNavigate('tienda');
                      }}
                      className="text-xs font-semibold text-[var(--dc-accent-mint)] cursor-pointer"
                    >
                      Ir a la Tienda
                    </button>
                  </div>
                  {ownedBanners.length === 0 ? (
                    <p className="text-xs text-zinc-500">
                      Compra banners en la Tienda para equiparlos aquí también.
                    </p>
                  ) : (
                    <div className="grid grid-cols-2 gap-2">
                      {ownedBanners.map((b) => (
                        <button
                          key={b.id}
                          type="button"
                          onClick={() => {
                            setDraftBannerImage(b.bannerUrl);
                            setActivePickerSheet(null);
                          }}
                          className={`relative h-16 rounded-xl overflow-hidden border cursor-pointer ${
                            draftBannerImage === b.bannerUrl
                              ? 'ring-2 ring-[var(--dc-blurple)] border-transparent'
                              : 'border-white/10'
                          }`}
                        >
                          <img
                            src={b.bannerUrl}
                            alt={b.name}
                            className="w-full h-full object-cover"
                          />
                          <span className="absolute bottom-1 left-2 text-[11px] font-bold text-white drop-shadow">
                            {b.name}
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}

          {activePickerSheet === 'avatar' && (
            <div
              onClick={() => setActivePickerSheet(null)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-white/10 p-5 space-y-4"
              >
                <div className="w-10 h-1 bg-white/25 rounded-full mx-auto" />
                <h3 className="font-display font-bold text-lg text-white text-center">
                  Cambiar avatar
                </h3>

                <button
                  type="button"
                  onClick={() => avatarFileRef.current?.click()}
                  className="w-full h-11 rounded-full dc-btn-primary text-sm font-bold flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Upload className="w-4 h-4" />
                  <span>Subir foto desde tu galería</span>
                </button>

                <div className="grid grid-cols-3 gap-2">
                  {AVATAR_PRESETS.map((av) => {
                    const selected = !draftCustomAvatarUrl && draftAvatar === av.id;
                    return (
                      <button
                        key={av.id}
                        type="button"
                        onClick={() => {
                          setDraftAvatar(av.id);
                          setDraftCustomAvatarUrl(undefined);
                          setActivePickerSheet(null);
                        }}
                        className={`flex flex-col items-center gap-1 p-2 rounded-xl border cursor-pointer ${
                          selected
                            ? 'border-[var(--dc-blurple)] bg-[var(--dc-blurple)]/15'
                            : 'border-white/10 bg-[var(--dc-bg-card)]'
                        }`}
                      >
                        <UserAvatar avatar={av.id} size="md" showStatus={false} />
                        <span className="text-[11px] text-zinc-300">{av.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {activePickerSheet === 'name-style-info' && (
            <div
              onClick={() => setActivePickerSheet(null)}
              className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center"
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-md bg-[var(--dc-bg-card)] rounded-t-3xl md:rounded-3xl border border-white/10 p-5 space-y-4 max-h-[88vh] overflow-y-auto shadow-2xl"
              >
                <div className="w-10 h-1 bg-white/25 rounded-full mx-auto" />
                <h3 className="font-display font-bold text-lg text-white text-center">
                  Estilo y color de nombre
                </h3>

                {/* Live Styled Name Preview */}
                <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-white/10 px-4 py-5 flex flex-col items-center justify-center gap-2">
                  {(() => {
                    const previewPres = getDisplayNameTextPresentation({
                      style: draftNameStyle,
                      colorPreset: draftNameColorPreset,
                      customColors: draftNameCustomColors,
                      glow: draftNameGlow,
                      nitroUnlocked: true,
                    });
                    return (
                      <span
                        className={`text-3xl leading-tight text-center break-all ${previewPres.className}`}
                        style={previewPres.style}
                      >
                        {draftName || user.displayName}
                      </span>
                    );
                  })()}
                  {!nitroEffectsUnlocked && draftNameColorPreset !== 'none' && (
                    <span className="text-[11px] font-semibold text-fuchsia-300 inline-flex items-center gap-1">
                      <NitroWheelIcon className="w-3.5 h-3.5" />
                      Vista previa · Desbloquea Nitro para equipar este brillo
                    </span>
                  )}
                </div>

                {/* Tipografía */}
                <div className="space-y-2">
                  <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                    Fuente del nombre
                  </p>
                  <div className="grid grid-cols-2 gap-2">
                    {DISPLAY_NAME_FONT_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => setDraftNameStyle(opt.id)}
                        className={`px-3 py-2.5 rounded-2xl border flex flex-col items-start gap-1 cursor-pointer transition-all ${
                          draftNameStyle === opt.id
                            ? 'bg-[var(--dc-blurple)]/20 border-[var(--dc-blurple)]'
                            : 'bg-[var(--dc-bg-card)] border-white/10 hover:border-white/20'
                        }`}
                      >
                        <span className={`text-lg text-white leading-none ${getDisplayNameStyleClass(opt.id)}`}>
                          {draftName || user.displayName}
                        </span>
                        <span className="text-[11px] text-zinc-400">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Color especial con brillo (Nitro) */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold uppercase tracking-wider text-zinc-400 flex items-center gap-1.5">
                      <NitroWheelIcon className="w-3.5 h-3.5 text-fuchsia-400" />
                      <span>Color con brillo (Nitro)</span>
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (!nitroEffectsUnlocked) setNitroPreviewActive(true);
                        setDraftNameGlow((g) => !g);
                      }}
                      className={`px-3 py-1 rounded-full text-[11px] font-bold border cursor-pointer transition-colors ${
                        draftNameGlow
                          ? 'bg-fuchsia-500/20 border-fuchsia-400/50 text-fuchsia-200'
                          : 'bg-[var(--dc-bg-card)] border-white/10 text-zinc-400'
                      }`}
                    >
                      {draftNameGlow ? '✨ Brillo ON' : 'Brillo OFF'}
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-2">
                    {DISPLAY_NAME_COLOR_OPTIONS.map((preset) => {
                      const locked = preset.nitroOnly && !nitroEffectsUnlocked;
                      const selected = draftNameColorPreset === preset.id;
                      const swatchPres = getDisplayNameTextPresentation({
                        style: draftNameStyle,
                        colorPreset: preset.id,
                        glow: draftNameGlow,
                        nitroUnlocked: true,
                      });
                      return (
                        <button
                          key={preset.id}
                          type="button"
                          onClick={() => {
                            if (preset.id !== 'none') {
                              setDraftNameGlow(true);
                            }
                            if (!locked) {
                              setDraftNameColorPreset(preset.id);
                            } else {
                              setNitroPreviewActive(true);
                              setDraftNameColorPreset(preset.id);
                            }
                          }}
                          className={`relative px-3 py-2.5 rounded-2xl border flex flex-col items-start gap-1 cursor-pointer transition-all ${
                            selected
                              ? 'bg-[var(--dc-blurple)]/20 border-[var(--dc-blurple)]'
                              : 'bg-[var(--dc-bg-card)] border-white/10 hover:border-white/20'
                          }`}
                        >
                          {locked && (
                            <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--dc-bg-card)] border border-white/15 flex items-center justify-center">
                              <NitroWheelIcon className="w-3 h-3 text-fuchsia-400" />
                            </span>
                          )}
                          <span
                            className={`text-base leading-tight truncate max-w-[85%] ${
                              preset.id === 'none' ? 'text-white' : ''
                            } ${swatchPres.className}`}
                            style={swatchPres.style}
                          >
                            {draftName || user.displayName}
                          </span>
                          <span className="text-[11px] text-zinc-400">{preset.label}</span>
                        </button>
                      );
                    })}

                    {/* Personalizado 2-color Nitro button */}
                    <button
                      type="button"
                      onClick={() => {
                        if (!nitroEffectsUnlocked) setNitroPreviewActive(true);
                        setDraftNameGlow(true);
                        setDraftNameColorPreset('custom');
                      }}
                      className={`relative px-3 py-2.5 rounded-2xl border flex flex-col items-start gap-1 cursor-pointer transition-all ${
                        draftNameColorPreset === 'custom'
                          ? 'bg-[var(--dc-blurple)]/20 border-[var(--dc-blurple)]'
                          : 'bg-[var(--dc-bg-card)] border-white/10 hover:border-white/20'
                      }`}
                    >
                      {!nitroEffectsUnlocked && (
                        <span className="absolute top-2 right-2 w-5 h-5 rounded-full bg-[var(--dc-bg-card)] border border-white/15 flex items-center justify-center">
                          <NitroWheelIcon className="w-3 h-3 text-fuchsia-400" />
                        </span>
                      )}
                      <span
                        className="w-16 h-4 rounded-full border border-white/20"
                        style={{
                          backgroundImage: `linear-gradient(90deg, ${draftNameCustomColors[0]}, ${draftNameCustomColors[1]})`,
                        }}
                      />
                      <span className="text-[11px] text-zinc-300 font-semibold">
                        Personalizado
                      </span>
                    </button>
                  </div>

                  {draftNameColorPreset === 'custom' && (
                    <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-white/10 p-3 flex items-center justify-between gap-3">
                      <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                        <input
                          type="color"
                          value={draftNameCustomColors[0]}
                          onChange={(e) =>
                            setDraftNameCustomColors([e.target.value, draftNameCustomColors[1]])
                          }
                          className="w-8 h-8 rounded-lg bg-transparent border-0 cursor-pointer"
                        />
                        <span>Inicio</span>
                      </label>
                      <label className="flex items-center gap-2 text-xs text-zinc-300 cursor-pointer">
                        <input
                          type="color"
                          value={draftNameCustomColors[1]}
                          onChange={(e) =>
                            setDraftNameCustomColors([draftNameCustomColors[0], e.target.value])
                          }
                          className="w-8 h-8 rounded-lg bg-transparent border-0 cursor-pointer"
                        />
                        <span>Final</span>
                      </label>
                    </div>
                  )}

                  {!nitroEffectsUnlocked && (
                    <button
                      type="button"
                      onClick={() => {
                        onQueueNitroNameStyle?.({
                          displayNameStyle: draftNameStyle,
                          displayNameColorPreset:
                            draftNameColorPreset === 'none' ? 'crimson-cyan' : draftNameColorPreset,
                          displayNameCustomColors: draftNameCustomColors,
                          displayNameGlow: true,
                        });
                        setActivePickerSheet(null);
                        setShowEditProfile(false);
                        onNavigate('nitro');
                      }}
                      className="w-full h-11 rounded-full bg-gradient-to-r from-[#8b3dff] to-[#b845c9] text-white text-sm font-extrabold flex items-center justify-center gap-2 cursor-pointer shadow-lg"
                    >
                      <NitroWheelIcon className="w-4 h-4" />
                      <span>Obtener Nitro y equipar brillo</span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (nitroEffectsUnlocked) {
                        onUpdateUser({
                          displayNameStyle: draftNameStyle,
                          displayNameColorPreset: draftNameColorPreset,
                          displayNameCustomColors: draftNameCustomColors,
                          displayNameGlow: draftNameGlow,
                        });
                        onShowToast?.('Estilo y brillo de nombre guardados');
                      } else {
                        onUpdateUser({
                          displayNameStyle: draftNameStyle,
                        });
                        if (draftNameColorPreset !== 'none') {
                          onShowToast?.('Fuente guardada. Activa Nitro para guardar el brillo.');
                        }
                      }
                      setActivePickerSheet(null);
                    }}
                    className="w-full h-10 rounded-full dc-btn-primary text-sm font-bold cursor-pointer"
                  >
                    {nitroEffectsUnlocked ? 'Aplicar y guardar' : 'Listo'}
                  </button>
                </div>
              </div>
            </div>
          )}

          {activePickerSheet === 'decoration' && (() => {
            const ownedDecoOptions = DECORATION_OPTIONS.filter(
              (d) =>
                d.id !== 'none' &&
                !NITRO_EXCLUSIVE_DECORATIONS.includes(d.id) &&
                ownedCosmetics.decorations.has(d.id)
            );
            const nitroDecoOptions = DECORATION_OPTIONS.filter((d) =>
              NITRO_EXCLUSIVE_DECORATIONS.includes(d.id)
            );
            const shopLockedDecoOptions = DECORATION_OPTIONS.filter(
              (d) =>
                d.id !== 'none' &&
                !NITRO_EXCLUSIVE_DECORATIONS.includes(d.id) &&
                !ownedCosmetics.decorations.has(d.id)
            );

            return (
              <div
                onClick={() => setActivePickerSheet(null)}
                className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md bg-[var(--dc-bg-card)] rounded-t-3xl md:rounded-3xl border border-white/10 flex flex-col max-h-[90vh] shadow-2xl overflow-hidden"
                >
                  {/* Sheet Handle + Title */}
                  <div className="pt-3 pb-2 px-5 shrink-0">
                    <div className="w-10 h-1 bg-white/25 rounded-full mx-auto mb-3" />
                    <h3 className="font-display font-bold text-[19px] text-white text-center">
                      Cambiar decoración de avatar
                    </h3>
                  </div>

                  {/* Live Multi-Size Avatar Preview Stage (Screenshot 4 Match) */}
                  <div className="px-6 py-4 flex items-center justify-center gap-6 shrink-0 border-b border-white/[0.06]">
                    <UserAvatar
                      avatar={draftAvatar}
                      customAvatarUrl={draftCustomAvatarUrl}
                      decoration={draftDeco}
                      size="2xl"
                      showStatus={false}
                    />
                    <div className="grid grid-cols-2 gap-3 items-center justify-items-center">
                      <UserAvatar
                        avatar={draftAvatar}
                        customAvatarUrl={draftCustomAvatarUrl}
                        decoration={draftDeco}
                        size="md"
                        showStatus={false}
                      />
                      <UserAvatar
                        avatar={draftAvatar}
                        customAvatarUrl={draftCustomAvatarUrl}
                        decoration={draftDeco}
                        status="online"
                        size="md"
                        borderColor="var(--dc-bg-card)"
                      />
                      <UserAvatar
                        avatar={draftAvatar}
                        customAvatarUrl={draftCustomAvatarUrl}
                        decoration={draftDeco}
                        size="sm"
                        showStatus={false}
                      />
                      <UserAvatar
                        avatar={draftAvatar}
                        customAvatarUrl={draftCustomAvatarUrl}
                        decoration={draftDeco}
                        status="online"
                        size="sm"
                        borderColor="var(--dc-bg-card)"
                      />
                    </div>
                  </div>

                  {/* Scrollable 3-Column Discord Mobile Sections */}
                  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
                    {/* Tus decoraciones */}
                    <div>
                      <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                        Tus decoraciones
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        {/* Ninguno */}
                        <button
                          type="button"
                          onClick={() => {
                            setDraftDeco('none');
                            setActivePickerSheet(null);
                          }}
                          className={`aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                            draftDeco === 'none'
                              ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                              : 'border-white/10 hover:border-white/25'
                          }`}
                        >
                          <Ban className="w-7 h-7 text-zinc-300" />
                          <span className="text-[12.5px] font-semibold text-white">Ninguno</span>
                        </button>

                        {/* Tienda NUEVO */}
                        <button
                          type="button"
                          onClick={() => {
                            setActivePickerSheet(null);
                            setShowEditProfile(false);
                            onNavigate('tienda');
                          }}
                          className="relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border border-white/10 hover:border-white/25 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all"
                        >
                          <span className="absolute -top-2 right-1.5 px-2 py-0.5 rounded-full bg-[var(--dc-blurple)] text-white text-[9.5px] font-extrabold tracking-wide uppercase shadow">
                            NUEVO
                          </span>
                          <Store className="w-7 h-7 text-zinc-200" />
                          <span className="text-[12.5px] font-semibold text-white">Tienda</span>
                        </button>

                        {/* Owned Orbs Decorations */}
                        {ownedDecoOptions.map((dec) => (
                          <button
                            key={dec.id}
                            type="button"
                            title={dec.label}
                            onClick={() => {
                              setDraftDeco(dec.id);
                              setActivePickerSheet(null);
                            }}
                            className={`relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border flex items-center justify-center p-3 cursor-pointer transition-all ${
                              draftDeco === dec.id
                                ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                                : 'border-white/10 hover:border-white/25'
                            }`}
                          >
                            <div className="relative w-16 h-16 rounded-full bg-[var(--dc-bg-card)] border border-white/[0.06] flex items-center justify-center">
                              <AvatarDecorationRing decoration={dec.id} />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Exclusivo de Nitro */}
                    <div>
                      <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                        Exclusivo de Nitro
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        {nitroDecoOptions.map((dec) => (
                          <button
                            key={dec.id}
                            type="button"
                            title={dec.label}
                            onClick={() => {
                              if (nitroEffectsUnlocked) {
                                setDraftDeco(dec.id);
                                setActivePickerSheet(null);
                              } else {
                                setActivePickerSheet(null);
                                setShowEditProfile(false);
                                onNavigate('nitro');
                              }
                            }}
                            className={`relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border flex items-center justify-center p-3 cursor-pointer transition-all ${
                              draftDeco === dec.id
                                ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                                : 'border-white/10 hover:border-white/25'
                            }`}
                          >
                            <span className="absolute -top-1.5 -right-1.5 z-20 w-6 h-6 rounded-full bg-[var(--dc-bg-card)] border border-white/15 flex items-center justify-center shadow">
                              <NitroWheelIcon className="w-3.5 h-3.5 text-white" />
                            </span>
                            <div className="relative w-16 h-16 rounded-full bg-[var(--dc-bg-card)] border border-white/[0.05] flex items-center justify-center">
                              <AvatarDecorationRing decoration={dec.id} />
                            </div>
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Échale un vistazo a la Tienda */}
                    {shopLockedDecoOptions.length > 0 && (
                      <div>
                        <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                          Échale un vistazo a la Tienda
                        </p>
                        <div className="grid grid-cols-3 gap-2.5">
                          {shopLockedDecoOptions.map((dec) => {
                            const shopMatch = findBundleForCosmetic(
                              { decorationId: dec.id },
                              shopBundles
                            );
                            return (
                              <button
                                key={dec.id}
                                type="button"
                                title={
                                  shopMatch
                                    ? `${dec.label} · ${shopMatch.priceOrbs} Orbs`
                                    : dec.label
                                }
                                onClick={() => {
                                  setActivePickerSheet(null);
                                  setShowEditProfile(false);
                                  if (shopMatch) {
                                    onOpenBundle(shopMatch);
                                  } else {
                                    onNavigate('tienda');
                                  }
                                }}
                                className="relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border border-white/10 hover:border-white/25 flex items-center justify-center p-3 cursor-pointer transition-all group"
                              >
                                <span className="absolute -top-1.5 -right-1.5 z-20 w-6 h-6 rounded-full bg-[var(--dc-bg-card)] border border-white/15 flex items-center justify-center shadow">
                                  <Lock className="w-3 h-3 text-white" />
                                </span>
                                <div className="relative w-16 h-16 rounded-full bg-[var(--dc-bg-card)] border border-white/[0.05] flex items-center justify-center group-hover:scale-105 transition-transform">
                                  <AvatarDecorationRing decoration={dec.id} />
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {activePickerSheet === 'effect' && (() => {
            const ownedEffectOptions = PROFILE_EFFECT_OPTIONS.filter(
              (e) =>
                e.id !== 'none' &&
                !NITRO_EXCLUSIVE_EFFECTS.includes(e.id) &&
                ownedCosmetics.effects.has(e.id)
            );
            const nitroEffectOptions = PROFILE_EFFECT_OPTIONS.filter((e) =>
              NITRO_EXCLUSIVE_EFFECTS.includes(e.id)
            );
            const shopLockedEffectOptions = PROFILE_EFFECT_OPTIONS.filter(
              (e) =>
                e.id !== 'none' &&
                !NITRO_EXCLUSIVE_EFFECTS.includes(e.id) &&
                !ownedCosmetics.effects.has(e.id)
            );

            return (
              <div
                onClick={() => setActivePickerSheet(null)}
                className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md bg-[var(--dc-bg-card)] rounded-t-3xl md:rounded-3xl border border-white/10 flex flex-col max-h-[90vh] shadow-2xl overflow-hidden"
                >
                  <div className="pt-3 pb-2 px-5 shrink-0">
                    <div className="w-10 h-1 bg-white/25 rounded-full mx-auto mb-3" />
                    <h3 className="font-display font-bold text-[19px] text-white text-center">
                      Cambiar efecto de perfil
                    </h3>
                  </div>

                  {/* Live Mini Profile Card Preview (Screenshot 2 Match) */}
                  <div className="px-6 py-3 shrink-0 border-b border-white/[0.06]">
                    <div className="w-56 mx-auto rounded-2xl overflow-hidden bg-[var(--dc-bg-elevated)] border border-white/10 shadow-xl relative">
                      <ProfileEffectAnimationOverlay
                        effect={draftEffect}
                        playKey={editorEffectPlayKey}
                        className="z-20"
                      />
                      <div
                        className="h-16 w-full relative overflow-hidden"
                        style={{ backgroundColor: draftBanner }}
                      >
                        {draftBannerImage && (
                          <img
                            src={draftBannerImage}
                            alt=""
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover"
                          />
                        )}
                      </div>
                      <div className="px-3 pb-3 -mt-7 relative z-10">
                        <div className="inline-block p-1 rounded-full bg-[var(--dc-bg-elevated)]">
                          <UserAvatar
                            avatar={draftAvatar}
                            customAvatarUrl={draftCustomAvatarUrl}
                            decoration={draftDeco}
                            size="lg"
                            showStatus={false}
                          />
                        </div>
                        {(() => {
                          const miniPres = getDisplayNameTextPresentation({
                            style: draftNameStyle,
                            colorPreset: draftNameColorPreset,
                            customColors: draftNameCustomColors,
                            glow: draftNameGlow,
                            nitroUnlocked: nitroEffectsUnlocked || nitroPreviewActive,
                          });
                          return (
                            <p
                              className={`text-sm text-white leading-tight mt-0.5 truncate ${miniPres.className}`}
                              style={miniPres.style}
                            >
                              {draftName || user.displayName}
                            </p>
                          );
                        })()}
                        <p className="text-[11px] text-zinc-400 truncate">{user.username}</p>
                        <div className="mt-2 rounded-xl bg-[var(--dc-bg-card)] border border-white/[0.06] px-2.5 py-2">
                          <p className="text-[10px] font-semibold text-zinc-400">Miembro desde</p>
                          <p className="text-[10px] text-zinc-500 tabular-nums">{user.memberSince}</p>
                        </div>
                      </div>
                    </div>
                  </div>

                  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
                    {/* Tus efectos de perfil */}
                    <div>
                      <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                        Tus efectos de perfil
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setDraftEffect('none');
                            setEditorEffectPlayKey((k) => k + 1);
                            setActivePickerSheet(null);
                          }}
                          className={`aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                            draftEffect === 'none'
                              ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                              : 'border-white/10 hover:border-white/25'
                          }`}
                        >
                          <Ban className="w-7 h-7 text-zinc-300" />
                          <span className="text-[12.5px] font-semibold text-white">Ninguno</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setActivePickerSheet(null);
                            setShowEditProfile(false);
                            onNavigate('tienda');
                          }}
                          className="relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border border-white/10 hover:border-white/25 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all"
                        >
                          <span className="absolute -top-2 right-1.5 px-2 py-0.5 rounded-full bg-[var(--dc-blurple)] text-white text-[9.5px] font-extrabold tracking-wide uppercase shadow">
                            NUEVO
                          </span>
                          <Store className="w-7 h-7 text-zinc-200" />
                          <span className="text-[12.5px] font-semibold text-white">Tienda</span>
                        </button>

                        {ownedEffectOptions.map((eff) => {
                          const meta = eff.id !== 'none' ? PROFILE_EFFECT_META[eff.id] : undefined;
                          return (
                            <button
                              key={eff.id}
                              type="button"
                              title={eff.label}
                              onClick={() => {
                                setDraftEffect(eff.id);
                                setEditorEffectPlayKey((k) => k + 1);
                                setActivePickerSheet(null);
                              }}
                              className={`relative aspect-square rounded-2xl overflow-hidden bg-[var(--dc-bg-elevated)] border cursor-pointer transition-all ${
                                draftEffect === eff.id
                                  ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                                  : 'border-white/10 hover:border-white/25'
                              }`}
                            >
                              {meta?.artUrl ? (
                                <img
                                  src={meta.artUrl}
                                  alt={eff.label}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <div
                                  className="w-full h-full"
                                  style={{
                                    background: `radial-gradient(circle at 50% 45%, ${meta?.primary || '#059669'}55, var(--dc-bg-card) 80%)`,
                                  }}
                                />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Exclusivo de Nitro */}
                    <div>
                      <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                        Exclusivo de Nitro
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        {nitroEffectOptions.map((eff) => {
                          const isCyber = eff.id === 'cyber';
                          const isSparks = eff.id === 'sparks';
                          return (
                            <button
                              key={eff.id}
                              type="button"
                              title={eff.label}
                              onClick={() => {
                                if (nitroEffectsUnlocked) {
                                  setDraftEffect(eff.id);
                                  setEditorEffectPlayKey((k) => k + 1);
                                  setActivePickerSheet(null);
                                } else {
                                  setActivePickerSheet(null);
                                  setShowEditProfile(false);
                                  onNavigate('nitro');
                                }
                              }}
                              className={`relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border cursor-pointer transition-all ${
                                draftEffect === eff.id
                                  ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                                  : 'border-white/10 hover:border-white/25'
                              }`}
                            >
                              <span className="absolute -top-1.5 -right-1.5 z-20 w-6 h-6 rounded-full bg-[var(--dc-bg-card)] border border-white/15 flex items-center justify-center shadow">
                                <NitroWheelIcon className="w-3.5 h-3.5 text-white" />
                              </span>
                              <div
                                className={`w-full h-full rounded-2xl overflow-hidden flex items-center justify-center ${
                                  isCyber
                                    ? 'bg-gradient-to-br from-lime-950 via-[#162712] to-[#0f172a]'
                                    : isSparks
                                    ? 'bg-gradient-to-br from-[#2b1055] via-[#1b1448] to-[#0e1b3b]'
                                    : 'bg-gradient-to-br from-[#450a0a] via-[#1f0a17] to-[#09090b]'
                                }`}
                              >
                                {isCyber ? (
                                  <svg viewBox="0 0 80 80" className="w-16 h-16">
                                    <ellipse cx="40" cy="46" rx="26" ry="12" fill="none" stroke="#c084fc" strokeWidth="1.4" />
                                    <ellipse cx="40" cy="46" rx="18" ry="8" fill="none" stroke="#a855f7" strokeWidth="1.2" />
                                    <path d="M14 14 H66 M14 22 H52" stroke="#84cc16" strokeWidth="3" strokeLinecap="round" />
                                  </svg>
                                ) : isSparks ? (
                                  <svg viewBox="0 0 80 80" className="w-16 h-16">
                                    <rect x="20" y="20" width="40" height="40" fill="none" stroke="#ec4899" strokeWidth="1.6" />
                                    <polygon points="40,26 50,40 40,54 30,40" fill="#22d3ee" opacity="0.85" />
                                    <circle cx="16" cy="18" r="2" fill="#fde047" />
                                    <circle cx="64" cy="28" r="2" fill="#f472b6" />
                                  </svg>
                                ) : (
                                  <svg viewBox="0 0 80 80" className="w-16 h-16">
                                    <circle cx="40" cy="40" r="22" fill="none" stroke="#ef4444" strokeWidth="2.5" strokeDasharray="6 4" />
                                    <circle cx="40" cy="40" r="10" fill="#fb7185" opacity="0.65" />
                                  </svg>
                                )}
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {/* Échale un vistazo a la Tienda */}
                    {shopLockedEffectOptions.length > 0 && (
                      <div>
                        <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                          Échale un vistazo a la Tienda
                        </p>
                        <div className="grid grid-cols-3 gap-2.5">
                          {shopLockedEffectOptions.map((eff) => {
                            const shopMatch = findBundleForCosmetic(
                              { profileEffectId: eff.id },
                              shopBundles
                            );
                            const meta = eff.id !== 'none' ? PROFILE_EFFECT_META[eff.id] : undefined;
                            return (
                              <button
                                key={eff.id}
                                type="button"
                                title={
                                  shopMatch
                                    ? `${eff.label} · ${shopMatch.priceOrbs} Orbs`
                                    : eff.label
                                }
                                onClick={() => {
                                  setActivePickerSheet(null);
                                  setShowEditProfile(false);
                                  if (shopMatch) {
                                    onOpenBundle(shopMatch);
                                  } else {
                                    onNavigate('tienda');
                                  }
                                }}
                                className="relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border border-white/10 hover:border-white/25 cursor-pointer transition-all group"
                              >
                                <span className="absolute -top-1.5 -right-1.5 z-20 w-6 h-6 rounded-full bg-[var(--dc-bg-card)] border border-white/15 flex items-center justify-center shadow">
                                  <Lock className="w-3 h-3 text-white" />
                                </span>
                                <div className="w-full h-full rounded-2xl overflow-hidden">
                                  {meta?.artUrl ? (
                                    <img
                                      src={meta.artUrl}
                                      alt={eff.label}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                    />
                                  ) : (
                                    <div
                                      className="w-full h-full"
                                      style={{
                                        background: `radial-gradient(circle at 50% 45%, ${meta?.primary || '#059669'}55, var(--dc-bg-card) 80%)`,
                                      }}
                                    />
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}

          {activePickerSheet === 'nameplate' && (() => {
            const ownedPlateOptions = NAMEPLATE_OPTIONS.filter(
              (np) => np.id !== 'none' && isNameplateOwned(np.id)
            );
            const shopLockedPlateOptions = NAMEPLATE_OPTIONS.filter(
              (np) => np.id !== 'none' && !isNameplateOwned(np.id)
            );

            return (
              <div
                onClick={() => setActivePickerSheet(null)}
                className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center"
              >
                <div
                  onClick={(e) => e.stopPropagation()}
                  className="w-full max-w-md bg-[var(--dc-bg-card)] rounded-t-3xl md:rounded-3xl border border-white/10 flex flex-col max-h-[90vh] shadow-2xl overflow-hidden"
                >
                  <div className="pt-3 pb-2 px-5 shrink-0">
                    <div className="w-10 h-1 bg-white/25 rounded-full mx-auto mb-3" />
                    <h3 className="font-display font-bold text-[19px] text-white text-center">
                      Cambiar la placa de nombre
                    </h3>
                  </div>

                  {/* Live Member-List Stack Preview (Screenshot 3 Match) */}
                  <div className="px-6 py-3 space-y-2 shrink-0 border-b border-white/[0.06]">
                    {[0, 1].map((i) => (
                      <div key={`top-${i}`} className="flex items-center gap-2.5 px-2 opacity-25">
                        <span className="w-6 h-6 rounded-full bg-zinc-600 shrink-0" />
                        <span className="h-2.5 w-28 rounded-full bg-zinc-600" />
                      </div>
                    ))}

                    <div className="relative rounded-xl bg-[var(--dc-bg-card)] border border-white/15 px-3 py-2 flex items-center gap-2.5 overflow-hidden shadow-lg">
                      {draftNameplate !== 'none' && (
                        <>
                          <NameplateStripBackground nameplate={draftNameplate} />
                          <NameplateRowDecor nameplate={draftNameplate} />
                        </>
                      )}
                      <div className="relative z-10">
                        <UserAvatar
                          avatar={draftAvatar}
                          customAvatarUrl={draftCustomAvatarUrl}
                          decoration={draftDeco}
                          size="sm"
                          showStatus={false}
                        />
                      </div>
                      {(() => {
                        const rowPres = getDisplayNameTextPresentation({
                          style: draftNameStyle,
                          colorPreset: draftNameColorPreset,
                          customColors: draftNameCustomColors,
                          glow: draftNameGlow,
                          nitroUnlocked: nitroEffectsUnlocked || nitroPreviewActive,
                        });
                        return (
                          <span
                            className={`relative z-10 text-sm text-white truncate drop-shadow ${rowPres.className}`}
                            style={rowPres.style}
                          >
                            {draftName || user.displayName}
                          </span>
                        );
                      })()}
                    </div>

                    {[0, 1].map((i) => (
                      <div key={`bot-${i}`} className="flex items-center gap-2.5 px-2 opacity-25">
                        <span className="w-6 h-6 rounded-full bg-zinc-600 shrink-0" />
                        <span className="h-2.5 w-32 rounded-full bg-zinc-600" />
                      </div>
                    ))}
                  </div>

                  {/* Scrollable 3-Column Nameplate Inventory */}
                  <div className="flex-1 overflow-y-auto px-4 py-4 space-y-5">
                    <div>
                      <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                        Tus placas de nombre
                      </p>
                      <div className="grid grid-cols-3 gap-2.5">
                        <button
                          type="button"
                          onClick={() => {
                            setDraftNameplate('none');
                            setActivePickerSheet(null);
                          }}
                          className={`aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all ${
                            draftNameplate === 'none'
                              ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                              : 'border-white/10 hover:border-white/25'
                          }`}
                        >
                          <Ban className="w-7 h-7 text-zinc-300" />
                          <span className="text-[12.5px] font-semibold text-white">Ninguno</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => {
                            setActivePickerSheet(null);
                            setShowEditProfile(false);
                            onNavigate('tienda');
                          }}
                          className="relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border border-white/10 hover:border-white/25 flex flex-col items-center justify-center gap-1.5 cursor-pointer transition-all"
                        >
                          <span className="absolute -top-2 right-1.5 px-2 py-0.5 rounded-full bg-[var(--dc-blurple)] text-white text-[9.5px] font-extrabold tracking-wide uppercase shadow">
                            NUEVO
                          </span>
                          <Store className="w-7 h-7 text-zinc-200" />
                          <span className="text-[12.5px] font-semibold text-white">Tienda</span>
                        </button>

                        {ownedPlateOptions.map((np) => {
                          const artUrl = getNameplateArtworkUrl(np.id);
                          return (
                            <button
                              key={np.id}
                              type="button"
                              title={np.label}
                              onClick={() => {
                                setDraftNameplate(np.id);
                                setActivePickerSheet(null);
                              }}
                              className={`relative aspect-square rounded-2xl overflow-hidden border bg-[var(--dc-bg-elevated)] cursor-pointer transition-all ${
                                draftNameplate === np.id
                                  ? 'border-[var(--dc-blurple)] ring-2 ring-[var(--dc-blurple)]'
                                  : 'border-white/10 hover:border-white/25'
                              }`}
                            >
                              {artUrl ? (
                                <img
                                  src={artUrl}
                                  alt={np.label}
                                  referrerPolicy="no-referrer"
                                  className="w-full h-full object-cover"
                                />
                              ) : (
                                <NameplateStripBackground nameplate={np.id} />
                              )}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {shopLockedPlateOptions.length > 0 && (
                      <div>
                        <p className="text-[14px] font-semibold text-zinc-200 mb-3">
                          Échale un vistazo a la Tienda
                        </p>
                        <div className="grid grid-cols-3 gap-2.5">
                          {shopLockedPlateOptions.map((np) => {
                            const shopMatch = findBundleForCosmetic(
                              { nameplateId: np.id },
                              shopBundles
                            );
                            const artUrl = getNameplateArtworkUrl(np.id);
                            return (
                              <button
                                key={np.id}
                                type="button"
                                title={
                                  shopMatch
                                    ? `${np.label} · ${shopMatch.priceOrbs} Orbs`
                                    : np.label
                                }
                                onClick={() => {
                                  setActivePickerSheet(null);
                                  setShowEditProfile(false);
                                  if (shopMatch) {
                                    onOpenBundle(shopMatch);
                                  } else {
                                    onNavigate('tienda');
                                  }
                                }}
                                className="relative aspect-square rounded-2xl bg-[var(--dc-bg-elevated)] border border-white/10 hover:border-white/25 cursor-pointer transition-all group"
                              >
                                <span className="absolute -top-1.5 -right-1.5 z-20 w-6 h-6 rounded-full bg-[var(--dc-bg-card)] border border-white/15 flex items-center justify-center shadow">
                                  <Lock className="w-3 h-3 text-white" />
                                </span>
                                <div
                                  className={`w-full h-full rounded-2xl overflow-hidden relative ${
                                    np.gradient ? `bg-gradient-to-br ${np.gradient}` : 'bg-[var(--dc-bg-elevated)]'
                                  }`}
                                >
                                  {artUrl ? (
                                    <img
                                      src={artUrl}
                                      alt={np.label}
                                      referrerPolicy="no-referrer"
                                      className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                                    />
                                  ) : (
                                    <NameplateStripBackground nameplate={np.id} />
                                  )}
                                </div>
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Cambiar estado en línea Bottom Sheet */}
      {showStatusSheet && (
        <div
          onClick={() => setShowStatusSheet(false)}
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex items-end md:items-center justify-center"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-[var(--dc-border)] p-4 pb-6 shadow-2xl space-y-3"
          >
            <div className="w-10 h-1 bg-[var(--dc-text-muted)]/35 rounded-full mx-auto" />
            <h3 className="font-display font-bold text-[18px] text-center text-[var(--dc-text-primary)] pt-1">
              Cambiar estado en línea
            </h3>

            <div>
              <p className="text-xs font-semibold text-[var(--dc-text-secondary)] px-1 mb-1.5">
                Estado en línea
              </p>
              <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] divide-y divide-[var(--dc-border)] overflow-hidden">
                {(
                  [
                    { id: 'online', label: 'En línea' },
                    { id: 'dnd', label: 'No molestar' },
                    { id: 'offline', label: 'Desconectado' },
                  ] as { id: PresenceStatus; label: string }[]
                ).map((st) => {
                  const selected = user.status === st.id;
                  return (
                    <button
                      key={st.id}
                      onClick={() => {
                        onUpdateUser({ status: st.id });
                        setShowStatusSheet(false);
                      }}
                      className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <StatusIndicator status={st.id} size="md" borderColor="var(--dc-bg-card)" />
                        <span className="text-[15px] font-medium text-[var(--dc-text-primary)]">
                          {st.label}
                        </span>
                      </div>
                      <span
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${
                          selected
                            ? 'border-[var(--dc-blurple)] bg-[var(--dc-blurple)]'
                            : 'border-[var(--dc-text-muted)]/50'
                        }`}
                      >
                        {selected && <span className="w-2.5 h-2.5 rounded-full bg-white" />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <button
              onClick={() => {
                setShowStatusSheet(false);
                setDraftCustomStatus(user.customStatus);
                setShowCustomStatusModal(true);
              }}
              className="w-full rounded-2xl dc-btn-secondary px-4 py-3.5 flex items-center gap-3 text-[15px] font-medium cursor-pointer"
            >
              <Smile className="w-5 h-5 text-[var(--dc-text-secondary)]" />
              <span>Establecer un estado personalizado</span>
            </button>
          </div>
        </div>
      )}

      {/* Custom Status Modal */}
      {showCustomStatusModal && (
        <div className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-sm bg-[var(--dc-bg-sheet)] rounded-3xl border border-[var(--dc-border)] p-5 space-y-4">
            <h3 className="font-display font-bold text-lg text-[var(--dc-text-primary)]">
              Estado personalizado
            </h3>
            <input
              type="text"
              autoFocus
              value={draftCustomStatus}
              onChange={(e) => setDraftCustomStatus(e.target.value)}
              placeholder="Ej. Jugando a Aldea Roleplay..."
              className="w-full bg-[var(--dc-bg-input)] border border-[var(--dc-border)] rounded-xl px-3.5 py-2.5 text-sm text-[var(--dc-text-primary)] focus:outline-none focus:border-[var(--dc-blurple)]"
            />
            <div className="flex justify-end gap-2">
              <button
                onClick={() => {
                  onUpdateUser({ customStatus: '' });
                  setShowCustomStatusModal(false);
                }}
                className="px-4 py-2 rounded-full dc-btn-secondary text-xs font-semibold cursor-pointer"
              >
                Borrar
              </button>
              <button
                onClick={saveCustomStatus}
                className="px-5 py-2 rounded-full dc-btn-primary text-sm font-bold cursor-pointer"
              >
                Guardar
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
};
