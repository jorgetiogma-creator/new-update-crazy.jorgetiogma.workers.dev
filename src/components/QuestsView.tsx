import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BadgeCheck,
  CheckCircle2,
  Clock,
  MoreHorizontal,
  Palette,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import { Quest, ThemeMode, UserProfile } from '../types/discord';
import {
  GENERATED_ASSETS,
  LaurelQuestIcon,
  NitroWheelIcon,
  OrbsCrystalIcon,
  PrimordialAppIcon,
  SafeImage,
} from './DiscordArt';

interface QuestsViewProps {
  user: UserProfile;
  quests: Quest[];
  theme: ThemeMode;
  onBack: () => void;
  onClaimQuest: (questId: string) => void;
  onApplyPurpleTheme: () => void;
  onOpenNitro: () => void;
  onJoinDuneServer: () => void;
}

const QuestBannerArt: React.FC<{ quest: Quest }> = ({ quest }) => {
  const { artVariant: variant } = quest;
  if (variant === 'dune') {
    return (
      <div className="h-28 w-full relative overflow-hidden bg-[#2b2620]">
        <img
          src={GENERATED_ASSETS.duneBanner}
          alt="Dune Part Three"
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-transparent to-transparent" />
        <div className="absolute left-4 bottom-2.5 text-amber-100 tracking-[0.36em] font-display text-xl font-light">
          DUNE
          <div className="text-[7px] tracking-[0.5em] text-amber-200/80 mt-0.5 pl-0.5">
            PART THREE
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'badges') {
    return (
      <div className="h-28 w-full relative overflow-hidden bg-[#141a29]">
        <SafeImage
          src={GENERATED_ASSETS.questBadgesBanner}
          alt="Misión Badges 2.0"
          fallbackGradient="from-[#141a29] via-[#1b243b] to-[#111520]"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
        <div className="absolute left-4 bottom-2.5 flex items-center gap-2 z-10">
          <PrimordialAppIcon className="w-6 h-6 rounded-lg" />
          <span className="font-display font-bold text-lg text-white tracking-tight">
            Primordial Badges 2.0
          </span>
        </div>
      </div>
    );
  }

  if (variant === 'ad') {
    const [c1, c2] = quest.bannerGradient || ['#5865f2', '#1a1c22'];
    return (
      <div
        className="h-28 w-full relative overflow-hidden"
        style={{
          background: `linear-gradient(125deg, ${c1} 0%, ${c2} 85%)`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />

        <div className="absolute top-2.5 left-4 right-4 flex items-center justify-between text-[11px] font-medium text-white/85">
          <span>{quest.category || 'Anuncio'}</span>
          {quest.isLimitedTime && (
            <span className="inline-flex items-center gap-1 text-amber-300">
              <Clock className="w-3 h-3" />
              <span>Hasta 4 dic.</span>
            </span>
          )}
        </div>

        <div className="absolute left-4 right-4 bottom-2.5 z-10">
          <p className="font-display font-bold text-lg tracking-tight text-white leading-none">
            {quest.adBrand || quest.sponsor}
          </p>
          {quest.adTagline && (
            <p className="text-[12px] text-white/80 mt-1 truncate">{quest.adTagline}</p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="h-28 w-full relative overflow-hidden bg-[#1a1f24]">
      <SafeImage
        src={GENERATED_ASSETS.questExterminautsBanner}
        alt="Misión Exterminauts"
        fallbackGradient="from-[#1b2b2c] via-[#2b3e40] to-[#1a1f24]"
        className="w-full h-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/20 to-transparent" />
      <div className="absolute left-4 bottom-2.5 flex items-center gap-2 z-10">
        <span className="w-6 h-6 rounded-md bg-red-600/85 flex items-center justify-center text-white text-xs font-bold">
          ☢
        </span>
        <span className="font-display font-bold tracking-wider text-white text-base">
          EXTERMINAUTS
        </span>
      </div>
    </div>
  );
};

export const QuestsView: React.FC<QuestsViewProps> = ({
  user,
  quests,
  theme,
  onBack,
  onClaimQuest,
  onApplyPurpleTheme,
  onOpenNitro,
  onJoinDuneServer,
}) => {
  const [filterMode, setFilterMode] = useState<'all' | 'dec4' | 'pending' | 'claimed'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilterMenu, setShowFilterMenu] = useState(false);
  const [activeVideoQuest, setActiveVideoQuest] = useState<Quest | null>(null);
  const [watchProgress, setWatchProgress] = useState(0);
  const [videoDurationSec, setVideoDurationSec] = useState(0);
  const [videoCurrentSec, setVideoCurrentSec] = useState(0);
  const [showThemePreview, setShowThemePreview] = useState(false);

  const formatVideoTime = (seconds: number) => {
    const clean = Math.max(0, Math.floor(seconds));
    const mins = Math.floor(clean / 60);
    const secs = clean % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  useEffect(() => {
    if (!activeVideoQuest) return;
    setWatchProgress(0);
    setVideoDurationSec(0);
    setVideoCurrentSec(0);
  }, [activeVideoQuest]);

  const dec4Quests = quests.filter((q) => q.isLimitedTime);
  const pendingOrbsTotal = quests
    .filter((q) => !q.claimed)
    .reduce((acc, q) => acc + q.rewardOrbs, 0);

  const filteredQuests = quests.filter((q) => {
    if (filterMode === 'dec4' && !q.isLimitedTime) return false;
    if (filterMode === 'pending' && q.claimed) return false;
    if (filterMode === 'claimed' && !q.claimed) return false;
    const qLower = searchQuery.trim().toLowerCase();
    if (qLower) {
      return (
        q.title.toLowerCase().includes(qLower) ||
        q.sponsor.toLowerCase().includes(qLower) ||
        (q.adBrand || '').toLowerCase().includes(qLower) ||
        (q.category || '').toLowerCase().includes(qLower)
      );
    }
    return true;
  });

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--dc-bg-chat)] text-[var(--dc-text-primary)] overflow-hidden">
      <header className="h-14 px-3 md:px-5 flex items-center justify-between gap-2 bg-[var(--dc-bg-chat)] border-b border-[var(--dc-border)] shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBack}
            aria-label="Volver"
            className="w-9 h-9 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <LaurelQuestIcon className="w-5 h-5 text-[var(--dc-text-primary)] ml-0.5" />
          <h1 className="font-display font-bold text-[18px]">Misiones</h1>
        </div>

        <div className="flex items-center gap-2 relative">
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--dc-bg-card)] border border-[var(--dc-border)] text-[var(--dc-text-primary)] text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap">
            <OrbsCrystalIcon className="w-4 h-4 shrink-0" />
            <span>{user.orbs.toLocaleString('es-ES')}</span>
          </div>
          <button
            onClick={() => setShowFilterMenu((s) => !s)}
            aria-label="Filtrar misiones"
            className="w-9 h-9 rounded-xl dc-btn-secondary flex items-center justify-center cursor-pointer"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>

          {showFilterMenu && (
            <div className="absolute right-0 top-11 w-52 bg-[var(--dc-bg-sheet)] border border-[var(--dc-border)] rounded-2xl p-1.5 shadow-xl z-30">
              {(
                [
                  { id: 'all', label: `Todas (${quests.length})` },
                  { id: 'dec4', label: `Tiempo limitado · 4 dic. (${dec4Quests.length})` },
                  { id: 'pending', label: 'Disponibles' },
                  { id: 'claimed', label: 'Completadas' },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  onClick={() => {
                    setFilterMode(f.id);
                    setShowFilterMenu(false);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold cursor-pointer ${
                    filterMode === f.id
                      ? 'dc-btn-primary'
                      : 'text-[var(--dc-text-secondary)] hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
          )}
        </div>
      </header>

      <div className="flex-1 overflow-y-auto pb-12">
        <div className="max-w-xl mx-auto px-3.5 pt-4 space-y-4">
          {/* Clean Summary + Theme Switch */}
          <div className="flex items-center justify-between gap-2 px-1">
            <div>
              <h2 className="font-display font-bold text-[16px] text-[var(--dc-text-primary)]">
                Misiones activas
              </h2>
              <p className="text-xs text-[var(--dc-text-muted)] tabular-nums">
                {pendingOrbsTotal.toLocaleString('es-ES')} Orbs disponibles por reclamar
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowThemePreview(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-xs font-semibold text-[var(--dc-text-secondary)] hover:text-[var(--dc-text-primary)] cursor-pointer shrink-0"
            >
              <Palette className="w-3.5 h-3.5" />
              <span>{theme === 'purple' ? 'Tema Morado' : 'Tema'}</span>
            </button>
          </div>

          {/* Simple Filter Tabs & Search */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {(
                [
                  { id: 'all', label: `Todas (${quests.length})` },
                  { id: 'dec4', label: `4 de diciembre (${dec4Quests.length})` },
                  { id: 'pending', label: 'Disponibles' },
                  { id: 'claimed', label: 'Completadas' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setFilterMode(tab.id)}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    filterMode === tab.id
                      ? 'bg-[var(--dc-blurple)] text-white'
                      : 'bg-[var(--dc-bg-card)] text-[var(--dc-text-secondary)] hover:text-[var(--dc-text-primary)] border border-[var(--dc-border)]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <div className="relative">
              <Search className="w-4 h-4 text-[var(--dc-text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Buscar misión..."
                className="w-full h-10 pl-10 pr-9 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] text-xs sm:text-sm text-[var(--dc-text-primary)] placeholder:text-[var(--dc-text-muted)] focus:outline-none focus:border-[var(--dc-blurple)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Limpiar búsqueda"
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[var(--dc-text-muted)] hover:text-[var(--dc-text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {filteredQuests.length === 0 && (
            <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-8 text-center text-sm text-[var(--dc-text-secondary)]">
              No hay misiones que coincidan con este filtro.
            </div>
          )}

          {filteredQuests.map((quest) => (
            <article
              key={quest.id}
              className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] overflow-hidden"
            >
              <QuestBannerArt quest={quest} />

              <div className="p-3.5 space-y-3">
                <div className="flex items-center justify-between text-[12px] text-[var(--dc-text-secondary)]">
                  <span className="inline-flex items-center gap-1.5">
                    <span>Promocionado por</span>
                    <BadgeCheck className="w-4 h-4 text-[#23a55a]" />
                    <strong className="font-semibold text-[var(--dc-text-primary)]">
                      {quest.sponsor}
                    </strong>
                  </span>
                  <span className="text-[var(--dc-text-muted)] tabular-nums">{quest.endsAt}</span>
                </div>

                <div className="flex items-center gap-3.5">
                  <div className="w-16 h-16 rounded-xl bg-[var(--dc-bg-input)] border border-[var(--dc-border)] flex items-center justify-center shrink-0">
                    <OrbsCrystalIcon colored className="w-10 h-10" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-[var(--dc-text-muted)] truncate">
                      {quest.title}
                    </p>
                    <p className="font-display font-bold text-[15.5px] text-[var(--dc-text-primary)] flex items-center gap-1.5 mt-0.5 tabular-nums">
                      <span>Consigue</span>
                      <OrbsCrystalIcon className="w-4 h-4" />
                      <span>{quest.rewardOrbs} Orbs</span>
                    </p>

                    <div className="flex items-center gap-2 mt-1 text-xs">
                      <button
                        type="button"
                        onClick={onOpenNitro}
                        className="inline-flex items-center gap-1 text-[var(--dc-text-secondary)] hover:text-[var(--dc-text-primary)] font-medium cursor-pointer"
                      >
                        <NitroWheelIcon className="w-3.5 h-3.5" />
                        <span>{quest.nitroMultiplier}</span>
                      </button>
                    </div>

                    <p className="text-[12.5px] text-[var(--dc-text-secondary)] mt-1">
                      {quest.description}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2 pt-1">
                  <button
                    onClick={
                      quest.id === 'q-dune'
                        ? onJoinDuneServer
                        : () => setActiveVideoQuest(quest)
                    }
                    className="flex-1 h-10 rounded-full dc-btn-secondary text-[13px] font-semibold px-3 truncate cursor-pointer"
                  >
                    {quest.secondaryLabel}
                  </button>

                  <button
                    onClick={() => !quest.claimed && setActiveVideoQuest(quest)}
                    disabled={quest.claimed}
                    className={`flex-1 h-10 rounded-full text-[13px] font-bold px-3 flex items-center justify-center gap-1.5 whitespace-nowrap ${
                      quest.claimed
                        ? 'bg-[#23a55a]/15 text-[#23a55a] border border-[#23a55a]/35 cursor-default'
                        : 'dc-btn-primary cursor-pointer'
                    }`}
                  >
                    {quest.claimed ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        <span>Reclamado</span>
                      </>
                    ) : (
                      <span>{quest.ctaLabel}</span>
                    )}
                  </button>

                  <button
                    onClick={() => setActiveVideoQuest(quest)}
                    aria-label="Más opciones"
                    className="w-10 h-10 rounded-full dc-btn-icon flex items-center justify-center shrink-0 cursor-pointer"
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {showThemePreview && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[var(--dc-bg-sheet)] border border-[var(--dc-border)] p-5 space-y-4 shadow-2xl">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <PrimordialAppIcon className="w-8 h-8 rounded-xl" />
                <h3 className="font-display font-bold text-lg text-[var(--dc-text-primary)]">
                  Tema de la aplicación
                </h3>
              </div>
              <button
                onClick={() => setShowThemePreview(false)}
                className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm text-[var(--dc-text-secondary)] leading-relaxed">
              Alterna entre el modo oscuro estándar y el tema Primordial Morado cuando quieras.
            </p>
            <div className="flex gap-2.5 pt-1">
              <button
                onClick={() => setShowThemePreview(false)}
                className="flex-1 h-10 rounded-full dc-btn-secondary text-sm font-semibold cursor-pointer"
              >
                Cerrar
              </button>
              <button
                onClick={() => {
                  onApplyPurpleTheme();
                  setShowThemePreview(false);
                }}
                className="flex-1 h-10 rounded-full dc-btn-primary text-sm font-bold cursor-pointer"
              >
                {theme === 'purple' ? 'Volver a Onyx' : 'Aplicar tema Morado'}
              </button>
            </div>
          </div>
        </div>
      )}

      {activeVideoQuest && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-lg rounded-2xl bg-[var(--dc-bg-sheet)] border border-[var(--dc-border)] overflow-hidden shadow-2xl">
            <div className="relative bg-black">
              <video
                key={activeVideoQuest.id}
                src={activeVideoQuest.videoUrl || '/assets/videos/chat_promo.mp4'}
                controls
                autoPlay
                playsInline
                preload="metadata"
                onLoadedMetadata={(e) => {
                  const dur = e.currentTarget.duration;
                  if (Number.isFinite(dur) && dur > 0) {
                    setVideoDurationSec(dur);
                  }
                }}
                onTimeUpdate={(e) => {
                  const vid = e.currentTarget;
                  if (Number.isFinite(vid.duration) && vid.duration > 0) {
                    setVideoDurationSec(vid.duration);
                    setVideoCurrentSec(vid.currentTime);
                    const pct = Math.min(100, Math.round((vid.currentTime / vid.duration) * 100));
                    setWatchProgress((prev) => Math.max(prev, pct));
                  }
                }}
                onEnded={() => {
                  setWatchProgress(100);
                  if (videoDurationSec > 0) setVideoCurrentSec(videoDurationSec);
                }}
                className="w-full max-h-64 object-contain bg-black"
              />
              <button
                type="button"
                onClick={() => setActiveVideoQuest(null)}
                aria-label="Cerrar vídeo de misión"
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/70 hover:bg-black/90 border border-white/20 text-white flex items-center justify-center cursor-pointer z-20"
              >
                <X className="w-4 h-4" />
              </button>
              {videoDurationSec > 0 && (
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-black/75 border border-white/15 text-[11px] font-bold text-white tabular-nums pointer-events-none">
                  {formatVideoTime(videoCurrentSec)} / {formatVideoTime(videoDurationSec)}
                </span>
              )}
            </div>

            <div className="p-5 space-y-4">
              <div>
                <p className="text-xs font-semibold text-[var(--dc-text-muted)] uppercase">
                  {activeVideoQuest.title}
                </p>
                <h4 className="font-display font-bold text-lg text-[var(--dc-text-primary)] mt-0.5">
                  Tráiler oficial de la misión
                </h4>
              </div>

              <div>
                <div className="flex justify-between text-xs text-[var(--dc-text-secondary)] mb-1.5 tabular-nums">
                  <span>Progreso del vídeo</span>
                  <span>
                    {watchProgress}%
                    {videoDurationSec > 0 ? ` · ${formatVideoTime(videoDurationSec)}` : ''}
                  </span>
                </div>
                <div className="w-full h-2 rounded-full bg-black/25 dark:bg-black/45 overflow-hidden">
                  <div
                    className="h-full bg-[var(--dc-blurple)] transition-all duration-150"
                    style={{ width: `${watchProgress}%` }}
                  />
                </div>
              </div>

              <button
                type="button"
                disabled={watchProgress < 100 || activeVideoQuest.claimed}
                onClick={() => {
                  onClaimQuest(activeVideoQuest.id);
                  setActiveVideoQuest(null);
                }}
                className={`w-full h-11 rounded-full font-bold text-sm flex items-center justify-center gap-2 ${
                  watchProgress >= 100 && !activeVideoQuest.claimed
                    ? 'dc-btn-success cursor-pointer'
                    : 'bg-[var(--dc-bg-card)] text-[var(--dc-text-muted)] border border-[var(--dc-border)] cursor-not-allowed'
                }`}
              >
                <OrbsCrystalIcon className="w-4 h-4" />
                <span>
                  {activeVideoQuest.claimed
                    ? 'Misión ya reclamada'
                    : watchProgress >= 100
                    ? `Reclamar +${activeVideoQuest.rewardOrbs} Orbs`
                    : 'Mira el vídeo completo para reclamar...'}
                </span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
