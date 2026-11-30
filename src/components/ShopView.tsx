import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Check,
  Crown,
  Eye,
  Gift,
  Heart,
  Lock,
  RotateCcw,
  Search,
  Store,
  X,
} from 'lucide-react';
import {
  DecorationId,
  DirectMessageThread,
  ShopBundle,
  UserProfile,
} from '../types/discord';
import {
  OrbsCrystalIcon,
  ProfileEffectAnimationOverlay,
  UPLOADED_FRAME_MAP,
  UserAvatar,
} from './DiscordArt';

interface ShopViewProps {
  user: UserProfile;
  bundles: ShopBundle[];
  dms: DirectMessageThread[];
  wishlistIds: string[];
  ownedBundleIds: string[];
  selectedBundle: ShopBundle | null;
  onSelectBundle: (bundle: ShopBundle | null) => void;
  onToggleWishlist: (bundleId: string) => void;
  onBuyBundle: (bundle: ShopBundle, useOrbs: boolean) => void;
  onEquipBundle: (bundle: ShopBundle) => void;
  onGiftBundle: (bundle: ShopBundle, recipientId: string, recipientName: string) => void;
  onBack: () => void;
  isOwner?: boolean;
  onOpenOwnerPanel?: () => void;
}

const getAccessoryMeta = (bundle: ShopBundle) => {
  const decoId = (bundle.items.find((i) => i.decorationId)?.decorationId ||
    bundle.items.find((i) => i.profileFrameId)?.profileFrameId ||
    'frame-eclipse') as DecorationId;
  if (decoId && UPLOADED_FRAME_MAP[decoId]) {
    return { decoId, ...UPLOADED_FRAME_MAP[decoId] };
  }
  if (decoId === 'tenazas-ente') {
    return {
      decoId,
      url: '',
      label: bundle.shortTitle || bundle.title,
      accent: '#9f283b',
      glow: 'rgba(159, 40, 59, 0.55)',
      animClass: '',
      sparkle: '#e87a8c',
    };
  }
  return {
    decoId,
    url: '/assets/frames/frame_1.png',
    label: bundle.shortTitle || bundle.title,
    accent: '#5865F2',
    glow: 'rgba(88, 101, 242, 0.35)',
    animClass: 'anim-acc-float-glow',
    sparkle: '#e4e4e7',
  };
};

const AccessoryCardStage: React.FC<{
  bundle: ShopBundle;
  user: UserProfile;
  activeSwatch?: string;
}> = ({ bundle, user, activeSwatch }) => {
  const meta = getAccessoryMeta(bundle);
  const accent = activeSwatch || meta.accent;
  const shopPreviewAvatar = user.avatar === 'dev' ? 'discord-blurple' : user.avatar || 'discord-blurple';
  const bundleEffect = bundle.items.find((i) => i.profileEffectId)?.profileEffectId;

  return (
    <div className="relative w-full aspect-[4/3] overflow-hidden bg-[var(--dc-bg-input)] flex items-center justify-center">
      {bundleEffect === 'vortice-sombra' && (
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle at 50% 50%, rgba(147, 51, 234, 0.34) 0%, rgba(59, 7, 100, 0.22) 48%, transparent 78%)',
          }}
        />
      )}
      <div className="relative z-10 flex items-center justify-center transition-transform duration-200 group-hover:scale-105">
        <UserAvatar
          avatar={shopPreviewAvatar}
          customAvatarUrl={user.customAvatarUrl}
          decoration={meta.decoId}
          decorationAccent={accent}
          size="xl"
          showStatus={false}
        />
      </div>
    </div>
  );
};

const ProfileAccessoryShowcase: React.FC<{
  decoId: DecorationId;
  bundle: ShopBundle;
  user: UserProfile;
  accentColor?: string;
  previewKey?: number;
}> = ({ decoId, bundle, user, accentColor, previewKey = 1 }) => {
  const meta = getAccessoryMeta(bundle);
  const accent = accentColor || meta.accent;
  const showcaseAvatar = user.avatar === 'dev' ? 'discord-blurple' : user.avatar || 'discord-blurple';
  const effectId = bundle.items.find((i) => i.profileEffectId)?.profileEffectId;

  return (
    <div className="my-3 mx-auto w-[300px] rounded-2xl border border-[var(--dc-border)] bg-[var(--dc-bg-card)] overflow-hidden relative">
      {effectId && effectId !== 'none' && (
        <ProfileEffectAnimationOverlay effect={effectId} playKey={previewKey} />
      )}
      <div
        className="h-20 w-full relative z-10"
        style={{ backgroundColor: user.bannerColor || '#5865F2' }}
      >
        {user.bannerImage && (
          <img
            src={user.bannerImage}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        )}
      </div>

      <div className="px-4 pb-4 -mt-9 relative z-10">
        <div className="inline-block p-1 rounded-full bg-[var(--dc-bg-card)]">
          <UserAvatar
            avatar={showcaseAvatar}
            customAvatarUrl={user.customAvatarUrl}
            decoration={decoId}
            decorationAccent={accent}
            size="xl"
            showStatus={false}
          />
        </div>
        <p className="font-display font-bold text-base text-[var(--dc-text-primary)] mt-2.5">
          {user.displayName}
        </p>
        <p className="text-xs text-[var(--dc-text-muted)]">@{user.username}</p>
      </div>
    </div>
  );
};

const SHOP_GRID_VARIANTS = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.02,
    },
  },
};

const SHOP_CARD_VARIANTS = {
  hidden: { opacity: 0, y: 18, scale: 0.94 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      type: 'spring' as const,
      stiffness: 380,
      damping: 26,
      mass: 0.85,
    },
  },
};

const AccessoryBundleCard: React.FC<{
  bundle: ShopBundle;
  user: UserProfile;
  wishlisted: boolean;
  owned: boolean;
  onSelect: (activeSwatch?: string) => void;
  onToggleWishlist: (e: React.MouseEvent) => void;
}> = ({ bundle, user, wishlisted, owned, onSelect, onToggleWishlist }) => {
  const [selectedSwatch, setSelectedSwatch] = useState<string | undefined>(
    bundle.colorSwatches?.[0]
  );

  return (
    <motion.div
      variants={SHOP_CARD_VARIANTS}
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.98 }}
      onClick={() => onSelect(selectedSwatch)}
      className="group rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] hover:border-white/25 overflow-hidden relative cursor-pointer transition-colors flex flex-col"
    >
      <button
        type="button"
        onClick={onToggleWishlist}
        aria-label="Añadir a lista de deseos"
        className="absolute top-2.5 right-2.5 w-8 h-8 rounded-full bg-black/55 hover:bg-black/75 border border-white/15 flex items-center justify-center z-20 cursor-pointer"
      >
        <Heart
          className={`w-4 h-4 ${
            wishlisted ? 'text-pink-500 fill-pink-500' : 'text-white/85'
          }`}
        />
      </button>

      <AccessoryCardStage bundle={bundle} user={user} activeSwatch={selectedSwatch} />

      <div className="px-3.5 py-3 flex-1 flex flex-col justify-between gap-2 border-t border-[var(--dc-border)]">
        <div>
          <p className="text-[11px] text-[var(--dc-text-muted)] truncate">
            {bundle.items.some((i) => i.profileEffectId)
              ? 'Accesorio + Efecto de perfil'
              : 'Accesorio de perfil'}
          </p>
          <h3 className="font-display font-bold text-[14px] text-[var(--dc-text-primary)] truncate leading-snug mt-0.5">
            {bundle.shortTitle || bundle.title}
          </h3>
        </div>

        <div className="flex items-center justify-between gap-2 pt-0.5">
          {owned ? (
            <span className="inline-flex items-center gap-1 text-[12px] font-semibold text-[#23a55a] tabular-nums">
              <Check className="w-3.5 h-3.5 shrink-0" />
              <span>En propiedad</span>
            </span>
          ) : (
            <span className="inline-flex items-center gap-1.5 text-[13px] font-bold text-[var(--dc-text-primary)] tabular-nums">
              <OrbsCrystalIcon className="w-3.5 h-3.5 shrink-0" />
              <span>{bundle.priceOrbs.toLocaleString('es-ES')}</span>
            </span>
          )}

          {bundle.colorSwatches && bundle.colorSwatches.length > 0 ? (
            <div
              onClick={(e) => e.stopPropagation()}
              className="flex items-center gap-1.5 shrink-0"
            >
              {bundle.colorSwatches.slice(0, 4).map((hex) => (
                <button
                  key={hex}
                  type="button"
                  onClick={() => setSelectedSwatch(hex)}
                  aria-label={`Color ${hex}`}
                  style={{ backgroundColor: hex }}
                  className={`w-3.5 h-3.5 rounded-full border cursor-pointer ${
                    selectedSwatch === hex
                      ? 'border-white scale-115'
                      : 'border-black/60 opacity-75 hover:opacity-100'
                  }`}
                />
              ))}
            </div>
          ) : (
            <span className="text-[11px] font-medium text-[var(--dc-text-muted)] tabular-nums">
              {bundle.priceUsd}
            </span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export const ShopView: React.FC<ShopViewProps> = ({
  user,
  bundles,
  dms,
  wishlistIds,
  ownedBundleIds,
  selectedBundle,
  onSelectBundle,
  onToggleWishlist,
  onBuyBundle,
  onEquipBundle,
  onGiftBundle,
  onBack,
  isOwner = false,
  onOpenOwnerPanel,
}) => {
  const [modalSwatch, setModalSwatch] = useState<string | undefined>(undefined);
  const [filterMode, setFilterMode] = useState<'all' | 'owned' | 'available' | 'wishlist'>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [giftSentToast, setGiftSentToast] = useState<string | null>(null);
  const [justBoughtId, setJustBoughtId] = useState<string | null>(null);
  const [showGiftModal, setShowGiftModal] = useState(false);
  const [previewKey, setPreviewKey] = useState(1);
  const boughtTimerRef = useRef<number | null>(null);
  const giftTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
      if (giftTimerRef.current !== null) window.clearTimeout(giftTimerRef.current);
    };
  }, []);

  const openBundleModal = (bundle: ShopBundle, swatch?: string) => {
    setModalSwatch(swatch ?? bundle.colorSwatches?.[0]);
    setPreviewKey((k) => k + 1);
    onSelectBundle(bundle);
  };

  const visibleBundles = bundles.filter((b) => {
    const owned = ownedBundleIds.includes(b.id);
    if (filterMode === 'owned' && !owned) return false;
    if (filterMode === 'available' && owned) return false;
    if (filterMode === 'wishlist' && !wishlistIds.includes(b.id)) return false;
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      if (
        !b.title.toLowerCase().includes(q) &&
        !b.shortTitle.toLowerCase().includes(q)
      ) {
        return false;
      }
    }
    return true;
  });

  const activeModalItem = selectedBundle ? selectedBundle.items[0] : null;
  const isSelectedOwned = selectedBundle ? ownedBundleIds.includes(selectedBundle.id) : false;
  const isSelectedWishlisted = selectedBundle ? wishlistIds.includes(selectedBundle.id) : false;

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--dc-bg-chat)] text-[var(--dc-text-primary)] relative overflow-hidden">
      {/* Header */}
      <header className="h-14 px-3 md:px-6 flex items-center justify-between gap-2 bg-[var(--dc-bg-chat)] border-b border-[var(--dc-border)] shrink-0">
        <div className="flex items-center gap-2">
          <button
            onClick={onBack}
            aria-label="Cerrar tienda"
            className="w-9 h-9 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
          <Store className="w-5 h-5 text-[var(--dc-text-secondary)] ml-0.5" />
          <h1 className="font-display font-bold text-[18px] text-[var(--dc-text-primary)]">
            Tienda
          </h1>
        </div>

        <div className="flex items-center gap-2">
          {isOwner && onOpenOwnerPanel && (
            <button
              type="button"
              onClick={onOpenOwnerPanel}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full dc-btn-primary text-xs font-bold cursor-pointer shrink-0"
            >
              <Crown className="w-3.5 h-3.5" />
              <span>Owner</span>
            </button>
          )}
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[var(--dc-bg-card)] border border-[var(--dc-border)] text-[var(--dc-text-primary)] text-xs sm:text-sm font-bold tabular-nums whitespace-nowrap">
            <OrbsCrystalIcon className="w-4 h-4 shrink-0" />
            <span>{user.orbs.toLocaleString('es-ES')}</span>
          </div>

          <button
            onClick={() => setFilterMode((m) => (m === 'wishlist' ? 'all' : 'wishlist'))}
            aria-label="Lista de deseos"
            className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
              filterMode === 'wishlist'
                ? 'bg-pink-500 text-white'
                : 'dc-btn-icon'
            }`}
          >
            <Heart className={`w-4 h-4 ${filterMode === 'wishlist' ? 'fill-white text-white' : ''}`} />
          </button>
        </div>
      </header>

      {/* Filter & Search Bar */}
      <div className="px-3 md:px-6 py-3 border-b border-[var(--dc-border)] bg-[var(--dc-bg-sidebar)] shrink-0">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
            {[
              { id: 'all' as const, label: `Todos (${bundles.length})` },
              { id: 'available' as const, label: 'Disponibles' },
              { id: 'owned' as const, label: 'En propiedad' },
              { id: 'wishlist' as const, label: 'Favoritos' },
            ].map((tab) => {
              const active = filterMode === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setFilterMode(tab.id)}
                  className={`h-9 px-3.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[var(--dc-blurple)] text-white'
                      : 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] text-[var(--dc-text-secondary)] border border-[var(--dc-border)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div className="relative sm:w-64">
            <Search className="w-4 h-4 text-[var(--dc-text-muted)] absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Buscar accesorio..."
              className="w-full h-9 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] pl-9 pr-3 text-xs text-[var(--dc-text-primary)] placeholder:text-[var(--dc-text-muted)] focus:outline-none focus:border-[var(--dc-blurple)]"
            />
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-y-auto pb-16">
        <div className="max-w-5xl mx-auto px-4 pt-5 space-y-4">
          {visibleBundles.length === 0 ? (
            <motion.div
              key={`shop-empty-${filterMode}-${searchQuery.trim().toLowerCase()}`}
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.22, ease: 'easeOut' }}
              className="text-center py-16 px-4 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)]"
            >
              <Heart className="w-9 h-9 text-[var(--dc-text-muted)] mx-auto mb-2" />
              <p className="text-[var(--dc-text-primary)] font-semibold">
                No hay artículos en esta categoría
              </p>
            </motion.div>
          ) : (
            <motion.div
              key={`shop-grid-${filterMode}-${searchQuery.trim().toLowerCase()}`}
              variants={SHOP_GRID_VARIANTS}
              initial="hidden"
              animate="visible"
              className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3.5"
            >
              {visibleBundles.map((b) => (
                <AccessoryBundleCard
                  key={b.id}
                  bundle={b}
                  user={user}
                  wishlisted={wishlistIds.includes(b.id)}
                  owned={ownedBundleIds.includes(b.id)}
                  onSelect={(swatch) => openBundleModal(b, swatch)}
                  onToggleWishlist={(e) => {
                    e.stopPropagation();
                    onToggleWishlist(b.id);
                  }}
                />
              ))}
            </motion.div>
          )}
        </div>
      </div>

      {/* Gift Toast Notification */}
      <AnimatePresence>
        {giftSentToast && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            className="fixed bottom-20 left-1/2 -translate-x-1/2 z-[70] px-4 py-2.5 rounded-full bg-[#23a55a] text-white text-xs font-bold shadow-xl whitespace-nowrap"
          >
            {giftSentToast}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Accessory Inspection Modal */}
      <AnimatePresence>
        {selectedBundle && activeModalItem && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={() => onSelectBundle(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-end md:items-center justify-center"
          >
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 32, opacity: 0 }}
              transition={{ duration: 0.18 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-[var(--dc-border)] p-5 pb-6 shadow-2xl max-h-[92vh] overflow-y-auto flex flex-col"
            >
              <div className="w-10 h-1 bg-white/20 rounded-full mx-auto mb-3 shrink-0" />

              <div className="flex items-center justify-between gap-2 shrink-0 mb-2">
                <span className="text-xs font-semibold text-[var(--dc-text-secondary)]">
                  {isSelectedOwned ? 'En tu inventario' : 'Vista previa'}
                </span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => {
                      if (isSelectedOwned) {
                        onEquipBundle(selectedBundle);
                      } else {
                        setPreviewKey((k) => k + 1);
                      }
                    }}
                    title="Vista previa"
                    className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                  >
                    {isSelectedOwned ? <Eye className="w-4 h-4" /> : <RotateCcw className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => onToggleWishlist(selectedBundle.id)}
                    aria-label="Favorito"
                    className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                  >
                    <Heart
                      className={`w-4 h-4 ${
                        isSelectedWishlisted ? 'text-pink-500 fill-pink-500' : 'text-[var(--dc-text-primary)]'
                      }`}
                    />
                  </button>
                </div>
              </div>

              <div key={`acc-${selectedBundle.id}-${previewKey}`}>
                <ProfileAccessoryShowcase
                  decoId={
                    (activeModalItem.decorationId ||
                      activeModalItem.profileFrameId ||
                      'frame-eclipse') as DecorationId
                  }
                  bundle={selectedBundle}
                  user={user}
                  accentColor={modalSwatch}
                  previewKey={previewKey}
                />
              </div>

              <div className="mt-2">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h2 className="font-display font-bold text-[20px] text-[var(--dc-text-primary)] leading-tight">
                      {selectedBundle.title}
                    </h2>
                    <p className="text-[13px] text-[var(--dc-text-muted)] mt-0.5">
                      {selectedBundle.items.length > 1
                        ? selectedBundle.items.map((i) => i.name).join(' + ')
                        : activeModalItem.name}
                    </p>
                  </div>
                  {selectedBundle.colorSwatches && selectedBundle.colorSwatches.length > 0 && (
                    <div className="flex items-center gap-1.5 pt-1">
                      {selectedBundle.colorSwatches.map((hex) => (
                        <button
                          key={hex}
                          type="button"
                          onClick={() => setModalSwatch(hex)}
                          aria-label={`Color ${hex}`}
                          style={{ backgroundColor: hex }}
                          className={`w-5 h-5 rounded-full border-2 cursor-pointer ${
                            modalSwatch === hex
                              ? 'border-white scale-110'
                              : 'border-black/60 opacity-75 hover:opacity-100'
                          }`}
                        />
                      ))}
                    </div>
                  )}
                </div>

                <div className="mt-3.5 px-3.5 py-2.5 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--dc-text-secondary)]">Precio</span>
                  <span className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--dc-text-primary)] tabular-nums">
                    <OrbsCrystalIcon className="w-4 h-4 shrink-0" />
                    <span>{selectedBundle.priceOrbs.toLocaleString('es-ES')} Orbs · {selectedBundle.priceUsd}</span>
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2.5">
                <div className="flex items-center gap-2.5">
                  {isSelectedOwned ? (
                    <button
                      onClick={() => {
                        onEquipBundle(selectedBundle);
                        onSelectBundle(null);
                      }}
                      className="flex-1 h-11 rounded-full dc-btn-success font-bold text-sm flex items-center justify-center gap-2 cursor-pointer whitespace-nowrap"
                    >
                      <Check className="w-4 h-4" />
                      <span>Equipar en tu perfil</span>
                    </button>
                  ) : user.orbs >= selectedBundle.priceOrbs ? (
                    <button
                      onClick={() => {
                        onBuyBundle(selectedBundle, true);
                        setJustBoughtId(selectedBundle.id);
                        if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
                        boughtTimerRef.current = window.setTimeout(() => setJustBoughtId(null), 1600);
                      }}
                      className="flex-1 h-11 rounded-full dc-btn-primary font-bold text-sm cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {justBoughtId === selectedBundle.id ? (
                        <Check className="w-4 h-4" />
                      ) : (
                        <OrbsCrystalIcon className="w-4 h-4 shrink-0" />
                      )}
                      <span>
                        Comprar ({selectedBundle.priceOrbs.toLocaleString('es-ES')})
                      </span>
                    </button>
                  ) : isOwner ? (
                    <button
                      onClick={() => {
                        onBuyBundle(selectedBundle, false);
                        setJustBoughtId(selectedBundle.id);
                        if (boughtTimerRef.current !== null) window.clearTimeout(boughtTimerRef.current);
                        boughtTimerRef.current = window.setTimeout(() => setJustBoughtId(null), 1600);
                      }}
                      className="flex-1 h-11 rounded-full dc-btn-primary font-bold text-sm cursor-pointer flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      <Crown className="w-4 h-4" />
                      <span>Obtener gratis (Owner)</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      disabled
                      className="flex-1 h-11 rounded-full bg-[var(--dc-bg-card)] border border-[var(--dc-border)] text-[var(--dc-text-muted)] font-bold text-[13px] cursor-not-allowed flex items-center justify-center gap-2 px-4 whitespace-nowrap"
                    >
                      <Lock className="w-4 h-4 shrink-0" />
                      <OrbsCrystalIcon className="w-3.5 h-3.5 shrink-0" />
                      <span className="truncate">
                        Faltan {(selectedBundle.priceOrbs - user.orbs).toLocaleString('es-ES')} Orbs
                      </span>
                    </button>
                  )}

                  <button
                    onClick={() => {
                      if (user.orbs < selectedBundle.priceOrbs) return;
                      setShowGiftModal(true);
                    }}
                    disabled={user.orbs < selectedBundle.priceOrbs}
                    aria-label="Regalar accesorio"
                    className={`w-11 h-11 rounded-2xl flex items-center justify-center shrink-0 ${
                      user.orbs >= selectedBundle.priceOrbs
                        ? 'dc-btn-primary cursor-pointer'
                        : 'bg-[var(--dc-bg-card)] border border-[var(--dc-border)] text-[var(--dc-text-muted)] cursor-not-allowed'
                    }`}
                  >
                    <Gift className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Gift Recipient Modal */}
      <AnimatePresence>
        {showGiftModal && selectedBundle && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowGiftModal(false)}
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-xs flex items-end md:items-center justify-center p-0 md:p-4"
          >
            <motion.div
              initial={{ y: 36, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 24, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-sm bg-[var(--dc-bg-sheet)] rounded-t-3xl md:rounded-3xl border border-[var(--dc-border)] p-5 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Gift className="w-5 h-5 text-[var(--dc-text-primary)]" />
                  <h3 className="font-display font-bold text-base text-[var(--dc-text-primary)]">
                    Enviar regalo
                  </h3>
                </div>
                <button
                  onClick={() => setShowGiftModal(false)}
                  className="w-8 h-8 rounded-full dc-btn-icon flex items-center justify-center cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="text-xs text-[var(--dc-text-secondary)]">
                Elige a un amigo para regalarle{' '}
                <strong className="text-[var(--dc-text-primary)]">{selectedBundle.title}</strong> (
                <OrbsCrystalIcon className="w-3.5 h-3.5 inline-block align-text-bottom mx-0.5" />
                {selectedBundle.priceOrbs} Orbs).
              </p>

              <div className="space-y-1.5 max-h-60 overflow-y-auto">
                {(() => {
                  const giftableFriends = dms.filter((d) => !d.isGroup && !d.isBot);
                  if (giftableFriends.length === 0) {
                    return (
                      <div className="p-4 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] text-center text-xs text-[var(--dc-text-muted)]">
                        No hay amigos disponibles en tus mensajes directos para enviar este regalo.
                      </div>
                    );
                  }
                  return giftableFriends.map((friend) => (
                    <button
                      key={friend.id}
                      onClick={() => {
                        onGiftBundle(selectedBundle, friend.id, friend.name);
                        setShowGiftModal(false);
                        setGiftSentToast(`¡Regalo enviado a ${friend.name}!`);
                        if (giftTimerRef.current !== null) window.clearTimeout(giftTimerRef.current);
                        giftTimerRef.current = window.setTimeout(() => setGiftSentToast(null), 2800);
                      }}
                      className="w-full p-2.5 rounded-2xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] flex items-center justify-between gap-3 cursor-pointer transition-colors"
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <UserAvatar
                          avatar={friend.avatar}
                          status={friend.status}
                          size="sm"
                          borderColor="var(--dc-bg-card)"
                        />
                        <span className="text-sm font-bold text-[var(--dc-text-primary)] truncate">
                          {friend.name}
                        </span>
                      </div>
                      <span className="px-3 py-1 rounded-full dc-btn-primary text-xs font-bold shrink-0">
                        Regalar
                      </span>
                    </button>
                  ));
                })()}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
