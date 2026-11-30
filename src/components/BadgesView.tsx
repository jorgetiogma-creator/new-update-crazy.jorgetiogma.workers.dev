import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Check, Gamepad2, Lock, Monitor, Sparkles, X } from 'lucide-react';
import { BadgeDefinition, BadgeId, BadgeTier, UserProfile } from '../types/discord';
import { BADGE_DEFINITIONS } from '../data/discordData';

interface BadgesViewProps {
  user: UserProfile;
  onBack: () => void;
  onUpdateUser: (patch: Partial<UserProfile>) => void;
  onOpenServerBoost: () => void;
  onOpenShop: () => void;
  onOpenNitro: () => void;
  onOpenQuests: () => void;
  onLogStreamHour: () => void;
  onLogGamePlayed: (gameName: string) => void;
  onAdvanceAccountYear: () => void;
  onLogBetaTest?: () => void;
}

const SAMPLE_PC_GAMES = [
  'Valorant',
  'Minecraft',
  'Roblox Studio',
  'Zenless Zone Zero',
  'Counter-Strike 2',
  'Elden Ring',
];

export const getBadgeProgressValue = (badgeId: BadgeId, user: Partial<UserProfile>): number => {
  const unlockedIds = user.unlockedBadgeIds || [];
  switch (badgeId) {
    case 'hypesquad':
    case 'misiones':
    case 'beta':
      return 1;
    case 'nitro':
      return user.nitroTier && user.nitroTier !== 'none' ? 1 : unlockedIds.includes('nitro') ? 1 : 0;
    case 'mejora':
      return (user.boostsGiven || 0) > 0
        ? Math.max(1, user.boostStreakMonths || 1)
        : unlockedIds.includes('mejora')
        ? 1
        : 0;
    case 'antiguedad':
      return Math.max(user.accountYears || 0, unlockedIds.includes('antiguedad') ? 1 : 0);
    case 'orbs':
      return unlockedIds.includes('orbs') ? 1 : 0;
    case 'regalos':
      return Math.max(user.giftsSent || 0, unlockedIds.includes('regalos') ? 1 : 0);
    case 'transmision':
      return Math.max(user.streamHours || 0, unlockedIds.includes('transmision') ? 1 : 0);
    case 'juegos':
      return Math.max(user.gamesPlayedCount || 0, unlockedIds.includes('juegos') ? 2 : 0);
    case 'pionero':
      return unlockedIds.includes('pionero') ? 1 : 0;
    case 'cazabugs':
      return Math.max(user.betaTestsCount || 0, unlockedIds.includes('cazabugs') ? 1 : 0);
    default:
      return 0;
  }
};

export const isBadgeUnlocked = (badgeId: BadgeId, user: UserProfile): boolean => {
  if (user.unlockedBadgeIds.includes(badgeId)) return true;
  const def = BADGE_DEFINITIONS.find((b) => b.id === badgeId);
  if (!def || def.tiers.length === 0) return false;
  return getBadgeProgressValue(badgeId, user) >= def.tiers[0].threshold;
};

export const getActiveBadgeTierInfo = (
  badgeId: BadgeId,
  userOrProgress?: Partial<UserProfile> | number
): {
  def: BadgeDefinition | undefined;
  tier: BadgeTier | undefined;
  tierIdx: number;
  progress: number;
} => {
  const def = BADGE_DEFINITIONS.find((b) => b.id === badgeId);
  const progress =
    typeof userOrProgress === 'number'
      ? userOrProgress
      : userOrProgress
      ? getBadgeProgressValue(badgeId, userOrProgress)
      : 0;
  if (!def || def.tiers.length === 0) {
    return { def, tier: undefined, tierIdx: 0, progress };
  }
  let matchedIdx = 0;
  for (let i = def.tiers.length - 1; i >= 0; i--) {
    if (progress >= def.tiers[i].threshold) {
      matchedIdx = i;
      break;
    }
  }
  return {
    def,
    tier: def.tiers[matchedIdx],
    tierIdx: matchedIdx,
    progress,
  };
};

const PRO_BADGE_IMAGE: Record<BadgeId, string> = {
  hypesquad: '/assets/badges/hypesquad.png',
  misiones: '/assets/badges/misiones.png',
  nitro: '/assets/badges/nitro.png',
  mejora: '/assets/badges/mejora.png',
  antiguedad: '/assets/badges/antiguedad.png',
  orbs: '/assets/badges/orbs.png',
  regalos: '/assets/badges/regalos.png',
  transmision: '/assets/badges/transmision.png',
  juegos: '/assets/badges/juegos.png',
  pionero: '/assets/badges/pionero.png',
  beta: '/assets/badges/beta.png',
  cazabugs: '/assets/badges/cazabugs.png',
};

const PRO_TIER_MEDALS = [
  '/assets/badges/tier_bronze.png',
  '/assets/badges/tier_emerald.png',
  '/assets/badges/tier_gold.png',
  '/assets/badges/tier_violet.png',
  '/assets/badges/tier_teal.png',
  '/assets/badges/tier_crimson.png',
  '/assets/badges/tier_diamond.png',
];

export const OWNER_BADGE_BG_PRESETS: {
  id: string;
  label: string;
  css: string;
}[] = [
  { id: 'yellow', label: 'Amarillo', css: '#facc15' },
  { id: 'red', label: 'Rojo', css: '#ef4444' },
  { id: 'blue', label: 'Azul', css: '#3b82f6' },
  { id: 'purple-pink', label: 'Morado con Rosa', css: 'linear-gradient(135deg, #9333ea, #ec4899)' },
  { id: 'emerald', label: 'Esmeralda', css: '#10b981' },
  { id: 'orange', label: 'Naranja', css: '#f97316' },
  { id: 'cyan', label: 'Cian', css: '#06b6d4' },
  { id: 'violet', label: 'Morado', css: '#8b5cf6' },
];

export function resolveBadgeBackgroundCss(customBg?: string): string | undefined {
  if (!customBg) return undefined;
  const trimmed = customBg.trim();
  if (!trimmed) return undefined;
  const preset = OWNER_BADGE_BG_PRESETS.find((p) => p.id === trimmed);
  if (preset) return preset.css;
  if (/^(#[0-9a-fA-F]{3,8}|rgb\(|rgba\(|hsl\(|linear-gradient\(|radial-gradient\()/i.test(trimmed)) {
    return trimmed;
  }
  return undefined;
}

/* ---------------- PRO BADGE ARTWORK ---------------- */
export const BadgeArtwork: React.FC<{
  badgeId: BadgeId;
  unlocked?: boolean;
  size?: 'sm' | 'profile' | 'md' | 'hero';
  user?: Partial<UserProfile>;
  progress?: number;
  tierIndex?: number;
  customBg?: string;
}> = ({ badgeId, unlocked = true, size = 'md', user, progress, tierIndex, customBg }) => {
  const [imgFailed, setImgFailed] = useState(false);

  const activeInfo = getActiveBadgeTierInfo(
    badgeId,
    typeof progress === 'number' ? progress : user
  );
  const resolvedTierIdx =
    typeof tierIndex === 'number' ? tierIndex : activeInfo.tierIdx;
  const resolvedTier =
    activeInfo.def?.tiers[
      Math.max(0, Math.min(resolvedTierIdx, (activeInfo.def?.tiers.length || 1) - 1))
    ] || activeInfo.tier;

  const sizeClass =
    size === 'sm'
      ? 'w-6 h-6'
      : size === 'profile'
      ? 'w-7 h-7'
      : size === 'hero'
      ? 'w-24 h-24'
      : 'w-12 h-12';
  const imgSrc = PRO_BADGE_IMAGE[badgeId];
  const tierGlow = resolvedTier?.color || 'var(--dc-accent-mint)';
  const resolvedBg = resolveBadgeBackgroundCss(customBg || user?.ownerBadgeBg);

  if (imgFailed || !imgSrc) {
    return (
      <span
        className={`${sizeClass} inline-flex items-center justify-center rounded-xl`}
        style={{
          color: unlocked ? tierGlow : 'var(--dc-text-muted)',
          background: resolvedBg,
        }}
      >
        <Sparkles className="w-3/4 h-3/4" />
      </span>
    );
  }

  if (size === 'hero') {
    return (
      <div
        className="relative w-28 h-28 mx-auto rounded-3xl flex items-center justify-center border border-[var(--dc-border)] bg-[var(--dc-bg-elevated)] shadow-2xl overflow-hidden"
        style={{
          background: resolvedBg || undefined,
          boxShadow: unlocked
            ? `0 10px 34px -8px ${tierGlow}88, inset 0 1px 0 rgba(255,255,255,0.16)`
            : undefined,
        }}
      >
        {!resolvedBg && (
          <div
            className="absolute inset-0 opacity-25 pointer-events-none"
            style={{
              background: `radial-gradient(circle at 50% 35%, ${tierGlow}, transparent 72%)`,
            }}
          />
        )}
        <img
          src={imgSrc}
          alt={activeInfo.def?.shortTitle || badgeId}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`relative z-10 w-22 h-22 object-contain transition-transform duration-300 ${
            unlocked
              ? 'drop-shadow-[0_6px_14px_rgba(0,0,0,0.45)]'
              : 'grayscale opacity-50'
          }`}
        />
      </div>
    );
  }

  if (resolvedBg) {
    return (
      <span
        className={`inline-flex items-center justify-center shrink-0 border border-white/25 shadow-sm ${
          size === 'sm'
            ? 'w-6 h-6 rounded-md p-[2px]'
            : size === 'profile'
            ? 'w-7 h-7 rounded-lg p-[2.5px]'
            : 'w-12 h-12 rounded-xl p-1.5'
        }`}
        style={{ background: resolvedBg }}
      >
        <img
          src={imgSrc}
          alt={activeInfo.def?.shortTitle || badgeId}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-contain transition-all duration-200 ${
            unlocked ? 'drop-shadow-[0_2px_4px_rgba(0,0,0,0.55)]' : 'grayscale opacity-45'
          }`}
        />
      </span>
    );
  }

  return (
    <img
      src={imgSrc}
      alt={activeInfo.def?.shortTitle || badgeId}
      referrerPolicy="no-referrer"
      onError={() => setImgFailed(true)}
      className={`${sizeClass} object-contain shrink-0 transition-all duration-200 ${
        unlocked
          ? size === 'md'
            ? 'drop-shadow-[0_4px_10px_rgba(0,0,0,0.4)]'
            : ''
          : 'grayscale opacity-45'
      }`}
    />
  );
};

const TierIcon: React.FC<{
  badgeId: BadgeId;
  tier: BadgeTier;
  idx: number;
  reached: boolean;
}> = ({ badgeId, tier, idx, reached }) => {
  const medalSrc = PRO_TIER_MEDALS[Math.min(idx, PRO_TIER_MEDALS.length - 1)];
  const badgeSrc = PRO_BADGE_IMAGE[badgeId];

  return (
    <div
      className={`relative w-12 h-12 mx-auto rounded-2xl border flex items-center justify-center transition-all ${
        reached
          ? 'bg-[var(--dc-bg-elevated)] border-[var(--dc-accent-mint)]/55 shadow-lg scale-105'
          : 'bg-[var(--dc-bg-chat)]/60 border-[var(--dc-border)]/70 opacity-60 grayscale'
      }`}
      style={
        reached
          ? { boxShadow: `0 6px 18px -6px ${tier.color}88` }
          : undefined
      }
    >
      <img
        src={medalSrc}
        alt={tier.name}
        referrerPolicy="no-referrer"
        className="w-9 h-9 object-contain"
      />
      {badgeSrc && (
        <img
          src={badgeSrc}
          alt=""
          referrerPolicy="no-referrer"
          className="w-4 h-4 object-contain absolute -bottom-1 -right-1 rounded-md bg-[var(--dc-bg-card)] p-0.5 border border-[var(--dc-border)]"
        />
      )}
    </div>
  );
};

export const BadgesView: React.FC<BadgesViewProps> = ({
  user,
  onBack,
  onUpdateUser,
  onOpenServerBoost,
  onOpenShop,
  onOpenNitro,
  onOpenQuests,
  onLogStreamHour,
  onLogGamePlayed,
  onAdvanceAccountYear,
  onLogBetaTest,
}) => {
  const [selectedBadge, setSelectedBadge] = useState<BadgeDefinition | null>(null);
  const [showCustomizeModal, setShowCustomizeModal] = useState(false);
  const [selectedGamePick, setSelectedGamePick] = useState(SAMPLE_PC_GAMES[0]);

  const unlockedBadges = BADGE_DEFINITIONS.filter((b) => isBadgeUnlocked(b.id, user));
  const lockedBadges = BADGE_DEFINITIONS.filter((b) => !isBadgeUnlocked(b.id, user));

  const toggleEquippedBadge = (badgeId: BadgeId) => {
    if (!isBadgeUnlocked(badgeId, user)) return;
    const exists = user.equippedBadgeIds.includes(badgeId);
    const next = exists
      ? user.equippedBadgeIds.filter((id) => id !== badgeId)
      : [...user.equippedBadgeIds, badgeId];
    onUpdateUser({ equippedBadgeIds: next });
  };

  const renderBadgeCard = (badge: BadgeDefinition, unlocked: boolean) => {
    const info = getActiveBadgeTierInfo(badge.id, user);
    return (
      <motion.button
        key={badge.id}
        whileHover={{ y: -2, scale: 1.02 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setSelectedBadge(badge)}
        className="relative aspect-square rounded-2xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] flex flex-col items-center justify-center p-2 cursor-pointer transition-colors shadow-xs group"
        title={
          unlocked && badge.tiers.length > 1 && info.tier
            ? `${badge.shortTitle} · ${info.tier.name}`
            : badge.shortTitle
        }
      >
        {badge.hasNotificationDot && (
          <span className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full bg-[var(--dc-accent-bright)] ring-2 ring-[var(--dc-bg-card)]" />
        )}
        <div className="transition-transform duration-200 group-hover:scale-108">
          <BadgeArtwork badgeId={badge.id} unlocked={unlocked} user={user} size="md" />
        </div>
      </motion.button>
    );
  };

  const selectedUnlocked = selectedBadge ? isBadgeUnlocked(selectedBadge.id, user) : false;
  const selectedProgress = selectedBadge ? getBadgeProgressValue(selectedBadge.id, user) : 0;
  const selectedTierInfo = selectedBadge
    ? getActiveBadgeTierInfo(selectedBadge.id, user)
    : undefined;
  const selectedEquipped = selectedBadge
    ? user.equippedBadgeIds.includes(selectedBadge.id)
    : false;

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--dc-bg-chat)] text-[var(--dc-text-primary)] relative overflow-hidden">
      {/* Top Header (Exact Screenshot: X  Tus insignias) */}
      <header className="h-14 px-4 flex items-center justify-between border-b border-[var(--dc-border)] bg-[var(--dc-bg-chat)] shrink-0">
        <button
          onClick={onBack}
          aria-label="Cerrar insignias"
          className="w-9 h-9 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
        <h1 className="font-display font-bold text-[18px]">Tus insignias</h1>
        <div className="w-9" />
      </header>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto px-4 pt-5 pb-28">
        <div className="max-w-lg mx-auto space-y-7">
          {/* Section 1: Tus insignias */}
          <section className="space-y-3">
            <div className="flex items-center justify-between">
              <h2 className="text-[15px] font-semibold text-[var(--dc-text-primary)]">
                Tus insignias
              </h2>
              <span className="text-xs font-semibold text-[var(--dc-text-muted)] tabular-nums">
                {unlockedBadges.length}/{BADGE_DEFINITIONS.length} desbloqueadas
              </span>
            </div>

            <div className="grid grid-cols-4 gap-3">
              {unlockedBadges.map((b) => renderBadgeCard(b, true))}
            </div>
          </section>

          {/* Section 2: Disponible para desbloquear */}
          {lockedBadges.length > 0 && (
            <section className="space-y-3">
              <h2 className="text-[15px] font-semibold text-[var(--dc-text-primary)]">
                Disponible para desbloquear
              </h2>
              <div className="grid grid-cols-4 gap-3">
                {lockedBadges.map((b) => renderBadgeCard(b, false))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Bottom Sticky CTA: Personaliza tus insignias */}
      <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-[var(--dc-bg-chat)] via-[var(--dc-bg-chat)]/95 to-transparent pointer-events-none">
        <div className="max-w-lg mx-auto pointer-events-auto">
          <button
            onClick={() => setShowCustomizeModal(true)}
            className="w-full h-12 rounded-full dc-btn-secondary font-semibold text-[15px] cursor-pointer shadow-lg"
          >
            Personaliza tus insignias
          </button>
        </div>
      </div>

      {/* Badge Progression Detail Sheet (Exact Discord Bottom-Sheet Style) */}
      <AnimatePresence>
        {selectedBadge && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedBadge(null)}
            className="fixed inset-0 z-50 bg-black/65 backdrop-blur-xs flex items-end md:items-center justify-center"
          >
            <motion.div
              initial={{ y: 56, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 40, opacity: 0 }}
              transition={{ type: 'spring', damping: 28, stiffness: 320 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-[var(--dc-border)] p-5 pb-6 shadow-2xl max-h-[90vh] overflow-y-auto"
            >
              <div className="w-10 h-1 bg-[var(--dc-text-muted)]/35 rounded-full mx-auto mb-5" />

              {/* Hero Emblem + Title */}
              <div className="flex flex-col items-center text-center">
                <div className="mb-3">
                  <BadgeArtwork
                    badgeId={selectedBadge.id}
                    unlocked={selectedUnlocked}
                    user={user}
                    size="hero"
                  />
                </div>
                <h2 className="font-display font-black text-[22px] tracking-wide uppercase text-[var(--dc-text-primary)] leading-tight">
                  {selectedBadge.title}
                </h2>
                <p className="text-[13.5px] font-medium text-[var(--dc-text-secondary)] mt-1">
                  {selectedBadge.id === 'antiguedad' && !selectedUnlocked
                    ? 'Menos de un año de antigüedad • Sin desbloquear'
                    : selectedBadge.id === 'beta'
                    ? 'Acceso Beta activo • Probador oficial'
                    : selectedUnlocked && selectedBadge.tiers.length > 1 && selectedTierInfo?.tier
                    ? `Desbloqueada • ${selectedTierInfo.tier.name} (Nivel ${selectedTierInfo.tierIdx + 1})`
                    : selectedUnlocked
                    ? `Desbloqueada • Progreso actual: ${selectedProgress}`
                    : 'Sin desbloquear'}
                </p>
              </div>

              {/* Inner Info + Action + Tier Grid Card */}
              <div className="mt-5 rounded-3xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-4 space-y-4">
                <p className="text-[14.5px] text-[var(--dc-text-primary)] leading-snug">
                  {selectedBadge.description}
                </p>

                {selectedUnlocked && (
                  <button
                    type="button"
                    onClick={() => toggleEquippedBadge(selectedBadge.id)}
                    className={`w-full h-10 rounded-full border text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer transition-colors ${
                      selectedEquipped
                        ? 'bg-[var(--dc-blurple)]/20 border-[var(--dc-accent-mint)] text-white'
                        : 'bg-[var(--dc-bg-elevated)] border-[var(--dc-border)] text-[var(--dc-text-secondary)] hover:text-white'
                    }`}
                  >
                    <Check className="w-3.5 h-3.5" />
                    <span>
                      {selectedEquipped ? 'Mostrando en tu perfil (toca para ocultar)' : 'Mostrar en mi perfil'}
                    </span>
                  </button>
                )}

                {/* Primary CTA / Real In-App Action */}
                {selectedBadge.id === 'mejora' && (
                  <button
                    onClick={() => {
                      setSelectedBadge(null);
                      onOpenServerBoost();
                    }}
                    className="w-full h-11 rounded-full dc-btn-primary font-bold text-[14.5px] cursor-pointer"
                  >
                    Mejorar un servidor
                  </button>
                )}

                {selectedBadge.id === 'regalos' && (
                  <button
                    onClick={() => {
                      setSelectedBadge(null);
                      onOpenShop();
                    }}
                    className="w-full h-11 rounded-full dc-btn-primary font-bold text-[14.5px] cursor-pointer"
                  >
                    Enviar regalo
                  </button>
                )}

                {selectedBadge.id === 'nitro' && (
                  <button
                    onClick={() => {
                      setSelectedBadge(null);
                      onOpenNitro();
                    }}
                    className="w-full h-11 rounded-full dc-btn-primary font-bold text-[14.5px] cursor-pointer"
                  >
                    Obtener Nitro
                  </button>
                )}

                {selectedBadge.id === 'orbs' && (
                  <button
                    onClick={() => {
                      setSelectedBadge(null);
                      onOpenQuests();
                    }}
                    className="w-full h-11 rounded-full dc-btn-primary font-bold text-[14.5px] cursor-pointer"
                  >
                    Ir a Misiones y Orbs
                  </button>
                )}

                {selectedBadge.id === 'pionero' && (
                  <button
                    onClick={() => {
                      setSelectedBadge(null);
                      onOpenShop();
                    }}
                    className="w-full h-11 rounded-full dc-btn-primary font-bold text-[14.5px] cursor-pointer"
                  >
                    Ir a Tienda
                  </button>
                )}

                {selectedBadge.id === 'cazabugs' && onLogBetaTest && (
                  <div className="space-y-2">
                    <button
                      onClick={onLogBetaTest}
                      className="w-full h-11 rounded-full dc-btn-primary font-bold text-[14px] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Sparkles className="w-4 h-4" />
                      <span>Registrar prueba Beta (+1)</span>
                    </button>
                    <p className="text-[11.5px] text-center text-[var(--dc-text-muted)] tabular-nums">
                      Pruebas Beta completadas: {selectedProgress}
                    </p>
                  </div>
                )}

                {selectedBadge.id === 'transmision' && (
                  <div className="space-y-2">
                    <button
                      onClick={onLogStreamHour}
                      className="w-full h-11 rounded-full dc-btn-primary font-bold text-[14px] flex items-center justify-center gap-2 cursor-pointer"
                    >
                      <Monitor className="w-4 h-4" />
                      <span>Transmitir pantalla (+1 hora)</span>
                    </button>
                    <p className="text-[11.5px] text-center text-[var(--dc-text-muted)] tabular-nums">
                      Horas transmitidas: {user.streamHours} h
                    </p>
                  </div>
                )}

                {selectedBadge.id === 'juegos' && (
                  <div className="space-y-2">
                    <div className="flex gap-2">
                      <select
                        value={selectedGamePick}
                        onChange={(e) => setSelectedGamePick(e.target.value)}
                        className="flex-1 bg-[var(--dc-bg-input)] border border-[var(--dc-border)] rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--dc-text-primary)] focus:outline-none"
                      >
                        {SAMPLE_PC_GAMES.map((g) => (
                          <option key={g} value={g}>
                            {g}
                          </option>
                        ))}
                      </select>
                      <button
                        onClick={() => onLogGamePlayed(selectedGamePick)}
                        className="px-4 py-2 rounded-full dc-btn-primary text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap"
                      >
                        <Gamepad2 className="w-3.5 h-3.5" />
                        <span>Jugar (+1)</span>
                      </button>
                    </div>
                    <p className="text-[11.5px] text-center text-[var(--dc-text-muted)] tabular-nums">
                      Juegos detectados: {user.gamesPlayedCount}
                    </p>
                  </div>
                )}

                {selectedBadge.id === 'antiguedad' && (
                  <div className="flex items-center justify-between gap-2 pt-1">
                    <span className="text-xs text-[var(--dc-text-muted)] tabular-nums">
                      Antigüedad simulada: {user.accountYears} año(s)
                    </span>
                    <button
                      onClick={onAdvanceAccountYear}
                      className="px-3.5 py-1.5 rounded-full dc-btn-secondary text-xs font-semibold cursor-pointer"
                    >
                      +1 año
                    </button>
                  </div>
                )}

                {/* Tiers Grid (3 Columns, Centered Last Item when 10 tiers) */}
                {selectedBadge.tiers.length > 1 && (
                  <>
                    <div className="border-t border-[var(--dc-border)] pt-4" />
                    <div className="grid grid-cols-3 gap-x-2 gap-y-5">
                      {selectedBadge.tiers.map((tier, idx) => {
                        const reached = selectedProgress >= tier.threshold;
                        const isLastCentered =
                          selectedBadge.tiers.length % 3 === 1 &&
                          idx === selectedBadge.tiers.length - 1;

                        return (
                          <div
                            key={tier.id}
                            className={`text-center flex flex-col items-center ${
                              isLastCentered ? 'col-start-2' : ''
                            }`}
                          >
                            <TierIcon
                              badgeId={selectedBadge.id}
                              tier={tier}
                              idx={idx}
                              reached={reached}
                            />
                            <p className="text-[13px] font-bold text-[var(--dc-text-primary)] mt-1.5 leading-tight">
                              {tier.name}
                            </p>
                            <p
                              className={`text-[11.5px] mt-0.5 inline-flex items-center justify-center gap-1 tabular-nums leading-tight ${
                                reached
                                  ? 'text-[#23a55a] font-bold'
                                  : 'text-[var(--dc-text-muted)]'
                              }`}
                            >
                              {reached ? (
                                <Check className="w-3 h-3 shrink-0" />
                              ) : (
                                <Lock className="w-2.5 h-2.5 shrink-0" />
                              )}
                              <span>{tier.requirementLabel}</span>
                            </p>
                          </div>
                        );
                      })}
                    </div>
                  </>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Personaliza tus insignias Modal */}
      <AnimatePresence>
        {showCustomizeModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowCustomizeModal(false)}
            className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 30, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-[var(--dc-border)] p-5 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="font-display font-bold text-lg">Personaliza tus insignias</h3>
                <button
                  onClick={() => setShowCustomizeModal(false)}
                  className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
              <p className="text-xs text-[var(--dc-text-secondary)]">
                Elige qué insignias desbloqueadas quieres mostrar en la barra de tu perfil.
              </p>

              <div className="space-y-2 max-h-72 overflow-y-auto">
                {BADGE_DEFINITIONS.map((b) => {
                  const unlocked = isBadgeUnlocked(b.id, user);
                  const equipped = user.equippedBadgeIds.includes(b.id);
                  const tierInfo = getActiveBadgeTierInfo(b.id, user);
                  return (
                    <button
                      key={b.id}
                      disabled={!unlocked}
                      onClick={() => toggleEquippedBadge(b.id)}
                      className={`w-full p-3 rounded-2xl border flex items-center justify-between gap-3 transition-colors ${
                        unlocked
                          ? 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border-[var(--dc-border)] cursor-pointer'
                          : 'bg-[var(--dc-bg-card)]/40 border-[var(--dc-border)]/50 opacity-50 cursor-not-allowed'
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="w-9 h-9 rounded-xl bg-[var(--dc-bg-elevated)] flex items-center justify-center shrink-0">
                          <BadgeArtwork badgeId={b.id} unlocked={unlocked} user={user} size="sm" />
                        </div>
                        <div className="text-left min-w-0">
                          <p className="text-sm font-bold text-[var(--dc-text-primary)] truncate">
                            {b.shortTitle}
                          </p>
                          <p className="text-[11px] text-[var(--dc-text-muted)]">
                            {unlocked
                              ? b.tiers.length > 1 && tierInfo.tier
                                ? `Desbloqueada · ${tierInfo.tier.name}`
                                : 'Desbloqueada'
                              : 'Bloqueada'}
                          </p>
                        </div>
                      </div>

                      <span
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          equipped && unlocked
                            ? 'bg-[var(--dc-blurple)] border-[var(--dc-accent-mint)] text-white'
                            : 'border-[var(--dc-text-muted)]/50'
                        }`}
                      >
                        {equipped && unlocked && <Check className="w-3.5 h-3.5" />}
                      </span>
                    </button>
                  );
                })}
              </div>

              <button
                onClick={() => setShowCustomizeModal(false)}
                className="w-full h-11 rounded-full dc-btn-primary text-sm font-bold cursor-pointer"
              >
                Guardar selección
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
