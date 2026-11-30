import React, { useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowUp, AtSign, Award, Bell, Camera, Check, CheckCheck, ChevronLeft, ChevronRight, Clapperboard, Clock, Compass, Crown, Gamepad2, Globe, Headphones, HeadphoneOff, HelpCircle, Info, Languages, Link2, LogOut, Mail, Maximize2, MessageSquare, MessageSquareMore, Mic, MicOff, Minimize2, Monitor, Music, Palette, PenTool, PhoneCall, PhoneOff, Plus, QrCode, Search, Settings, Share2, Shield, Smartphone, Sparkles, Store, Ticket, Trash2, Upload, User, UserCheck, UserPlus, Users, Video, VideoOff, Volume2, X } from 'lucide-react';
import {
  AppLanguage,
  AppPreferences,
  AvatarKey,
  CreateServerPayload,
  DirectMessageThread,
  FriendRequestItem,
  NotificationItem,
  PublicUserProfile,
  SentFriendRequestItem,
  Server,
  ServerRole,
  ServerTemplateId,
  ThemeMode,
  UserProfile,
  VoiceEntryEffectId,
  VoiceSession,
} from '../types/discord';
import { CURATED_PUBLIC_SERVERS } from '../data/discordData';
import {
  LaurelQuestIcon,
  NitroWheelIcon,
  OrbsCrystalIcon,
  PrimordialAppIcon,
  SafeImage,
  UserAvatar,
  VerifiedBadge,
} from './DiscordArt';
import { isVerifiedAccount } from '../utils/ownerAccess';
import { BoostGemIcon } from './ServerBoostView';
import { PWAInstallButton } from './PWAPrompts';
import {
  playSoundboardClip,
  playVoiceEntryEffect,
  SOUNDBOARD_CLIPS,
  SoundboardClipId,
  triggerHaptic,
  VOICE_ENTRY_EFFECTS,
} from '../utils/soundEffects';
import { APP_LANGUAGES, translateAppText, useTranslation } from '../utils/i18n';
import { getDisplayNameTextPresentation } from '../utils/displayNameStyle';

const AVATAR_DOMINANT_COLORS: Record<string, string> = {
  madara: '#7f1d1d',
  snuf: '#312e81',
  bumper: '#065f46',
  alex: '#1d4ed8',
  discrofy: '#5865F2',
  dev: '#0f766e',
  joawasa: '#9333ea',
  dragon: '#b91c1c',
  welcomer: '#047857',
  yourbot: '#4338ca',
  alirito: '#be185d',
  xjenx: '#0369a1',
  jorge: '#4f46e5',
  carioca: '#b45309',
  phibi: '#7c3aed',
  locke: '#334155',
  coffee: '#78350f',
};

const getAvatarBackdrop = (avatar: AvatarKey) =>
  AVATAR_DOMINANT_COLORS[avatar] || '#059669';

const PrimordialRowIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <PrimordialAppIcon className={`${className} rounded-md border border-white/10`} />
);

/* ---------------- EXACT SETTINGS VIEW (Screenshots 5 & 6) ---------------- */
export const SettingsView: React.FC<{
  user: UserProfile;
  theme: ThemeMode;
  appPreferences?: AppPreferences;
  isOwner?: boolean;
  ownedUiThemes?: Set<ThemeMode>;
  ownedVoiceEffects?: Set<VoiceEntryEffectId>;
  onChangeVoiceEffect?: (effectId: VoiceEntryEffectId) => void;
  onOpenOwnerPanel?: () => void;
  onUpdateAppPreferences?: (patch: Partial<AppPreferences>) => void;
  onChangeTheme: (t: ThemeMode) => void;
  onBack: () => void;
  onOpenNitro: () => void;
  onOpenShop: () => void;
  onOpenQuests: () => void;
  onOpenServerBoost: () => void;
  onOpenBadges: () => void;
  onLogout: () => void;
  onNotify?: (msg: string) => void;
}> = ({
  user,
  theme,
  appPreferences = {
    soundsEnabled: true,
    chatFontSize: 'standard',
    compactMode: false,
    simpleInterface: false,
    typingIndicatorEnabled: true,
    language: 'es',
    autoTranslateMessages: false,
  },
  isOwner = false,
  ownedUiThemes,
  ownedVoiceEffects,
  onChangeVoiceEffect,
  onOpenOwnerPanel,
  onUpdateAppPreferences,
  onChangeTheme,
  onBack,
  onOpenNitro,
  onOpenShop,
  onOpenQuests,
  onOpenServerBoost,
  onOpenBadges,
  onLogout,
  onNotify,
}) => {
  const { language, languageOption, t } = useTranslation();
  const [search, setSearch] = useState('');
  const [languageSearch, setLanguageSearch] = useState('');
  const [activeSubPanel, setActiveSubPanel] = useState<string | null>(null);
  const [pushNotifs, setPushNotifs] = useState(true);
  const typingIndicator = appPreferences.typingIndicatorEnabled;

  const q = search.trim().toLowerCase();

  const matches = (label: string, extraKeywords = '') =>
    !q || label.toLowerCase().includes(q) || extraKeywords.toLowerCase().includes(q);

  const accountRows = [
    { id: 'nitro', label: t('settings.row.getNitro'), keywords: 'nitro', icon: NitroWheelIcon, badge: t('settings.row.discount'), action: onOpenNitro },
    { id: 'cuenta', label: t('settings.row.account'), keywords: 'cuenta account', icon: User, action: () => setActiveSubPanel('Cuenta') },
    { id: 'contenido', label: t('settings.row.contentSocial'), keywords: 'social', icon: Users, action: () => setActiveSubPanel('Contenido y social') },
    { id: 'privacidad', label: t('settings.row.privacy'), keywords: 'privacidad privacy', icon: Shield, action: () => setActiveSubPanel('Datos y privacidad') },
    { id: 'familia', label: t('settings.row.family'), keywords: 'familia family', icon: Users, action: () => setActiveSubPanel('Centro familiar') },
    { id: 'dispositivos', label: t('settings.row.devices'), keywords: 'dispositivos devices', icon: Smartphone, action: () => setActiveSubPanel('Dispositivos') },
    { id: 'apps', label: t('settings.row.connections'), keywords: 'apps connections', icon: Link2, action: () => setActiveSubPanel('Aplicaciones conectadas') },
    { id: 'clips', label: t('settings.row.clips'), keywords: 'clips', icon: Clapperboard, action: () => setActiveSubPanel('Clips') },
    { id: 'qr', label: t('settings.row.qr'), keywords: 'qr', icon: QrCode, action: () => setActiveSubPanel('Escanear código QR') },
  ].filter((r) => matches(r.label, r.keywords));

  const billingRows = [
    { id: 'tienda', label: t('settings.row.shop'), keywords: 'tienda shop', icon: Store, action: onOpenShop },
    { id: 'misiones', label: t('settings.row.quests'), keywords: 'misiones quests', icon: LaurelQuestIcon, action: onOpenQuests },
    { id: 'insignias', label: t('settings.row.badges'), keywords: 'insignias badges', icon: Award, action: onOpenBadges },
    { id: 'mejora', label: t('settings.row.boost'), keywords: 'boost mejora', icon: BoostGemIcon, action: onOpenServerBoost },
  ].filter((r) => matches(r.label, r.keywords));

  const appRows = [
    { id: 'apariencia', label: t('settings.row.appearance'), keywords: 'apariencia theme tema appearance', icon: Palette, action: () => setActiveSubPanel('Apariencia') },
    {
      id: 'idioma',
      label: t('settings.row.language'),
      keywords: 'idioma idiomas language translation traduccion traducción español english',
      icon: Languages,
      action: () => {
        setLanguageSearch('');
        setActiveSubPanel('Idioma');
      },
    },
    { id: 'chat', label: t('settings.row.chat'), keywords: 'chat font fuente', icon: MessageSquare, action: () => setActiveSubPanel('Chat') },
    { id: 'escribiendo', label: t('settings.row.typing'), keywords: 'escritura typing', icon: MessageSquareMore, action: () => setActiveSubPanel('Indicador de escritura') },
    { id: 'navegador', label: t('settings.row.browser'), keywords: 'navegador browser', icon: Globe, action: () => setActiveSubPanel('Navegador web') },
    { id: 'notificaciones', label: t('settings.row.notifications'), keywords: 'notificaciones notifications', icon: Bell, action: () => setActiveSubPanel('Notificaciones') },
    { id: 'icono', label: t('settings.row.appIcon'), keywords: 'icono icon', icon: PrimordialRowIcon, action: () => setActiveSubPanel('Icono de la aplicación') },
    { id: 'avanzado', label: t('settings.row.advanced'), keywords: 'avanzado advanced', icon: Settings, action: () => setActiveSubPanel('Avanzado') },
  ].filter((r) => matches(r.label, r.keywords));

  const supportRows = [
    { id: 'soporte', label: t('settings.row.support'), keywords: 'soporte support', icon: HelpCircle, action: () => setActiveSubPanel('Soporte técnico') },
    {
      id: 'registros',
      label: t('settings.row.debugLogs'),
      keywords: 'debug logs registros',
      icon: Info,
      action: () => setActiveSubPanel('Registros de depuración'),
    },
    { id: 'agradecimientos', label: t('settings.row.acknowledgements'), keywords: 'agradecimientos', icon: Info, action: () => setActiveSubPanel('Agradecimientos') },
  ].filter((r) => matches(r.label, r.keywords));

  const getHeaderTitle = () => {
    if (!activeSubPanel) return t('settings.title');
    if (activeSubPanel === 'Idioma') return t('settings.languagePanelTitle');
    if (activeSubPanel === 'Apariencia') return t('settings.row.appearance');
    if (activeSubPanel === 'Cuenta') return t('settings.row.account');
    if (activeSubPanel === 'Chat') return t('settings.row.chat');
    if (activeSubPanel === 'Notificaciones') return t('settings.row.notifications');
    return activeSubPanel;
  };

  const langQuery = languageSearch.trim().toLowerCase();
  const filteredLanguages = APP_LANGUAGES.filter(
    (opt) =>
      !langQuery ||
      opt.nativeName.toLowerCase().includes(langQuery) ||
      opt.localizedName.toLowerCase().includes(langQuery) ||
      opt.region.toLowerCase().includes(langQuery) ||
      opt.id.toLowerCase().includes(langQuery)
  );

  const handleSelectLanguage = (nextLang: AppLanguage, nativeName: string) => {
    onUpdateAppPreferences?.({ language: nextLang });
    onNotify?.(`${translateAppText(nextLang, 'settings.languageChangedToast')} ${nativeName}`);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--dc-bg-sidebar)] text-[var(--dc-text-primary)] overflow-hidden">
      {/* Top Header */}
      <header className="h-14 px-4 flex items-center gap-3 bg-[var(--dc-bg-sidebar)] shrink-0">
        <button
          onClick={activeSubPanel ? () => setActiveSubPanel(null) : onBack}
          className="relative p-1.5 rounded-full hover:bg-black/5 dark:hover:bg-white/10 text-[var(--dc-text-primary)] cursor-pointer"
        >
          {activeSubPanel ? <ArrowLeft className="w-6 h-6" /> : <X className="w-6 h-6" />}
        </button>
        <h1 className="font-display font-bold text-[19px]">
          {getHeaderTitle()}
        </h1>
      </header>

      {activeSubPanel === 'Idioma' ? (
        <div className="flex-1 overflow-y-auto px-4 py-3 pb-10 max-w-xl mx-auto w-full space-y-4">
          <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-4 space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-10 h-10 rounded-xl bg-[var(--dc-blurple)]/20 text-[var(--dc-accent-mint)] flex items-center justify-center shrink-0">
                <Languages className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="font-display font-bold text-[16px] text-[var(--dc-text-primary)]">
                  {t('settings.languagePanelTitle')}
                </p>
                <p className="text-xs text-[var(--dc-text-muted)] mt-0.5 leading-relaxed">
                  {t('settings.languagePanelSubtitle')}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 bg-[var(--dc-bg-card)] border border-[var(--dc-border)] rounded-xl px-3 h-10">
              <Search className="w-4 h-4 text-[var(--dc-text-muted)] shrink-0" />
              <input
                type="text"
                value={languageSearch}
                onChange={(e) => setLanguageSearch(e.target.value)}
                placeholder={t('settings.languageSearch')}
                className="flex-1 bg-transparent text-sm text-[var(--dc-text-primary)] placeholder:text-[var(--dc-text-muted)] focus:outline-none"
              />
              {languageSearch && (
                <button
                  type="button"
                  onClick={() => setLanguageSearch('')}
                  className="text-[var(--dc-text-muted)] hover:text-[var(--dc-text-primary)] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {/* Quick Chat Translation Toggle */}
          <label className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-4 flex items-center justify-between gap-3 cursor-pointer">
            <div className="min-w-0">
              <p className="text-sm font-semibold text-[var(--dc-text-primary)]">
                {t('settings.languageAutoTranslate')}
              </p>
              <p className="text-xs text-[var(--dc-text-muted)] mt-0.5">
                {t('settings.languageAutoTranslateDesc')} ({languageOption.nativeName})
              </p>
            </div>
            <input
              type="checkbox"
              checked={Boolean(appPreferences.autoTranslateMessages)}
              onChange={(e) =>
                onUpdateAppPreferences?.({ autoTranslateMessages: e.target.checked })
              }
              className="w-5 h-5 accent-[var(--dc-blurple)] shrink-0"
            />
          </label>

          {/* Language List */}
          <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] divide-y divide-[var(--dc-border)] overflow-hidden">
            {filteredLanguages.map((opt) => {
              const selected = language === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleSelectLanguage(opt.id, opt.nativeName)}
                  className={`w-full px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer ${
                    selected
                      ? 'bg-[var(--dc-blurple)]/12 hover:bg-[var(--dc-blurple)]/18'
                      : 'hover:bg-black/5 dark:hover:bg-white/5'
                  }`}
                >
                  <div className="flex items-center gap-3.5 min-w-0 text-left">
                    <span className="text-2xl leading-none shrink-0" aria-hidden="true">
                      {opt.flag}
                    </span>
                    <div className="min-w-0">
                      <p className="text-[15px] font-bold text-[var(--dc-text-primary)] truncate">
                        {opt.nativeName}
                      </p>
                      <p className="text-xs text-[var(--dc-text-muted)] truncate">
                        {opt.localizedName} · {opt.region}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    {selected ? (
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--dc-blurple)] text-white text-[11px] font-bold">
                        <Check className="w-3.5 h-3.5" />
                        <span>{t('settings.languageActive')}</span>
                      </span>
                    ) : (
                      <span className="w-5 h-5 rounded-full border-2 border-[var(--dc-border)]" />
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setActiveSubPanel(null)}
            className="w-full h-11 rounded-full dc-btn-primary text-sm font-bold cursor-pointer"
          >
            {t('settings.done')}
          </button>
        </div>
      ) : activeSubPanel === 'Apariencia' ? (
        <div className="flex-1 overflow-y-auto px-4 py-3 max-w-xl mx-auto w-full space-y-5">
          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--dc-text-muted)]">
              {t('settings.row.appearance')}
            </p>
            <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-3 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {(
                [
                  { id: 'gray', label: 'Gris', swatch: '#525866', shop: false },
                  { id: 'emerald', label: 'Esmeralda', swatch: '#10b981', shop: false },
                  { id: 'onyx', label: t('theme.onyx'), swatch: '#0e0e11', shop: false },
                  { id: 'purple', label: t('theme.purple'), swatch: '#8b5cf6', shop: false },
                  { id: 'dark', label: t('theme.dark'), swatch: '#313338', shop: false },
                  { id: 'light', label: t('theme.light'), swatch: '#ffffff', shop: false },
                  { id: 'cyber', label: 'Cyber Neón', swatch: '#06b6d4', shop: true },
                  { id: 'crimson', label: 'Carmesí', swatch: '#e11d48', shop: true },
                ] as { id: ThemeMode; label: string; swatch: string; shop: boolean }[]
              ).map((tItem) => {
                const unlocked =
                  !tItem.shop ||
                  isOwner ||
                  (ownedUiThemes ? ownedUiThemes.has(tItem.id) : false);
                return (
                  <button
                    key={tItem.id}
                    onClick={() => {
                      if (!unlocked) {
                        onOpenShop();
                        return;
                      }
                      onChangeTheme(tItem.id);
                    }}
                    className={`p-3 rounded-xl border text-left transition-all cursor-pointer ${
                      theme === tItem.id
                        ? 'border-[var(--dc-accent-mint)] bg-[var(--dc-blurple)]/15'
                        : 'border-[var(--dc-border)] bg-[var(--dc-bg-card)]'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-2">
                      <div
                        className="w-8 h-8 rounded-full border border-black/15 dark:border-white/20 flex items-center justify-center"
                        style={{ backgroundColor: tItem.swatch }}
                      >
                        {theme === tItem.id && (
                          <Check
                            className={`w-4 h-4 ${tItem.id === 'light' ? 'text-black' : 'text-white'}`}
                          />
                        )}
                      </div>
                      {!unlocked && (
                        <span className="text-[10px] font-bold text-amber-400">Tienda</span>
                      )}
                    </div>
                    <span className="text-xs font-bold block truncate">{tItem.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2.5">
            <p className="text-xs font-bold uppercase tracking-wider text-[var(--dc-text-muted)]">
              Modo de interfaz
            </p>
            <label className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-4 flex items-center justify-between gap-3 cursor-pointer">
              <div className="min-w-0">
                <p className="text-sm font-bold text-[var(--dc-text-primary)]">
                  Interfaz simple
                </p>
                <p className="text-xs text-[var(--dc-text-muted)] mt-0.5">
                  Activa un diseño más limpio, minimalista y sin distracciones visuales.
                </p>
              </div>
              <input
                type="checkbox"
                checked={Boolean(appPreferences.simpleInterface)}
                onChange={(e) => {
                  onUpdateAppPreferences?.({ simpleInterface: e.target.checked });
                  onNotify?.(
                    e.target.checked ? 'Interfaz simple activada' : 'Interfaz completa restaurada'
                  );
                }}
                className="w-5 h-5 accent-[var(--dc-blurple)] shrink-0"
              />
            </label>
          </div>

          {onChangeVoiceEffect && (
            <div className="space-y-2.5">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--dc-text-muted)]">
                Efecto de entrada en salas de voz
              </p>
              <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-3 space-y-2">
                {VOICE_ENTRY_EFFECTS.map((fx) => {
                  const unlocked =
                    fx.id === 'none' ||
                    isOwner ||
                    (ownedVoiceEffects ? ownedVoiceEffects.has(fx.id) : false);
                  const active = (user.voiceEntryEffect || 'none') === fx.id;
                  return (
                    <div
                      key={fx.id}
                      className={`p-2.5 rounded-xl border flex items-center justify-between gap-2 ${
                        active
                          ? 'border-[#8b5cf6] bg-[#8b5cf6]/12'
                          : 'border-[var(--dc-border)] bg-[var(--dc-bg-card)]'
                      }`}
                    >
                      <button
                        type="button"
                        onClick={() => {
                          if (!unlocked) {
                            onOpenShop();
                            return;
                          }
                          onChangeVoiceEffect(fx.id);
                          playVoiceEntryEffect(fx.id, true);
                        }}
                        className="flex-1 min-w-0 text-left flex items-center gap-2.5 cursor-pointer"
                      >
                        <span className="text-lg">{fx.emoji}</span>
                        <div className="min-w-0">
                          <p className="text-xs font-bold text-[var(--dc-text-primary)] truncate">
                            {fx.label}
                          </p>
                          <p className="text-[11px] text-[var(--dc-text-muted)] truncate">
                            {fx.description}
                          </p>
                        </div>
                      </button>
                      <button
                        type="button"
                        onClick={() => playVoiceEntryEffect(fx.id, true)}
                        className="px-2.5 py-1 rounded-lg dc-btn-secondary text-[11px] font-semibold cursor-pointer shrink-0"
                      >
                        Probar
                      </button>
                      {!unlocked && (
                        <button
                          type="button"
                          onClick={onOpenShop}
                          className="px-2.5 py-1 rounded-lg dc-btn-primary text-[11px] font-bold cursor-pointer shrink-0"
                        >
                          Tienda
                        </button>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      ) : activeSubPanel === 'Cuenta' ? (
        <div className="flex-1 overflow-y-auto px-4 py-4 max-w-xl mx-auto w-full space-y-4">
          <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-4 space-y-4">
            <div className="flex items-center gap-3">
              <UserAvatar
                avatar={user.avatar}
                customAvatarUrl={user.customAvatarUrl}
                status={user.status}
                decoration={user.decoration}
                size="lg"
                borderColor="var(--dc-bg-chat)"
              />
              <div className="min-w-0">
                <p className="font-display font-bold text-lg text-[var(--dc-text-primary)] truncate">
                  {user.displayName}
                </p>
                <p className="text-xs text-[var(--dc-text-muted)]">@{user.username}</p>
              </div>
            </div>

            <div className="rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] divide-y divide-[var(--dc-border)] text-sm">
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[var(--dc-text-muted)]">Contacto</span>
                <span className="font-semibold text-[var(--dc-text-primary)] truncate">
                  {user.email || user.phone || `${user.username}@discord.gg`}
                </span>
              </div>
              <div className="px-3.5 py-2.5 flex items-center justify-between gap-2">
                <span className="text-[var(--dc-text-muted)]">{t('profile.orbsBalance')}</span>
                <span className="inline-flex items-center gap-1 font-bold text-indigo-400 tabular-nums">
                  <OrbsCrystalIcon className="w-3.5 h-3.5" />
                  {user.orbs.toLocaleString('es-ES')}
                </span>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={onLogout}
                className="flex-1 h-10 rounded-full dc-btn-danger text-xs font-bold flex items-center justify-center gap-1.5 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                <span>{t('settings.logoutSwitch')}</span>
              </button>
              <button
                onClick={() => setActiveSubPanel(null)}
                className="px-5 h-10 rounded-full dc-btn-secondary text-xs font-bold cursor-pointer"
              >
                {t('settings.back')}
              </button>
            </div>
          </div>
        </div>
      ) : activeSubPanel ? (
        <div className="flex-1 overflow-y-auto px-4 py-4 max-w-xl mx-auto w-full space-y-4">
          <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-4 space-y-3">
            <p className="font-bold text-base">{activeSubPanel}</p>
            {activeSubPanel === 'Icono de la aplicación' ? (
              <div className="flex items-center gap-4 p-3 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)]">
                <PrimordialAppIcon className="w-16 h-16 rounded-2xl shadow-lg border border-indigo-300/35 shrink-0" />
                <div>
                  <p className="font-display font-bold text-sm text-[var(--dc-text-primary)]">
                    Primordial · Emblema Oficial
                  </p>
                  <p className="text-xs text-[var(--dc-text-secondary)] mt-0.5">
                    Icono original de Primordial activo en la app web, PWA y Android.
                  </p>
                </div>
              </div>
            ) : (
              <p className="text-sm text-[var(--dc-text-secondary)]">
                Configuración de {activeSubPanel.toLowerCase()} para la cuenta{' '}
                <strong>{user.username}</strong>.
              </p>
            )}
            {activeSubPanel === 'Chat' && (
              <div className="space-y-3 pt-2">
                <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold">{t('settings.uiSounds')}</p>
                    <p className="text-xs text-[var(--dc-text-muted)]">
                      Efectos suaves al enviar mensajes o entrar a voz
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={appPreferences.soundsEnabled}
                    onChange={(e) =>
                      onUpdateAppPreferences?.({ soundsEnabled: e.target.checked })
                    }
                    className="w-5 h-5 accent-[var(--dc-blurple)]"
                  />
                </label>

                <label className="flex items-center justify-between gap-3 p-3 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] cursor-pointer">
                  <div>
                    <p className="text-sm font-semibold">{t('settings.compactMode')}</p>
                    <p className="text-xs text-[var(--dc-text-muted)]">
                      Muestra más mensajes reduciendo el espaciado vertical
                    </p>
                  </div>
                  <input
                    type="checkbox"
                    checked={appPreferences.compactMode}
                    onChange={(e) =>
                      onUpdateAppPreferences?.({ compactMode: e.target.checked })
                    }
                    className="w-5 h-5 accent-[var(--dc-blurple)]"
                  />
                </label>

                <div className="p-3 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] space-y-2">
                  <p className="text-sm font-semibold">{t('settings.chatFontSize')}</p>
                  <div className="grid grid-cols-3 gap-2">
                    {(
                      [
                        { id: 'small', label: '14px' },
                        { id: 'standard', label: '15px' },
                        { id: 'large', label: '16px' },
                      ] as const
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdateAppPreferences?.({ chatFontSize: opt.id })}
                        className={`py-2 px-2 rounded-xl border text-xs font-bold cursor-pointer ${
                          appPreferences.chatFontSize === opt.id
                            ? 'bg-[var(--dc-blurple)] border-[var(--dc-blurple)] text-white'
                            : 'bg-[var(--dc-bg-input)] border-[var(--dc-border)] text-[var(--dc-text-secondary)]'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            )}
            {activeSubPanel === 'Indicador de escritura' && (
              <label className="flex items-center justify-between pt-2 cursor-pointer">
                <span className="text-sm">Mostrar cuando otros están escribiendo</span>
                <input
                  type="checkbox"
                  checked={typingIndicator}
                  onChange={(e) =>
                    onUpdateAppPreferences?.({ typingIndicatorEnabled: e.target.checked })
                  }
                  className="w-5 h-5 accent-[var(--dc-blurple)]"
                />
              </label>
            )}
            {activeSubPanel === 'Notificaciones' && (
              <label className="flex items-center justify-between pt-2 cursor-pointer">
                <span className="text-sm">Notificaciones push activadas</span>
                <input
                  type="checkbox"
                  checked={pushNotifs}
                  onChange={(e) => setPushNotifs(e.target.checked)}
                  className="w-5 h-5 accent-[var(--dc-blurple)]"
                />
              </label>
            )}
            <button
              onClick={() => setActiveSubPanel(null)}
              className="px-5 py-2 rounded-full dc-btn-primary text-xs font-bold cursor-pointer"
            >
              {t('settings.done')}
            </button>
          </div>
        </div>
      ) : (
        <div className="flex-1 overflow-y-auto px-4 pb-12 max-w-xl mx-auto w-full space-y-5">
          {/* Search Bar */}
          <div className="flex items-center gap-2.5 bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] rounded-2xl px-3.5 h-11">
            <Search className="w-4 h-4 text-[var(--dc-text-muted)] shrink-0" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder={t('settings.searchPlaceholder')}
              className="flex-1 bg-transparent text-[15px] text-[var(--dc-text-primary)] placeholder:text-[var(--dc-text-muted)] focus:outline-none"
            />
          </div>

          <PWAInstallButton variant="card" />

          {/* Ajustes de la cuenta */}
          {accountRows.length > 0 && (
            <section className="space-y-1.5">
              <h2 className="text-[13px] font-semibold text-[var(--dc-text-muted)] px-1">
                {t('settings.section.account')}
              </h2>
              <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] divide-y divide-[var(--dc-border)] overflow-hidden">
                {isOwner && onOpenOwnerPanel && (
                  <button
                    type="button"
                    onClick={onOpenOwnerPanel}
                    className="w-full px-4 py-3.5 flex items-center justify-between bg-gradient-to-r from-pink-500/18 via-rose-500/12 to-fuchsia-600/15 hover:from-pink-500/25 hover:to-fuchsia-600/25 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3.5 min-w-0">
                      <Crown className="w-5 h-5 text-pink-400 shrink-0" />
                      <div className="min-w-0 text-left">
                        <span className="text-[15px] font-bold text-pink-200 block truncate">
                          Panel de Owner
                        </span>
                        <span className="text-[11px] text-zinc-400 block truncate">
                          Darse Orbs, Nitro, insignias y todos los artículos
                        </span>
                      </div>
                    </div>
                    <ChevronRight className="w-4 h-4 text-pink-300 shrink-0" />
                  </button>
                )}
                {accountRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <button
                      key={row.id}
                      onClick={row.action}
                      className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <Icon className="w-5 h-5 text-[var(--dc-text-primary)] shrink-0" />
                        <span className="text-[15px] font-medium text-[var(--dc-text-primary)]">
                          {row.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {row.badge && (
                          <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[var(--dc-bg-elevated)] text-[11px] font-bold text-[var(--dc-text-primary)]">
                            <Clock className="w-3 h-3" />
                            <span>{row.badge}</span>
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-[var(--dc-text-muted)]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Ajustes de facturación */}
          {billingRows.length > 0 && (
            <section className="space-y-1.5">
              <h2 className="text-[13px] font-semibold text-[var(--dc-text-muted)] px-1">
                {t('settings.section.billing')}
              </h2>
              <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] divide-y divide-[var(--dc-border)] overflow-hidden">
                {billingRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <button
                      key={row.id}
                      onClick={row.action}
                      className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <Icon className="w-5 h-5 text-[var(--dc-text-primary)] shrink-0" />
                        <span className="text-[15px] font-medium text-[var(--dc-text-primary)]">
                          {row.label}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[var(--dc-text-muted)]" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Ajustes de la aplicación */}
          {appRows.length > 0 && (
            <section className="space-y-1.5">
              <h2 className="text-[13px] font-semibold text-[var(--dc-text-muted)] px-1">
                {t('settings.section.app')}
              </h2>
              <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] divide-y divide-[var(--dc-border)] overflow-hidden">
                {appRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <button
                      key={row.id}
                      onClick={row.action}
                      className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5">
                        <Icon className="w-5 h-5 text-[var(--dc-text-primary)] shrink-0" />
                        <span className="text-[15px] font-medium text-[var(--dc-text-primary)]">
                          {row.label}
                        </span>
                      </div>
                      <div className="flex items-center gap-2">
                        {row.id === 'apariencia' && (
                          <span className="text-xs text-[var(--dc-text-muted)] capitalize">
                            {theme === 'gray'
                              ? 'Gris'
                              : theme === 'light'
                              ? t('theme.light')
                              : theme === 'purple'
                              ? t('theme.purple')
                              : theme === 'dark'
                              ? t('theme.dark')
                              : theme === 'emerald'
                              ? 'Esmeralda'
                              : theme === 'cyber'
                              ? 'Cyber Neón'
                              : theme === 'crimson'
                              ? 'Carmesí'
                              : t('theme.onyx')}
                          </span>
                        )}
                        {row.id === 'idioma' && (
                          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--dc-accent-mint)]">
                            <span>{languageOption.flag}</span>
                            <span>{languageOption.nativeName}</span>
                          </span>
                        )}
                        {row.id === 'chat' && (
                          <span className="text-xs text-[var(--dc-text-muted)]">
                            {appPreferences.chatFontSize === 'small'
                              ? '14px'
                              : appPreferences.chatFontSize === 'large'
                              ? '16px'
                              : '15px'}
                            {appPreferences.compactMode ? ' · Compact' : ''}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-[var(--dc-text-muted)]" />
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Controles rápidos de la App */}
              <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] p-4 space-y-3.5 mt-2">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-[var(--dc-text-muted)]">
                    {t('settings.quickControls')}
                  </p>
                  <span className="text-[10.5px] font-semibold text-purple-300">
                    Acceso directo
                  </span>
                </div>

                {/* Tema rápido */}
                <div className="space-y-1.5">
                  <span className="text-xs font-semibold text-[var(--dc-text-secondary)] block">
                    Tema principal rápido
                  </span>
                  <div className="grid grid-cols-5 gap-1.5">
                    {(
                      [
                        { id: 'purple', label: 'Morado', color: '#8b5cf6' },
                        { id: 'gray', label: 'Gris', color: '#525866' },
                        { id: 'onyx', label: 'Onyx', color: '#0e0e11' },
                        { id: 'dark', label: 'Oscuro', color: '#313338' },
                        { id: 'light', label: 'Claro', color: '#e4e4e7' },
                      ] as { id: ThemeMode; label: string; color: string }[]
                    ).map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onChangeTheme(opt.id)}
                        className={`py-1.5 px-1.5 rounded-xl border text-[11px] font-bold flex items-center justify-center gap-1 cursor-pointer transition-all ${
                          theme === opt.id
                            ? 'border-[var(--dc-accent-mint)] bg-[var(--dc-blurple)]/25 text-white'
                            : 'border-[var(--dc-border)] bg-[var(--dc-bg-card)] text-[var(--dc-text-muted)]'
                        }`}
                      >
                        <span
                          className="w-2.5 h-2.5 rounded-full shrink-0 border border-white/25"
                          style={{ backgroundColor: opt.color }}
                        />
                        <span className="truncate">{opt.label}</span>
                      </button>
                    ))}
                  </div>
                </div>

                <label className="flex items-center justify-between gap-3 cursor-pointer p-2.5 rounded-xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)]">
                  <div className="min-w-0">
                    <span className="text-sm font-semibold text-[var(--dc-text-primary)] block">
                      Interfaz simple
                    </span>
                    <span className="text-[11px] text-[var(--dc-text-muted)] block">
                      Vista limpia con menos brillos y animaciones pesadas
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={Boolean(appPreferences.simpleInterface)}
                    onChange={(e) => {
                      onUpdateAppPreferences?.({ simpleInterface: e.target.checked });
                      onNotify?.(
                        e.target.checked ? 'Interfaz simple activada' : 'Interfaz completa restaurada'
                      );
                    }}
                    className="w-4 h-4 accent-[var(--dc-blurple)] shrink-0"
                  />
                </label>

                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm font-medium text-[var(--dc-text-primary)]">
                    {t('settings.uiSounds')}
                  </span>
                  <input
                    type="checkbox"
                    checked={appPreferences.soundsEnabled}
                    onChange={(e) =>
                      onUpdateAppPreferences?.({ soundsEnabled: e.target.checked })
                    }
                    className="w-4 h-4 accent-[var(--dc-blurple)]"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm font-medium text-[var(--dc-text-primary)]">
                    {t('settings.compactMode')}
                  </span>
                  <input
                    type="checkbox"
                    checked={appPreferences.compactMode}
                    onChange={(e) =>
                      onUpdateAppPreferences?.({ compactMode: e.target.checked })
                    }
                    className="w-4 h-4 accent-[var(--dc-blurple)]"
                  />
                </label>
                <label className="flex items-center justify-between cursor-pointer">
                  <span className="text-sm font-medium text-[var(--dc-text-primary)]">
                    Traductor rápido en mensajes
                  </span>
                  <input
                    type="checkbox"
                    checked={Boolean(appPreferences.autoTranslateMessages)}
                    onChange={(e) =>
                      onUpdateAppPreferences?.({ autoTranslateMessages: e.target.checked })
                    }
                    className="w-4 h-4 accent-[var(--dc-blurple)]"
                  />
                </label>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-medium text-[var(--dc-text-primary)]">
                    {t('settings.chatFontSize')}
                  </span>
                  <div className="flex items-center gap-1">
                    {(['small', 'standard', 'large'] as const).map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => onUpdateAppPreferences?.({ chatFontSize: sz })}
                        className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer ${
                          appPreferences.chatFontSize === sz
                            ? 'bg-[var(--dc-blurple)] text-white'
                            : 'bg-[var(--dc-bg-card)] text-[var(--dc-text-muted)]'
                        }`}
                      >
                        {sz === 'small' ? '14px' : sz === 'standard' ? '15px' : '16px'}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* Soporte técnico */}
          {supportRows.length > 0 && (
            <section className="space-y-1.5">
              <h2 className="text-[13px] font-semibold text-[var(--dc-text-muted)] px-1">
                {t('settings.section.support')}
              </h2>
              <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] divide-y divide-[var(--dc-border)] overflow-hidden">
                {supportRows.map((row) => {
                  const Icon = row.icon;
                  return (
                    <button
                      key={row.id}
                      onClick={row.action}
                      className="w-full px-4 py-3.5 flex items-center justify-between text-left gap-3 hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3.5 min-w-0">
                        <Icon className="w-5 h-5 text-[var(--dc-text-primary)] shrink-0" />
                        <span className="text-[15px] font-medium text-[var(--dc-text-primary)]">
                          {row.label}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-[var(--dc-text-muted)] shrink-0" />
                    </button>
                  );
                })}
              </div>
            </section>
          )}

          {/* Novedades */}
          {matches(t('settings.section.whatsNew'), 'novedades whats new') && (
            <section className="space-y-1.5">
              <h2 className="text-[13px] font-semibold text-[var(--dc-text-muted)] px-1">
                {t('settings.section.whatsNew')}
              </h2>
              <div className="rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] overflow-hidden">
                <button
                  onClick={() => setActiveSubPanel(t('settings.row.whatsNew'))}
                  className="w-full px-4 py-3.5 flex items-center justify-between hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                >
                  <div className="flex items-center gap-3.5">
                    <Info className="w-5 h-5 text-[var(--dc-text-primary)] shrink-0" />
                    <span className="text-[15px] font-medium text-[var(--dc-text-primary)]">
                      {t('settings.row.whatsNew')}
                    </span>
                  </div>
                  <ChevronRight className="w-4 h-4 text-[var(--dc-text-muted)]" />
                </button>
              </div>
            </section>
          )}

          {/* Cerrar sesión */}
          <button
            onClick={onLogout}
            className="w-full rounded-2xl bg-[var(--dc-bg-chat)] border border-[var(--dc-border)] px-4 py-3.5 flex items-center gap-3 text-[#da373c] font-semibold text-[15px] hover:bg-red-500/5 transition-colors cursor-pointer"
          >
            <LogOut className="w-5 h-5" />
            <span>{t('settings.logout')}</span>
          </button>
        </div>
      )}
    </div>
  );
};

/* ---------------- FRIENDS VIEW ---------------- */
export const FriendsView: React.FC<{
  dms: DirectMessageThread[];
  liveProfilesByUid?: Record<string, PublicUserProfile>;
  friendRequests?: FriendRequestItem[];
  sentFriendRequestUids?: string[];
  sentFriendRequestItems?: SentFriendRequestItem[];
  currentUsername?: string;
  currentDisplayName?: string;
  initialFriendQuery?: string;
  isCloudConnected?: boolean;
  authProviderNeedsSetup?: boolean;
  onRetryCloudSync?: () => void;
  onInviteLinkShared?: () => void;
  onBack: () => void;
  onOpenDm: (dmId: string) => void;
  onAddFriend: (
    username: string,
    opts?: { avatar?: UserProfile['avatar']; status?: UserProfile['status']; initialGreeting?: string }
  ) => void;
  onSearchUsers?: (query: string) => Promise<PublicUserProfile[]>;
  onAddRealUser?: (profile: PublicUserProfile) => Promise<void>;
  onSendFriendRequest?: (profile: PublicUserProfile) => Promise<void>;
  onRespondFriendRequest?: (req: FriendRequestItem, accept: boolean) => Promise<void>;
  onCancelSentRequest?: (toUid: string) => Promise<void>;
  onInspectUser?: (userId: string, fallback?: Partial<PublicUserProfile>) => void;
}> = ({
  dms,
  liveProfilesByUid = {},
  friendRequests = [],
  sentFriendRequestUids = [],
  sentFriendRequestItems = [],
  currentUsername,
  currentDisplayName,
  initialFriendQuery,
  isCloudConnected = true,
  authProviderNeedsSetup = false,
  onRetryCloudSync,
  onInviteLinkShared,
  onBack,
  onOpenDm,
  onAddFriend,
  onSearchUsers,
  onAddRealUser,
  onSendFriendRequest,
  onRespondFriendRequest,
  onCancelSentRequest,
  onInspectUser,
}) => {
  const { t } = useTranslation();
  const friendThreads = dms.filter((d) => !d.isBot && !d.isGroup);
  const activeOutgoingRequests = sentFriendRequestItems.filter(
    (s) => !dms.some((d) => d.otherUid === s.toUid)
  );
  const totalPendingCount = friendRequests.length + activeOutgoingRequests.length;
  const [tab, setTab] = useState<'online' | 'all' | 'pending' | 'add'>(
    initialFriendQuery
      ? 'add'
      : friendRequests.length > 0
      ? 'pending'
      : friendThreads.length === 0
      ? 'add'
      : 'all'
  );
  const [friendHandle, setFriendHandle] = useState(initialFriendQuery || '');
  const [addByUsernameOpen, setAddByUsernameOpen] = useState(false);
  const [customRequestNote, setCustomRequestNote] = useState('');
  const [inviteCopied, setInviteCopied] = useState(false);
  const [showInviteQr, setShowInviteQr] = useState(false);
  const addFriendInputRef = useRef<HTMLInputElement>(null);
  const [addedMsg, setAddedMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [realUsers, setRealUsers] = useState<PublicUserProfile[]>([]);
  const [searching, setSearching] = useState(false);
  const [adding, setAdding] = useState(false);
  const [sendingUid, setSendingUid] = useState<string | null>(null);
  const [chattingUid, setChattingUid] = useState<string | null>(null);
  const [cancelingUid, setCancelingUid] = useState<string | null>(null);
  const [localSentRequestUids, setLocalSentRequestUids] = useState<Record<string, boolean>>({});

  const filtered =
    tab === 'online'
      ? friendThreads.filter((f) => f.status === 'online' || f.status === 'dnd')
      : friendThreads;

  const formatStatusLabel = (status: UserProfile['status']) =>
    status === 'online'
      ? 'En línea'
      : status === 'dnd'
      ? 'No molestar'
      : 'Desconectado';

  const q = friendHandle.trim().toLowerCase();

  useEffect(() => {
    if (tab !== 'add' || !onSearchUsers) return;
    if (!isCloudConnected) {
      setRealUsers([]);
      setSearching(false);
      setSearchError(null);
      return;
    }
    let cancelled = false;
    setSearching(true);
    setSearchError(null);
    const timer = window.setTimeout(() => {
      onSearchUsers(friendHandle)
        .then((res) => {
          if (!cancelled) {
            setRealUsers(res);
            setSearchError(null);
          }
        })
        .catch((err: unknown) => {
          if (!cancelled) {
            setRealUsers([]);
            const raw = err instanceof Error ? err.message : '';
            let cleanErr = 'No se pudo consultar el directorio de usuarios en la nube.';
            if (raw.startsWith('{')) {
              try {
                const parsed = JSON.parse(raw) as { error?: string };
                if (parsed.error?.toLowerCase().includes('permission')) {
                  cleanErr = 'Tu sesión necesita reconectarse con la nube para consultar usuarios.';
                }
              } catch {
                /* ignore */
              }
            } else if (raw && !raw.includes('Missing or insufficient permissions')) {
              cleanErr = `No se pudo buscar ahora mismo (${raw}).`;
            }
            setSearchError(cleanErr);
          }
        })
        .finally(() => {
          if (!cancelled) setSearching(false);
        });
    }, 180);
    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, [tab, friendHandle, onSearchUsers, isCloudConnected]);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    const rawTrimmed = friendHandle.trim();
    const clean = rawTrimmed.replace(/^@+/, '');
    if (!clean || adding) return;
    setErrorMsg(null);
    setAddedMsg(null);

    if (onAddRealUser) {
      if (!isCloudConnected) {
        setErrorMsg(t('friends.cloudRequired'));
        return;
      }

      setAdding(true);
      try {
        const cleanLower = clean.toLowerCase();
        const normalizedClean = cleanLower.replace(/[^a-z0-9_.-]/g, '').slice(0, 32);

        const findBestMatch = (list: PublicUserProfile[]) => {
          const exactUser = list.find(
            (entry) =>
              entry.username.toLowerCase() === cleanLower ||
              (normalizedClean && entry.username.toLowerCase() === normalizedClean) ||
              entry.displayName.toLowerCase() === cleanLower ||
              entry.id === clean
          );
          if (exactUser) return { match: exactUser, multiple: false };
          if (list.length === 1) return { match: list[0], multiple: false };
          if (list.length > 1) return { match: undefined, multiple: true };
          return { match: undefined, multiple: false };
        };

        let pool = realUsers;
        let { match, multiple } = findBestMatch(pool);

        // Always perform an immediate fresh search when submitting so debounce never causes false "not found"
        if (!match && onSearchUsers) {
          const fresh = await onSearchUsers(clean);
          pool = fresh;
          setRealUsers(fresh);
          setSearchError(null);
          const resolved = findBestMatch(fresh);
          match = resolved.match;
          multiple = resolved.multiple;
        }

        if (!match) {
          setErrorMsg(
            multiple
              ? `Hay ${pool.length} cuentas parecidas a «${clean}». Toca «Enviar solicitud» o «Chatear» en la cuenta exacta de abajo.`
              : `No encontramos ninguna cuenta con «${clean}». Verifica el @usuario o nombre real exacto y asegúrate de que esa persona haya abierto su cuenta actualizada en Primordial.`
          );
          return;
        }

        const existingDm = dms.find(
          (d) =>
            d.otherUid === match!.id ||
            (d.username &&
              match!.username &&
              d.username.toLowerCase() === match!.username.toLowerCase())
        );
        if (existingDm) {
          onOpenDm(existingDm.id);
          setAddedMsg(`${match.displayName} (@${match.username}) ya está en tus chats`);
          setFriendHandle('');
          setTimeout(() => setAddedMsg(null), 2800);
          return;
        }

        const incomingFromMatch = friendRequests.find((r) => r.fromUid === match!.id);
        if (incomingFromMatch && onRespondFriendRequest) {
          await onRespondFriendRequest(incomingFromMatch, true);
          setAddedMsg(`Solicitud de @${match.username} aceptada`);
          setFriendHandle('');
          setTimeout(() => setAddedMsg(null), 3200);
          return;
        }

        if (onSendFriendRequest) {
          await onSendFriendRequest(match);
          setLocalSentRequestUids((prev) => ({ ...prev, [match!.id]: true }));
          setAddedMsg(`Solicitud de amistad enviada a ${match.displayName} (@${match.username})`);
        } else {
          await onAddRealUser(match);
          setAddedMsg(`Chat abierto con ${match.displayName} (@${match.username})`);
        }
        setFriendHandle('');
        setTimeout(() => setAddedMsg(null), 3200);
      } catch (err: unknown) {
        const msg = err instanceof Error ? err.message : '';
        setErrorMsg(
          msg && !msg.startsWith('{')
            ? `No se pudo añadir al usuario: ${msg}`
            : 'Ocurrió un error buscando o enviando la solicitud.'
        );
      } finally {
        setAdding(false);
      }
      return;
    }

    onAddFriend(clean);
    setAddedMsg(`Chat abierto con ${clean}`);
    setFriendHandle('');
    setTimeout(() => setAddedMsg(null), 2600);
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--dc-bg-sidebar)] text-[var(--dc-text-primary)] overflow-hidden">
      <header className="h-14 px-4 flex items-center justify-between border-b border-[var(--dc-border)] shrink-0">
        <div className="flex items-center gap-2.5">
          <button
            onClick={onBack}
            aria-label="Volver"
            className="min-w-[44px] min-h-[44px] rounded-full hover:bg-white/10 text-[var(--dc-text-primary)] flex items-center justify-center cursor-pointer"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <h1 className="font-display font-bold text-[17px] text-[var(--dc-text-primary)]">{t('friends.title')}</h1>
        </div>
        {tab !== 'add' && (
          <button
            type="button"
            onClick={() => setTab('add')}
            className="px-3.5 py-2 rounded-xl dc-btn-primary text-xs font-bold cursor-pointer whitespace-nowrap"
          >
            {t('friends.addFriend')}
          </button>
        )}
      </header>

      <div className="px-4 py-2 border-b border-[var(--dc-border)] bg-[var(--dc-bg-rail)] shrink-0">
        <div className="max-w-2xl mx-auto grid grid-cols-4 gap-1 p-1 bg-[var(--dc-bg-card)] rounded-xl">
          {[
            { id: 'online', label: t('friends.tab.online') },
            { id: 'all', label: `${t('friends.tab.all')} (${friendThreads.length})` },
            { id: 'pending', label: `${t('friends.tab.pending')} (${totalPendingCount})` },
            { id: 'add', label: t('friends.tab.add') },
          ].map((tabItem) => (
            <button
              key={tabItem.id}
              onClick={() => setTab(tabItem.id as 'online' | 'all' | 'pending' | 'add')}
              className={`min-h-[38px] px-2 py-1.5 rounded-lg text-xs font-semibold cursor-pointer whitespace-nowrap inline-flex items-center justify-center gap-1 transition-colors ${
                tab === tabItem.id
                  ? 'bg-[var(--dc-blurple)] text-white shadow-sm'
                  : 'text-[var(--dc-text-muted)] hover:text-[var(--dc-text-primary)]'
              }`}
            >
              <span className="truncate">{tabItem.label}</span>
              {tabItem.id === 'pending' && totalPendingCount > 0 && (
                <span className="w-1.5 h-1.5 rounded-full bg-[#f23f43] shrink-0" />
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 max-w-2xl w-full mx-auto space-y-4">
        {tab === 'pending' ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold text-zinc-400 px-1">
                Solicitudes recibidas ({friendRequests.length})
              </p>
              {friendRequests.length === 0 && activeOutgoingRequests.length === 0 ? (
                <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-8 text-center space-y-2">
                  <UserPlus className="w-8 h-8 text-[var(--dc-text-muted)] mx-auto" />
                  <p className="text-sm font-bold text-[var(--dc-text-primary)]">{t('friends.noPendingTitle')}</p>
                  <p className="text-xs text-[var(--dc-text-muted)]">
                    {t('friends.noPendingDesc')}
                  </p>
                </div>
              ) : friendRequests.length === 0 ? (
                <p className="text-xs text-[var(--dc-text-muted)] px-1">No tienes solicitudes recibidas por ahora.</p>
              ) : (
                friendRequests.map((req) => {
                  const liveProf = liveProfilesByUid[req.fromUid];
                  const hasCustomColor = Boolean(
                    liveProf?.displayNameColorPreset &&
                      liveProf.displayNameColorPreset !== 'none'
                  );
                  const reqPres =
                    liveProf &&
                    (hasCustomColor ||
                      (liveProf.displayNameStyle &&
                        liveProf.displayNameStyle !== 'default') ||
                      liveProf.displayNameGlow)
                      ? getDisplayNameTextPresentation({
                          style: liveProf.displayNameStyle,
                          colorPreset: liveProf.displayNameColorPreset,
                          customColors: liveProf.displayNameCustomColors,
                          glow: liveProf.displayNameGlow,
                          nitroUnlocked: liveProf.nitroTier !== 'none' || hasCustomColor,
                        })
                      : null;
                  return (
                  <div
                    key={req.fromUid}
                    className="p-3 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onInspectUser?.(req.fromUid, {
                          id: req.fromUid,
                          displayName: liveProf?.displayName || req.fromDisplayName,
                          username: liveProf?.username || req.fromUsername,
                          avatar: liveProf?.avatar || req.fromAvatar,
                          customAvatarUrl: liveProf?.customAvatarUrl || req.fromCustomAvatarUrl,
                          displayNameStyle: liveProf?.displayNameStyle,
                          displayNameColorPreset: liveProf?.displayNameColorPreset,
                          displayNameCustomColors: liveProf?.displayNameCustomColors,
                          displayNameGlow: liveProf?.displayNameGlow,
                          nitroTier: liveProf?.nitroTier,
                        })
                      }
                      className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
                    >
                      <UserAvatar
                        avatar={liveProf?.avatar || req.fromAvatar}
                        customAvatarUrl={liveProf?.customAvatarUrl || req.fromCustomAvatarUrl}
                        status={liveProf?.status || 'offline'}
                        size="md"
                        borderColor="var(--dc-bg-card)"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-white truncate inline-flex items-center gap-1 max-w-full">
                          <span
                            className={`truncate ${reqPres?.className || ''}`.trim()}
                            style={reqPres?.style}
                          >
                            {liveProf?.displayName || req.fromDisplayName}
                          </span>
                          {isVerifiedAccount(liveProf?.username || req.fromUsername) && (
                            <VerifiedBadge size="sm" />
                          )}
                        </p>
                        <p className="text-xs text-zinc-400 truncate">
                          @{liveProf?.username || req.fromUsername} · {t('friends.pendingIncoming')}
                        </p>
                      </div>
                    </button>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => void onRespondFriendRequest?.(req, true)}
                        aria-label="Aceptar solicitud"
                        className="w-10 h-10 rounded-xl bg-[#23a55a]/20 hover:bg-[#23a55a]/35 text-[#23a55a] border border-[#23a55a]/40 flex items-center justify-center cursor-pointer"
                      >
                        <Check className="w-4 h-4" />
                      </button>
                      <button
                        type="button"
                        onClick={() => void onRespondFriendRequest?.(req, false)}
                        aria-label="Rechazar solicitud"
                        className="w-10 h-10 rounded-xl bg-[#f23f43]/15 hover:bg-[#f23f43]/30 text-[#f23f43] border border-[#f23f43]/40 flex items-center justify-center cursor-pointer"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                  );
                })
              )}
            </div>

            {activeOutgoingRequests.length > 0 && (
              <div className="space-y-2">
                <p className="text-xs font-semibold text-zinc-400 px-1">
                  Solicitudes enviadas ({activeOutgoingRequests.length})
                </p>
                {activeOutgoingRequests.map((sent) => {
                  const liveProf = liveProfilesByUid[sent.toUid];
                  const hasCustomColor = Boolean(
                    liveProf?.displayNameColorPreset &&
                      liveProf.displayNameColorPreset !== 'none'
                  );
                  const sentPres =
                    liveProf &&
                    (hasCustomColor ||
                      (liveProf.displayNameStyle &&
                        liveProf.displayNameStyle !== 'default') ||
                      liveProf.displayNameGlow)
                      ? getDisplayNameTextPresentation({
                          style: liveProf.displayNameStyle,
                          colorPreset: liveProf.displayNameColorPreset,
                          customColors: liveProf.displayNameCustomColors,
                          glow: liveProf.displayNameGlow,
                          nitroUnlocked: liveProf.nitroTier !== 'none' || hasCustomColor,
                        })
                      : null;
                  return (
                  <div
                    key={sent.toUid}
                    className="p-3 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] flex items-center justify-between gap-3"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        onInspectUser?.(sent.toUid, {
                          id: sent.toUid,
                          displayName: liveProf?.displayName || sent.toDisplayName,
                          username: liveProf?.username || sent.toUsername,
                          avatar: liveProf?.avatar || sent.toAvatar,
                          customAvatarUrl: liveProf?.customAvatarUrl,
                          displayNameStyle: liveProf?.displayNameStyle,
                          displayNameColorPreset: liveProf?.displayNameColorPreset,
                          displayNameCustomColors: liveProf?.displayNameCustomColors,
                          displayNameGlow: liveProf?.displayNameGlow,
                          nitroTier: liveProf?.nitroTier,
                        })
                      }
                      className="flex items-center gap-3 min-w-0 text-left cursor-pointer"
                    >
                      <UserAvatar
                        avatar={liveProf?.avatar || sent.toAvatar}
                        customAvatarUrl={liveProf?.customAvatarUrl}
                        status={liveProf?.status || 'offline'}
                        size="md"
                        borderColor="var(--dc-bg-card)"
                      />
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-white truncate inline-flex items-center gap-1 max-w-full">
                          <span
                            className={`truncate ${sentPres?.className || ''}`.trim()}
                            style={sentPres?.style}
                          >
                            {liveProf?.displayName || sent.toDisplayName}
                          </span>
                          {isVerifiedAccount(liveProf?.username || sent.toUsername) && (
                            <VerifiedBadge size="sm" />
                          )}
                        </p>
                        <p className="text-xs text-zinc-400 truncate">
                          @{liveProf?.username || sent.toUsername} · Pendiente
                        </p>
                      </div>
                    </button>
                    {onCancelSentRequest && (
                      <button
                        type="button"
                        disabled={cancelingUid === sent.toUid}
                        onClick={() => {
                          setCancelingUid(sent.toUid);
                          void onCancelSentRequest(sent.toUid)
                            .then(() => {
                              setLocalSentRequestUids((prev) => {
                                const next = { ...prev };
                                delete next[sent.toUid];
                                return next;
                              });
                            })
                            .finally(() => setCancelingUid(null));
                        }}
                        className="px-3 py-2 rounded-xl bg-[#f23f43]/15 hover:bg-[#f23f43]/30 text-[#f23f43] border border-[#f23f43]/40 text-xs font-bold cursor-pointer disabled:opacity-50"
                      >
                        {cancelingUid === sent.toUid ? '...' : 'Cancelar'}
                      </button>
                    )}
                  </div>
                  );
                })}
              </div>
            )}
          </div>
        ) : tab === 'add' && addByUsernameOpen ? (
          <form
            onSubmit={async (e) => {
              await handleAdd(e);
              if (customRequestNote.trim()) {
                setCustomRequestNote('');
              }
            }}
            className="flex flex-col min-h-[calc(100vh-12rem)] justify-between space-y-5"
          >
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-1">
                <button
                  type="button"
                  onClick={() => {
                    setAddByUsernameOpen(false);
                    setErrorMsg(null);
                    setAddedMsg(null);
                  }}
                  aria-label="Volver a añadir amigos"
                  className="min-w-[44px] min-h-[44px] -ml-2 rounded-full hover:bg-white/10 text-[var(--dc-text-primary)] flex items-center justify-center cursor-pointer"
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <h2 className="font-display font-bold text-[17px] text-[var(--dc-text-primary)]">
                  Añadir por nombre de usuario
                </h2>
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-semibold text-[var(--dc-text-secondary)] block">
                  ¿A quién te gustaría agregar como amigo?
                </label>
                <input
                  type="text"
                  autoFocus
                  value={friendHandle}
                  onChange={(e) => {
                    setFriendHandle(e.target.value);
                    if (errorMsg) setErrorMsg(null);
                  }}
                  placeholder="Ingresa un nombre de usuario"
                  className="w-full h-12 rounded-2xl bg-[var(--dc-bg-input)] border border-[var(--dc-border)] px-3.5 text-sm text-[var(--dc-text-primary)] placeholder:text-[var(--dc-text-muted)] focus:outline-none focus:border-[var(--dc-blurple)]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[13px] font-semibold text-[var(--dc-text-secondary)] block">
                  Personaliza tu solicitud (opcional)
                </label>
                <div className="relative rounded-2xl bg-[var(--dc-bg-input)] border border-[var(--dc-border)] focus-within:border-[var(--dc-blurple)]">
                  <textarea
                    rows={4}
                    maxLength={120}
                    value={customRequestNote}
                    onChange={(e) => setCustomRequestNote(e.target.value)}
                    placeholder=""
                    className="w-full bg-transparent px-3.5 pt-3 pb-7 text-sm text-[var(--dc-text-primary)] focus:outline-none resize-none"
                  />
                  <span className="absolute bottom-2.5 right-3.5 text-xs font-semibold text-[var(--dc-text-muted)] tabular-nums">
                    {120 - customRequestNote.length}
                  </span>
                </div>
                <p className="text-xs text-[var(--dc-text-muted)] leading-snug">
                  Lo que escribas aquí también aparecerá en tu MD si se hacen amigos.
                </p>
              </div>

              {addedMsg && (
                <p className="text-xs text-[#23a55a] font-semibold flex items-center gap-1.5 px-1">
                  <UserCheck className="w-4 h-4 shrink-0" />
                  <span>{addedMsg}</span>
                </p>
              )}
              {(errorMsg || searchError) && (
                <p className="text-xs text-[#f23f43] font-semibold px-1">
                  {errorMsg || searchError}
                </p>
              )}
            </div>

            <div className="pt-4 pb-2">
              <button
                type="submit"
                disabled={adding || !friendHandle.trim()}
                className="w-full min-h-[46px] rounded-full bg-[var(--dc-blurple)] hover:brightness-110 disabled:opacity-45 text-white font-display font-bold text-sm flex items-center justify-center transition-all cursor-pointer disabled:cursor-not-allowed"
              >
                {adding ? 'Enviando...' : 'Enviar solicitud de amistad'}
              </button>
            </div>
          </form>
        ) : tab === 'add' ? (
          <>
            {/* Barra superior de acciones rápidas para invitar */}
            {(() => {
              const origin = typeof window !== 'undefined' ? window.location.origin : 'https://primordial.app';
              const handleSlug = encodeURIComponent(currentUsername || 'primordial');
              const directInviteUrl = `${origin}/?invite=${handleSlug}`;
              const shareText = `¡Únete a Primordial y agrégame como amigo (${
                currentDisplayName || '@' + (currentUsername || 'usuario')
              })! ${directInviteUrl}`;
              const smsHref = `sms:?body=${encodeURIComponent(shareText)}`;
              const mailHref = `mailto:?subject=${encodeURIComponent('Únete conmigo en Primordial')}&body=${encodeURIComponent(shareText)}`;

              const handleNativeShare = async () => {
                onInviteLinkShared?.();
                if (typeof navigator !== 'undefined' && navigator.share) {
                  try {
                    await navigator.share({
                      title: 'Primordial — Invitación',
                      text: shareText,
                      url: directInviteUrl,
                    });
                    return;
                  } catch {
                    /* fall through to copy */
                  }
                }
                navigator.clipboard?.writeText(directInviteUrl).catch(() => undefined);
                setInviteCopied(true);
                window.setTimeout(() => setInviteCopied(false), 2400);
              };

              return (
                <div className="space-y-3.5">
                  <div className="grid grid-cols-5 gap-2 pb-1">
                    <button
                      type="button"
                      onClick={() => void handleNativeShare()}
                      className="flex flex-col items-center gap-1.5 group cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] group-hover:bg-[var(--dc-bg-elevated)] flex items-center justify-center text-[var(--dc-text-primary)] transition-colors">
                        <Share2 className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] leading-tight text-center text-[var(--dc-text-secondary)] font-medium">
                        Compartir la invitación
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(directInviteUrl).catch(() => undefined);
                        setInviteCopied(true);
                        onInviteLinkShared?.();
                        window.setTimeout(() => setInviteCopied(false), 2400);
                      }}
                      className="flex flex-col items-center gap-1.5 group cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] group-hover:bg-[var(--dc-bg-elevated)] flex items-center justify-center text-[var(--dc-text-primary)] transition-colors">
                        {inviteCopied ? <Check className="w-5 h-5 text-[#23a55a]" /> : <Link2 className="w-5 h-5" />}
                      </span>
                      <span className="text-[11px] leading-tight text-center text-[var(--dc-text-secondary)] font-medium">
                        {inviteCopied ? 'Copiado' : 'Copiar enlace'}
                      </span>
                    </button>

                    <button
                      type="button"
                      onClick={() => setShowInviteQr((v) => !v)}
                      className="flex flex-col items-center gap-1.5 group cursor-pointer"
                    >
                      <span
                        className={`w-12 h-12 rounded-2xl border flex items-center justify-center transition-colors ${
                          showInviteQr
                            ? 'bg-[var(--dc-blurple)] border-[var(--dc-blurple)] text-white'
                            : 'bg-[var(--dc-bg-card)] border-[var(--dc-border)] group-hover:bg-[var(--dc-bg-elevated)] text-[var(--dc-text-primary)]'
                        }`}
                      >
                        <QrCode className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] leading-tight text-center text-[var(--dc-text-secondary)] font-medium">
                        Código QR
                      </span>
                    </button>

                    <a
                      href={smsHref}
                      onClick={() => onInviteLinkShared?.()}
                      className="flex flex-col items-center gap-1.5 group cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] group-hover:bg-[var(--dc-bg-elevated)] flex items-center justify-center text-[var(--dc-text-primary)] transition-colors">
                        <MessageSquare className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] leading-tight text-center text-[var(--dc-text-secondary)] font-medium">
                        Mensajes
                      </span>
                    </a>

                    <a
                      href={mailHref}
                      onClick={() => onInviteLinkShared?.()}
                      className="flex flex-col items-center gap-1.5 group cursor-pointer"
                    >
                      <span className="w-12 h-12 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] group-hover:bg-[var(--dc-bg-elevated)] flex items-center justify-center text-[var(--dc-text-primary)] transition-colors">
                        <Mail className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] leading-tight text-center text-[var(--dc-text-secondary)] font-medium">
                        Correo electrónico
                      </span>
                    </a>
                  </div>

                  {showInviteQr && (
                    <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-4 flex items-center gap-4">
                      <div className="w-24 h-24 rounded-xl bg-white p-2 shrink-0 grid grid-cols-7 gap-0.5">
                        {Array.from({ length: 49 }).map((_, idx) => {
                          const r = Math.floor(idx / 7);
                          const c = idx % 7;
                          const corner =
                            (r < 2 && c < 2) || (r < 2 && c > 4) || (r > 4 && c < 2);
                          const hashBit =
                            ((handleSlug.charCodeAt(idx % handleSlug.length) + idx * 13) % 3) === 0;
                          return (
                            <span
                              key={idx}
                              className={`rounded-[1px] ${
                                corner || hashBit ? 'bg-zinc-900' : 'bg-transparent'
                              }`}
                            />
                          );
                        })}
                      </div>
                      <div className="min-w-0 flex-1 space-y-1.5">
                        <p className="text-sm font-bold text-[var(--dc-text-primary)]">
                          Tu código de amigo
                        </p>
                        <p className="text-xs text-[var(--dc-text-muted)] break-all">
                          @{currentUsername || 'primordial'}
                        </p>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText(directInviteUrl).catch(() => undefined);
                            setInviteCopied(true);
                            onInviteLinkShared?.();
                            window.setTimeout(() => setInviteCopied(false), 2400);
                          }}
                          className="px-3 py-1.5 rounded-lg dc-btn-primary text-[11px] font-bold cursor-pointer"
                        >
                          {inviteCopied ? 'Enlace copiado' : 'Copiar invitación (+100 Orbs)'}
                        </button>
                      </div>
                    </div>
                  )}

                  {/* Fila @ Añadir por nombre de usuario */}
                  <button
                    type="button"
                    onClick={() => setAddByUsernameOpen(true)}
                    className="w-full rounded-2xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] px-4 py-3.5 flex items-center justify-between gap-3 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span className="w-8 h-8 rounded-full bg-white/8 flex items-center justify-center text-[var(--dc-text-primary)] shrink-0">
                        <AtSign className="w-4 h-4" />
                      </span>
                      <span className="text-[14px] font-semibold text-[var(--dc-text-primary)] truncate">
                        Añadir por nombre de usuario
                      </span>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[var(--dc-text-muted)] shrink-0" />
                  </button>
                </div>
              );
            })()}

            {/* Búsqueda directa por usuario */}
            <form onSubmit={handleAdd} className="space-y-2.5">
              <div className="flex gap-2">
                <div className="flex-1 flex items-center gap-2 bg-[var(--dc-bg-card)] border border-[var(--dc-border)] rounded-xl px-3.5 focus-within:border-[var(--dc-blurple)]">
                  <Search className="w-4 h-4 text-[var(--dc-text-muted)] shrink-0" />
                  <input
                    ref={addFriendInputRef}
                    type="text"
                    value={friendHandle}
                    onChange={(e) => {
                      setFriendHandle(e.target.value);
                      if (errorMsg) setErrorMsg(null);
                    }}
                    placeholder={t('friends.searchPlaceholder')}
                    className="flex-1 bg-transparent py-2.5 text-sm text-[var(--dc-text-primary)] focus:outline-none min-w-0"
                  />
                  {friendHandle && (
                    <button
                      type="button"
                      onClick={() => setFriendHandle('')}
                      aria-label="Limpiar búsqueda"
                      className="text-[var(--dc-text-muted)] hover:text-[var(--dc-text-primary)] cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={adding || !friendHandle.trim()}
                  className="px-4 py-2.5 rounded-xl dc-btn-primary text-xs font-bold flex items-center gap-1.5 cursor-pointer whitespace-nowrap disabled:opacity-50"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>{adding ? '...' : t('friends.addButton')}</span>
                </button>
              </div>
              {addedMsg && (
                <p className="text-xs text-[#23a55a] font-semibold flex items-center gap-1 px-1">
                  <UserCheck className="w-4 h-4" />
                  <span>{addedMsg}</span>
                </p>
              )}
              {(errorMsg || searchError) && (
                <p className="text-xs text-[#f23f43] font-semibold px-1">
                  {errorMsg || searchError}
                </p>
              )}
            </form>

            {/* Tarjeta Brújula "Encuentra a tus amigos" cuando aún no se filtra */}
            {!q && !showInviteQr && (
              <div className="py-5 px-4 flex flex-col items-center text-center space-y-3.5">
                <div className="relative w-24 h-24 rounded-full bg-[var(--dc-bg-card)] border border-[var(--dc-border)] flex items-center justify-center">
                  <Compass className="w-12 h-12 text-[#7c8cff]" />
                </div>
                <div className="space-y-1.5 max-w-xs">
                  <h3 className="font-display font-bold text-[19px] text-[var(--dc-text-primary)]">
                    Encuentra a tus amigos
                  </h3>
                  <p className="text-[13px] text-[var(--dc-text-secondary)] leading-relaxed">
                    Sincroniza o busca para encontrar a personas que conoces en Primordial.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    addFriendInputRef.current?.focus();
                    if (isCloudConnected && onSearchUsers) {
                      setSearching(true);
                      setSearchError(null);
                      void onSearchUsers(friendHandle)
                        .then((res) => setRealUsers(res))
                        .catch(() => setSearchError('No se pudo actualizar la lista ahora.'))
                        .finally(() => setSearching(false));
                    }
                  }}
                  className="w-full max-w-[320px] min-h-[46px] rounded-full bg-[var(--dc-blurple)] hover:brightness-110 text-white font-display font-bold text-sm flex items-center justify-center gap-2 transition-all active:scale-[0.985] cursor-pointer whitespace-nowrap"
                >
                  <span>Buscar amigos</span>
                </button>
              </div>
            )}

            {!isCloudConnected && (
              <div className="rounded-xl bg-amber-500/12 border border-amber-400/35 p-3 text-xs text-amber-200 font-medium leading-relaxed flex flex-col gap-2">
                {authProviderNeedsSetup ? (
                  <>
                    <p className="font-bold text-amber-100">
                      Activa el acceso en la nube para ver a los usuarios registrados
                    </p>
                    <p className="text-[11.5px] text-amber-100/90">
                      En Firebase Console → Authentication → Sign-in method (proyecto{' '}
                      <code className="bg-black/30 px-1 rounded">gen-lang-client-0457794873</code>), habilita{' '}
                      <strong>Correo electrónico/Contraseña</strong> y <strong>Anónimo</strong>. Luego pulsa el botón de abajo.
                    </p>
                  </>
                ) : (
                  <p>{t('friends.cloudRequired')}</p>
                )}
                {onRetryCloudSync && (
                  <button
                    type="button"
                    onClick={onRetryCloudSync}
                    className="self-start px-3 py-1.5 rounded-lg bg-amber-400/20 hover:bg-amber-400/30 border border-amber-300/40 text-amber-100 font-bold text-[11px] cursor-pointer"
                  >
                    Reintentar conexión con la nube
                  </button>
                )}
              </div>
            )}

            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2 px-1">
                <p className="text-xs font-semibold text-zinc-400 tabular-nums">
                  {searching
                    ? t('friends.searching')
                    : q
                      ? `${t('friends.resultsLabel')} (${realUsers.length})`
                      : `${t('friends.registeredLabel')} (${realUsers.length})`}
                </p>
                {isCloudConnected && onSearchUsers && (
                  <button
                    type="button"
                    disabled={searching}
                    onClick={() => {
                      setSearching(true);
                      setSearchError(null);
                      void onSearchUsers(friendHandle)
                        .then((res) => setRealUsers(res))
                        .catch(() => setSearchError('No se pudo actualizar la lista ahora.'))
                        .finally(() => setSearching(false));
                    }}
                    className="text-xs font-semibold text-[var(--dc-accent-mint)] hover:text-white cursor-pointer disabled:opacity-50"
                  >
                    {searching ? 'Actualizando...' : 'Actualizar'}
                  </button>
                )}
              </div>

              {realUsers.map((person) => {
                const existingDm = dms.find(
                  (d) =>
                    d.otherUid === person.id ||
                    (d.username && person.username && d.username.toLowerCase() === person.username.toLowerCase())
                );
                const sent =
                  Boolean(localSentRequestUids[person.id]) ||
                  sentFriendRequestUids.includes(person.id);
                const isSendingReq = sendingUid === person.id;
                const isOpeningChat = chattingUid === person.id;

                return (
                  <div
                    key={person.id}
                    onClick={() =>
                      onInspectUser?.(person.id, person)
                    }
                    className="w-full flex items-center justify-between gap-2.5 p-3 rounded-2xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] transition-colors cursor-pointer"
                  >
                    <div className="flex items-center gap-3 min-w-0 flex-1">
                      <UserAvatar
                        avatar={person.avatar}
                        customAvatarUrl={person.customAvatarUrl}
                        status={person.status}
                        size="md"
                        borderColor="var(--dc-bg-card)"
                      />
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center gap-1 min-w-0">
                          {(() => {
                            const hasCustomColor = Boolean(
                              person.displayNameColorPreset &&
                                person.displayNameColorPreset !== 'none'
                            );
                            const pres =
                              hasCustomColor ||
                              (person.displayNameStyle && person.displayNameStyle !== 'default') ||
                              person.displayNameGlow
                                ? getDisplayNameTextPresentation({
                                    style: person.displayNameStyle,
                                    colorPreset: person.displayNameColorPreset,
                                    customColors: person.displayNameCustomColors,
                                    glow: person.displayNameGlow,
                                    nitroUnlocked: person.nitroTier !== 'none' || hasCustomColor,
                                  })
                                : null;
                            return (
                              <p
                                className={`text-sm truncate ${
                                  pres ? pres.className : 'font-bold text-white'
                                }`}
                                style={pres ? pres.style : undefined}
                              >
                                {person.displayName}
                              </p>
                            );
                          })()}
                          {isVerifiedAccount(person.username) && <VerifiedBadge size="sm" />}
                        </div>
                        <p className="text-xs text-zinc-400 truncate mt-0.5">
                          @{person.username} · {formatStatusLabel(person.status)}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      {!existingDm && onSendFriendRequest && (
                        <button
                          type="button"
                          disabled={isSendingReq || sent}
                          onClick={(e) => {
                            e.stopPropagation();
                            setErrorMsg(null);
                            setSendingUid(person.id);
                            void onSendFriendRequest(person)
                              .then(() => {
                                setLocalSentRequestUids((prev) => ({ ...prev, [person.id]: true }));
                                setAddedMsg(`Solicitud enviada a @${person.username}`);
                                setTimeout(() => setAddedMsg(null), 2600);
                              })
                              .catch((err: unknown) => {
                                const m = err instanceof Error ? err.message : '';
                                setErrorMsg(m || 'No se pudo enviar la solicitud a este usuario.');
                              })
                              .finally(() => setSendingUid(null));
                          }}
                          className={`min-h-[38px] px-3 py-1.5 rounded-xl border text-xs font-bold cursor-pointer whitespace-nowrap disabled:opacity-75 ${
                            sent
                              ? 'bg-[#23a55a]/20 border-[#23a55a]/40 text-[#23a55a]'
                              : 'bg-[var(--dc-bg-elevated)] hover:brightness-110 border-[var(--dc-border)] text-[var(--dc-text-primary)]'
                          }`}
                        >
                          {isSendingReq ? '...' : sent ? 'Enviada' : 'Añadir'}
                        </button>
                      )}
                      <button
                        type="button"
                        disabled={isOpeningChat}
                        aria-label={existingDm ? t('friends.openChat') : t('friends.chatNow')}
                        title={existingDm ? t('friends.openChat') : t('friends.chatNow')}
                        onClick={(e) => {
                          e.stopPropagation();
                          setErrorMsg(null);
                          if (existingDm) {
                            onOpenDm(existingDm.id);
                          } else if (onAddRealUser) {
                            setChattingUid(person.id);
                            void onAddRealUser(person)
                              .catch((err: unknown) => {
                                const m = err instanceof Error ? err.message : '';
                                setErrorMsg(m || 'No se pudo abrir el chat con este usuario.');
                              })
                              .finally(() => setChattingUid(null));
                          } else {
                            onAddFriend(person.displayName, {
                              avatar: person.avatar,
                              status: person.status,
                            });
                          }
                        }}
                        className={`min-h-[38px] rounded-xl text-xs font-bold shrink-0 cursor-pointer whitespace-nowrap disabled:opacity-70 flex items-center justify-center ${
                          existingDm
                            ? 'px-3.5 dc-btn-secondary'
                            : 'w-[38px] dc-btn-primary'
                        }`}
                      >
                        {existingDm ? (
                          <span>{isOpeningChat ? '...' : t('friends.openChat')}</span>
                        ) : (
                          <MessageSquare className="w-4 h-4" />
                        )}
                      </button>
                    </div>
                  </div>
                );
              })}

              {!searching && realUsers.length === 0 && (
                <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-6 text-center space-y-2">
                  <Users className="w-8 h-8 text-[var(--dc-text-muted)] mx-auto" />
                  <p className="text-sm font-semibold text-[var(--dc-text-primary)]">
                    {q ? `Sin cuentas reales para «${friendHandle.trim()}»` : 'Aún no hay otros usuarios registrados'}
                  </p>
                  <p className="text-xs text-[var(--dc-text-muted)]">
                    Cuando otra persona cree su cuenta o inicie sesión en Primordial, aparecerá aquí al instante para buscarla por su @usuario o nombre real.
                  </p>
                </div>
              )}
            </div>
          </>
        ) : (
          <div className="space-y-2">
            {filtered.map((f) => (
              <div
                key={f.id}
                onClick={() =>
                  onInspectUser?.(f.otherUid || f.id, {
                    displayName: f.name,
                    username: f.username || f.name.toLowerCase().replace(/\s+/g, ''),
                    avatar: f.avatar,
                    customAvatarUrl: f.customAvatarUrl,
                    status: f.status,
                    decoration: f.decoration,
                    nameplate: f.nameplate,
                    serverTag: f.serverTag,
                    displayNameStyle: f.displayNameStyle,
                    displayNameColorPreset: f.displayNameColorPreset,
                    displayNameCustomColors: f.displayNameCustomColors,
                    displayNameGlow: f.displayNameGlow,
                    nitroTier: f.nitroTier,
                  })
                }
                className="w-full flex items-center justify-between p-3 rounded-2xl bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] transition-colors cursor-pointer"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <UserAvatar
                    avatar={f.avatar}
                    customAvatarUrl={f.customAvatarUrl}
                    status={f.status}
                    decoration={f.decoration || 'none'}
                    size="md"
                    borderColor="var(--dc-bg-card)"
                  />
                  <div className="text-left min-w-0">
                    <p className="text-sm truncate inline-flex items-center gap-1 max-w-full">
                      {(() => {
                        const hasCustomColor = Boolean(
                          f.displayNameColorPreset && f.displayNameColorPreset !== 'none'
                        );
                        const pres =
                          hasCustomColor ||
                          (f.displayNameStyle && f.displayNameStyle !== 'default') ||
                          f.displayNameGlow
                            ? getDisplayNameTextPresentation({
                                style: f.displayNameStyle,
                                colorPreset: f.displayNameColorPreset,
                                customColors: f.displayNameCustomColors,
                                glow: f.displayNameGlow,
                                nitroUnlocked: f.nitroTier !== 'none' || hasCustomColor,
                              })
                            : null;
                        return (
                          <span
                            className={`truncate ${
                              pres ? pres.className : 'font-bold text-[var(--dc-text-primary)]'
                            }`}
                            style={pres ? pres.style : undefined}
                          >
                            {f.name}
                          </span>
                        );
                      })()}
                      {isVerifiedAccount(f.username) && <VerifiedBadge size="sm" />}
                    </p>
                    <p className="text-xs text-[var(--dc-text-muted)] truncate">
                      {f.username ? `@${f.username} · ${formatStatusLabel(f.status)}` : formatStatusLabel(f.status)}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    onOpenDm(f.id);
                  }}
                  className="px-3 py-1.5 rounded-full bg-[var(--dc-bg-elevated)] hover:brightness-110 text-xs font-semibold text-[var(--dc-text-primary)] cursor-pointer"
                >
                  {t('friends.message')}
                </button>
              </div>
            ))}

            {filtered.length === 0 && (
              <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-8 text-center space-y-3">
                <p className="text-sm font-medium text-[var(--dc-text-secondary)]">
                  {tab === 'online'
                    ? t('friends.emptyOnline')
                    : t('friends.emptyAll')}
                </p>
                <button
                  type="button"
                  onClick={() => setTab('add')}
                  className="px-5 py-2.5 rounded-full dc-btn-primary text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                >
                  <Search className="w-4 h-4" />
                  <span>{t('friends.searchFriendsCta')}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- NOTIFICATIONS VIEW ---------------- */
export const NotificationsView: React.FC<{
  notifications: NotificationItem[];
  onMarkAllRead: () => void;
  onClickNotification: (n: NotificationItem) => void;
}> = ({ notifications, onMarkAllRead, onClickNotification }) => {
  const { t } = useTranslation();
  const [tab, setTab] = useState<'all' | 'mentions'>('all');
  const mentionItems = notifications.filter((n) => n.type === 'mention' || n.type === 'reply');
  const visible = tab === 'mentions' ? mentionItems : notifications;

  const badgeLabel = (type: NotificationItem['type']) => {
    switch (type) {
      case 'mention':
        return { text: 'Mención', cls: 'bg-[var(--dc-blurple)]/25 text-[var(--dc-accent-mint)]' };
      case 'reply':
        return { text: 'Respuesta', cls: 'bg-emerald-500/20 text-emerald-300' };
      case 'friend':
        return { text: 'Amigo', cls: 'bg-amber-500/20 text-amber-300' };
      case 'quest':
        return { text: 'Misión', cls: 'bg-purple-500/20 text-purple-300' };
      default:
        return { text: 'Sistema', cls: 'bg-white/10 text-zinc-300' };
    }
  };

  return (
    <div className="flex-1 flex flex-col h-full bg-[var(--dc-bg-sidebar)] text-[var(--dc-text-primary)] overflow-hidden">
      <header className="px-4 pt-3.5 pb-2.5 border-b border-[var(--dc-border)] shrink-0 space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <Bell className="w-5 h-5 text-[var(--dc-text-primary)]" />
            <h1 className="font-display font-extrabold text-[22px] tracking-tight">{t('notifications.title')}</h1>
          </div>
          <button
            onClick={onMarkAllRead}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full dc-btn-secondary text-xs font-semibold cursor-pointer whitespace-nowrap"
          >
            <CheckCheck className="w-4 h-4" />
            <span>{t('notifications.markAllRead')}</span>
          </button>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setTab('all')}
            className={`px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
              tab === 'all'
                ? 'bg-[var(--dc-blurple)] text-white'
                : 'bg-[var(--dc-bg-card)] text-[var(--dc-text-secondary)] hover:text-white'
            }`}
          >
            {t('notifications.tabAll')} ({notifications.length})
          </button>
          <button
            type="button"
            onClick={() => setTab('mentions')}
            className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-semibold cursor-pointer transition-colors ${
              tab === 'mentions'
                ? 'bg-[var(--dc-blurple)] text-white'
                : 'bg-[var(--dc-bg-card)] text-[var(--dc-text-secondary)] hover:text-white'
            }`}
          >
            <AtSign className="w-3.5 h-3.5" />
            <span>{t('notifications.tabMentions')} ({mentionItems.length})</span>
          </button>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-3 space-y-2 max-w-2xl w-full mx-auto pb-24">
        {visible.map((n) => {
          const badge = badgeLabel(n.type);
          return (
            <button
              key={n.id}
              onClick={() => onClickNotification(n)}
              className={`w-full text-left p-3.5 rounded-2xl flex items-start gap-3 transition-colors cursor-pointer ${
                n.unread
                  ? 'bg-[var(--dc-blurple)]/15 border border-[var(--dc-accent-mint)]/35 hover:bg-[var(--dc-blurple)]/20'
                  : 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-transparent'
              }`}
            >
              <UserAvatar avatar={n.avatar} size="md" showStatus={false} />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5 min-w-0">
                    <span className={`px-1.5 py-0.5 rounded text-[10px] font-bold shrink-0 ${badge.cls}`}>
                      {badge.text}
                    </span>
                    <p className="font-bold text-sm text-[var(--dc-text-primary)] truncate">{n.title}</p>
                  </div>
                  <span className="text-[11px] text-[var(--dc-text-muted)] shrink-0 tabular-nums">
                    {n.timestamp}
                  </span>
                </div>
                <p className="text-xs text-[var(--dc-text-secondary)] mt-1 line-clamp-2">{n.body}</p>
              </div>
            </button>
          );
        })}

        {visible.length === 0 && (
          <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-8 text-center space-y-2 mt-4">
            <Bell className="w-8 h-8 text-[var(--dc-text-muted)] mx-auto opacity-75" />
            <p className="font-bold text-sm text-[var(--dc-text-primary)]">
              {t('notifications.emptyTitle')}
            </p>
            <p className="text-xs text-[var(--dc-text-muted)]">
              {t('notifications.emptyDesc')}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

/* ---------------- VOICE BAR & CALL OVERLAY ---------------- */
export const VoiceOverlay: React.FC<{
  voice: VoiceSession;
  currentUser: UserProfile;
  soundsEnabled?: boolean;
  localVideoStream?: MediaStream | null;
  remoteVideoStream?: MediaStream | null;
  remoteAudioStream?: MediaStream | null;
  onToggleMute: () => void;
  onToggleDeafen: () => void;
  onToggleVideo: () => void;
  onToggleScreen: () => void;
  onOpenScreenStudio?: () => void;
  onDisconnect: () => void;
}> = ({
  voice,
  currentUser,
  soundsEnabled = true,
  localVideoStream = null,
  remoteVideoStream = null,
  remoteAudioStream = null,
  onToggleMute,
  onToggleDeafen,
  onToggleVideo,
  onToggleScreen,
  onOpenScreenStudio,
  onDisconnect,
}) => {
  const [expanded, setExpanded] = useState(false);
  const [fullscreenTarget, setFullscreenTarget] = useState<'local' | 'remote' | null>(null);
  const [showSoundboard, setShowSoundboard] = useState(false);
  const [activeClipLabel, setActiveClipLabel] = useState<string | null>(null);
  const localVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteVideoRef = useRef<HTMLVideoElement | null>(null);
  const remoteAudioRef = useRef<HTMLAudioElement | null>(null);

  const hasLocalVideo = Boolean(
    localVideoStream && localVideoStream.getVideoTracks().some((t) => t.readyState === 'live')
  );
  const hasRemoteVideo = Boolean(
    remoteVideoStream && remoteVideoStream.getVideoTracks().some((t) => t.readyState === 'live')
  );
  const firstParticipant = voice.participants[0];
  const remoteMediaActive = Boolean(
    firstParticipant?.videoOn || firstParticipant?.screenSharing
  );

  useEffect(() => {
    if (voice.active && voice.callNonce) {
      setExpanded(true);
    }
    if (!voice.active) {
      setExpanded(false);
      setFullscreenTarget(null);
      setShowSoundboard(false);
    }
  }, [voice.active, voice.callNonce]);

  useEffect(() => {
    const el = localVideoRef.current;
    if (!el) return;
    if (hasLocalVideo && localVideoStream) {
      el.srcObject = localVideoStream;
      void el.play().catch(() => undefined);
    } else {
      el.srcObject = null;
    }
  }, [localVideoStream, hasLocalVideo, expanded, voice.videoOn, voice.screenSharing, fullscreenTarget]);

  useEffect(() => {
    const el = remoteVideoRef.current;
    if (!el) return;
    if (hasRemoteVideo && remoteVideoStream && remoteMediaActive) {
      el.srcObject = remoteVideoStream;
      void el.play().catch(() => undefined);
    } else {
      el.srcObject = null;
    }
  }, [remoteVideoStream, hasRemoteVideo, remoteMediaActive, expanded, fullscreenTarget]);

  useEffect(() => {
    const el = remoteAudioRef.current;
    if (!el) return;
    if (voice.active && remoteAudioStream) {
      el.srcObject = remoteAudioStream;
      el.muted = voice.deafened;
      void el.play().catch(() => undefined);
    } else {
      el.srcObject = null;
    }
  }, [voice.active, remoteAudioStream, voice.deafened]);

  if (!voice.active) return null;

  const mins = String(Math.floor(voice.connectedSeconds / 60)).padStart(2, '0');
  const secs = String(voice.connectedSeconds % 60).padStart(2, '0');
  const isRinging = voice.callStatus === 'ringing';
  const statusSubtitle = voice.screenSharing
    ? `Compartiendo pantalla · ${mins}:${secs}`
    : isRinging
    ? 'Llamando...'
    : `${voice.contextName} · ${mins}:${secs}`;

  const triggerClip = (clipId: SoundboardClipId, label: string, emoji: string) => {
    playSoundboardClip(clipId, soundsEnabled);
    triggerHaptic(18);
    setActiveClipLabel(`${emoji} ${label}`);
    window.setTimeout(() => setActiveClipLabel(null), 1600);
  };

  const selfTint = getAvatarBackdrop(currentUser.avatar);
  const anyRemoteScreen = voice.participants.some((p) => p.screenSharing);

  return (
    <>
      <audio ref={remoteAudioRef} autoPlay playsInline muted={voice.deafened} className="hidden" />

      <div className="bg-[var(--dc-bg-sheet)] border-t border-[var(--dc-accent-mint)]/40 px-3 py-2 flex items-center justify-between gap-2 shrink-0 text-[var(--dc-text-primary)] shadow-xl">
        <button onClick={() => setExpanded(true)} className="text-left min-w-0 flex-1 cursor-pointer">
          <p className="text-xs font-bold text-[#23a55a] flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full bg-[#23a55a] animate-pulse" />
            <span>
              {voice.screenSharing
                ? 'Pantalla compartida'
                : voice.videoOn
                ? 'Videollamada'
                : isRinging
                ? 'Llamando'
                : 'Voz conectada'}{' '}
              · {mins}:{secs}
            </span>
          </p>
          <p className="text-[11.5px] text-[var(--dc-text-secondary)] truncate">
            {voice.channelName} / {voice.contextName}
          </p>
        </button>

        <div className="flex items-center gap-1">
          <button
            onClick={onToggleScreen}
            aria-label="Compartir pantalla"
            className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
              voice.screenSharing ? 'bg-[var(--dc-blurple)] text-white' : 'hover:bg-white/10 text-[var(--dc-text-primary)]'
            }`}
          >
            <Monitor className="w-4 h-4" />
          </button>
          <button
            onClick={onToggleVideo}
            aria-label="Alternar cámara"
            className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
              voice.videoOn ? 'bg-[#23a55a]/25 text-[#3dd67d]' : 'hover:bg-white/10 text-white'
            }`}
          >
            {voice.videoOn ? <Video className="w-4 h-4" /> : <VideoOff className="w-4 h-4" />}
          </button>
          <button
            onClick={onToggleMute}
            aria-label="Silenciar micrófono"
            className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
              voice.muted ? 'bg-[#f23f43]/20 text-[#f23f43]' : 'hover:bg-white/10 text-white'
            }`}
          >
            {voice.muted ? <MicOff className="w-4 h-4" /> : <Mic className="w-4 h-4" />}
          </button>
          <button
            onClick={onToggleDeafen}
            aria-label="Ensordecer audio"
            className={`w-9 h-9 rounded-full flex items-center justify-center cursor-pointer ${
              voice.deafened ? 'bg-[#f23f43]/20 text-[#f23f43]' : 'hover:bg-white/10 text-white'
            }`}
          >
            {voice.deafened ? (
              <HeadphoneOff className="w-4 h-4" />
            ) : (
              <Headphones className="w-4 h-4" />
            )}
          </button>
          <button
            onClick={onDisconnect}
            aria-label="Desconectar llamada"
            className="w-9 h-9 rounded-full bg-[#f23f43] hover:bg-[#d83337] text-white flex items-center justify-center cursor-pointer"
          >
            <PhoneOff className="w-4 h-4" />
          </button>
        </div>
      </div>

      {expanded && (
        <div className="fixed inset-0 z-50 bg-[var(--dc-bg-rail)] flex flex-col justify-between p-4 sm:p-5 overflow-y-auto">
          <div className="flex items-center justify-between gap-2 shrink-0">
            <div className="flex items-center gap-2.5 min-w-0">
              <div className="w-9 h-9 rounded-full bg-[#23a55a]/20 text-[#23a55a] flex items-center justify-center shrink-0">
                {voice.screenSharing ? (
                  <Monitor className="w-4.5 h-4.5" />
                ) : voice.videoOn ? (
                  <Video className="w-4.5 h-4.5" />
                ) : (
                  <Volume2 className="w-4.5 h-4.5" />
                )}
              </div>
              <div className="min-w-0">
                <h3 className="font-display font-bold text-lg text-white leading-tight truncate">
                  {voice.channelName}
                </h3>
                <p className="text-xs text-[#23a55a] font-semibold tabular-nums truncate">
                  {statusSubtitle}
                </p>
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              {activeClipLabel && (
                <span className="px-3 py-1 rounded-full bg-[var(--dc-blurple)]/25 border border-[var(--dc-accent-mint)]/40 text-xs font-bold text-white">
                  {activeClipLabel}
                </span>
              )}
              <button
                onClick={() => setExpanded(false)}
                className="px-3.5 py-1.5 rounded-full bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] border border-[var(--dc-border)] text-xs font-semibold text-white cursor-pointer"
              >
                Minimizar
              </button>
            </div>
          </div>

          <div
            className={`grid gap-3.5 max-w-5xl mx-auto w-full my-auto py-3 ${
              fullscreenTarget
                ? 'grid-cols-1'
                : voice.participants.length <= 1
                ? 'grid-cols-1 sm:grid-cols-2'
                : 'grid-cols-2 sm:grid-cols-3'
            }`}
          >
            {fullscreenTarget !== 'remote' && (
              <div
                className={`rounded-3xl border flex flex-col items-center justify-center gap-2.5 relative overflow-hidden transition-all ${
                  fullscreenTarget === 'local'
                    ? 'col-span-full h-[64vh] min-h-[280px] bg-black'
                    : voice.screenSharing && !anyRemoteScreen
                    ? 'col-span-full aspect-video max-h-[56vh]'
                    : 'aspect-video sm:aspect-square'
                } ${
                  !voice.muted
                    ? 'border-[#23a55a]/70 shadow-[0_0_24px_rgba(35,165,90,0.22)]'
                    : 'border-[var(--dc-border)]'
                }`}
                style={{
                  background: `radial-gradient(circle at 50% 42%, ${selfTint}66 0%, var(--dc-bg-card) 72%, var(--dc-bg-rail) 100%)`,
                }}
              >
                {hasLocalVideo && (
                  <video
                    ref={localVideoRef}
                    autoPlay
                    playsInline
                    muted
                    className={`absolute inset-0 w-full h-full ${
                      voice.screenSharing ? 'object-contain bg-black' : 'object-cover -scale-x-100'
                    }`}
                  />
                )}
                {hasLocalVideo && (
                  <button
                    type="button"
                    onClick={() =>
                      setFullscreenTarget((curr) => (curr === 'local' ? null : 'local'))
                    }
                    title={fullscreenTarget === 'local' ? 'Salir de pantalla completa' : 'Ampliar pantalla'}
                    className="absolute bottom-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/15 flex items-center justify-center cursor-pointer"
                  >
                    {fullscreenTarget === 'local' ? (
                      <Minimize2 className="w-4 h-4" />
                    ) : (
                      <Maximize2 className="w-4 h-4" />
                    )}
                  </button>
                )}
                {voice.videoOn && !voice.screenSharing && (
                  <div className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-black/65 border border-white/15 text-[11px] font-bold text-[#23a55a] flex items-center gap-1">
                    <Video className="w-3 h-3" />
                    <span>Cámara activa</span>
                  </div>
                )}
                {voice.screenSharing && (
                  <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-[var(--dc-blurple)] text-[11px] font-bold text-white flex items-center gap-1.5 shadow">
                    <Monitor className="w-3.5 h-3.5" />
                    <span>Compartiendo pantalla</span>
                  </div>
                )}
                {!hasLocalVideo && (
                  <div
                    className={`rounded-full p-1 transition-all ${
                      !voice.muted && !voice.deafened
                        ? 'ring-3 ring-[#23a55a] shadow-[0_0_22px_rgba(35,165,90,0.65)]'
                        : ''
                    }`}
                  >
                    <UserAvatar
                      avatar={currentUser.avatar}
                      customAvatarUrl={currentUser.customAvatarUrl}
                      size="xl"
                      showStatus={false}
                    />
                  </div>
                )}
                <div
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 z-10 ${
                    hasLocalVideo ? 'absolute bottom-3 left-3' : ''
                  }`}
                >
                  <span className="text-sm font-bold text-white">{currentUser.displayName} (Tú)</span>
                  {voice.muted && <MicOff className="w-3.5 h-3.5 text-[#f23f43]" />}
                  {voice.deafened && <HeadphoneOff className="w-3.5 h-3.5 text-[#f23f43]" />}
                </div>
              </div>
            )}

            {voice.participants.map((p, idx) => {
              if (fullscreenTarget === 'local') return null;
              if (fullscreenTarget === 'remote' && idx !== 0) return null;
              const pTint = getAvatarBackdrop(p.avatar);
              const isSpeaking = Boolean(p.speaking && !p.muted);
              const showRemoteVideoHere =
                idx === 0 && hasRemoteVideo && (Boolean(p.videoOn) || Boolean(p.screenSharing));
              const spotlightRemote =
                idx === 0 &&
                (fullscreenTarget === 'remote' ||
                  Boolean(p.screenSharing) ||
                  (showRemoteVideoHere && !voice.screenSharing));
              return (
                <div
                  key={p.id}
                  className={`rounded-3xl border flex flex-col items-center justify-center gap-2.5 relative overflow-hidden transition-all ${
                    fullscreenTarget === 'remote'
                      ? 'col-span-full h-[64vh] min-h-[280px] bg-black'
                      : spotlightRemote
                      ? 'col-span-full aspect-video max-h-[58vh]'
                      : 'aspect-video sm:aspect-square'
                  } ${
                    isSpeaking
                      ? 'border-[#23a55a]/75 shadow-[0_0_24px_rgba(35,165,90,0.25)]'
                      : 'border-[var(--dc-border)]'
                  }`}
                  style={{
                    background: `radial-gradient(circle at 50% 42%, ${pTint}66 0%, var(--dc-bg-card) 72%, var(--dc-bg-rail) 100%)`,
                  }}
                >
                  {showRemoteVideoHere && (
                    <video
                      ref={remoteVideoRef}
                      autoPlay
                      playsInline
                      muted
                      className={`absolute inset-0 w-full h-full ${
                        p.screenSharing ? 'object-contain bg-black' : 'object-cover'
                      }`}
                    />
                  )}
                  {showRemoteVideoHere && (
                    <button
                      type="button"
                      onClick={() =>
                        setFullscreenTarget((curr) => (curr === 'remote' ? null : 'remote'))
                      }
                      title={
                        fullscreenTarget === 'remote'
                          ? 'Salir de pantalla completa'
                          : 'Ampliar pantalla'
                      }
                      className="absolute bottom-3 right-3 z-20 w-10 h-10 rounded-full bg-black/70 hover:bg-black text-white border border-white/15 flex items-center justify-center cursor-pointer"
                    >
                      {fullscreenTarget === 'remote' ? (
                        <Minimize2 className="w-4 h-4" />
                      ) : (
                        <Maximize2 className="w-4 h-4" />
                      )}
                    </button>
                  )}
                  {p.screenSharing && (
                    <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-[var(--dc-blurple)] text-[11px] font-bold text-white flex items-center gap-1.5 shadow">
                      <Monitor className="w-3.5 h-3.5" />
                      <span>Pantalla en vivo</span>
                    </div>
                  )}
                  {p.videoOn && !p.screenSharing && (
                    <div className="absolute top-3 left-3 z-10 px-2.5 py-0.5 rounded-full bg-black/65 border border-white/15 text-[11px] font-bold text-sky-300 flex items-center gap-1">
                      <Video className="w-3 h-3" />
                      <span>Video en vivo</span>
                    </div>
                  )}
                  {!showRemoteVideoHere && (
                    <div
                      className={`rounded-full p-1 transition-all ${
                        isSpeaking ? 'ring-3 ring-[#23a55a] shadow-[0_0_22px_rgba(35,165,90,0.65)]' : ''
                      }`}
                    >
                      <UserAvatar
                        avatar={p.avatar}
                        customAvatarUrl={p.customAvatarUrl}
                        size="xl"
                        showStatus={false}
                      />
                    </div>
                  )}
                  <div
                    className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/65 z-10 ${
                      showRemoteVideoHere ? 'absolute bottom-3 left-3' : ''
                    }`}
                  >
                    <span className="text-sm font-bold text-white">{p.name}</span>
                    {p.muted && <MicOff className="w-3.5 h-3.5 text-[#f23f43]" />}
                  </div>
                </div>
              );
            })}
          </div>

          <div className="space-y-3 pb-3">
            {showSoundboard && (
              <div className="max-w-md mx-auto rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-3.5 space-y-2.5 animate-slideUp">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-1.5">
                    <Music className="w-4 h-4 text-[var(--dc-accent-mint)]" />
                    <span className="text-xs font-bold uppercase tracking-wider text-white">
                      Caja de resonancia (Soundboard)
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowSoundboard(false)}
                    className="text-zinc-400 hover:text-white cursor-pointer"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {SOUNDBOARD_CLIPS.map((clip) => (
                    <button
                      key={clip.id}
                      type="button"
                      onClick={() => triggerClip(clip.id, clip.label, clip.emoji)}
                      className="p-2.5 rounded-xl bg-[var(--dc-bg-elevated)] hover:brightness-110 border border-[var(--dc-border)] flex flex-col items-center gap-1 cursor-pointer active:scale-95 transition-transform"
                    >
                      <span className="text-xl">{clip.emoji}</span>
                      <span className="text-[11px] font-bold text-white">{clip.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            )}

            <div className="flex items-center justify-center gap-2.5 sm:gap-3">
              <button
                onClick={onToggleVideo}
                title={voice.videoOn ? 'Apagar cámara' : 'Encender cámara'}
                className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  voice.videoOn ? 'bg-white text-black' : 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] text-white'
                }`}
              >
                {voice.videoOn ? <Video className="w-5 h-5" /> : <VideoOff className="w-5 h-5" />}
              </button>
              <button
                onClick={onToggleScreen}
                title="Compartir pantalla"
                className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  voice.screenSharing ? 'bg-[var(--dc-blurple)] text-white' : 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] text-white'
                }`}
              >
                <Monitor className="w-5 h-5" />
              </button>
              {onOpenScreenStudio && (
                <button
                  onClick={onOpenScreenStudio}
                  title="Estudio (Pizarra / Captura / Video en vivo)"
                  className="w-12 h-12 rounded-full bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] text-white flex items-center justify-center cursor-pointer transition-colors"
                >
                  <PenTool className="w-5 h-5" />
                </button>
              )}
              <button
                onClick={() => setShowSoundboard((s) => !s)}
                title="Caja de resonancia"
                className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  showSoundboard ? 'bg-[var(--dc-blurple)] text-white' : 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] text-white'
                }`}
              >
                <Music className="w-5 h-5" />
              </button>
              <button
                onClick={onToggleMute}
                title={voice.muted ? 'Activar micrófono' : 'Silenciar micrófono'}
                className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  voice.muted ? 'bg-[#f23f43]/20 text-[#f23f43] border border-[#f23f43]/40' : 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] text-white'
                }`}
              >
                {voice.muted ? <MicOff className="w-5 h-5" /> : <Mic className="w-5 h-5" />}
              </button>
              <button
                onClick={onToggleDeafen}
                title={voice.deafened ? 'Activar audio' : 'Ensordecer'}
                className={`w-12 h-12 rounded-full flex items-center justify-center cursor-pointer transition-colors ${
                  voice.deafened ? 'bg-[#f23f43]/20 text-[#f23f43] border border-[#f23f43]/40' : 'bg-[var(--dc-bg-card)] hover:bg-[var(--dc-bg-elevated)] text-white'
                }`}
              >
                {voice.deafened ? (
                  <HeadphoneOff className="w-5 h-5" />
                ) : (
                  <Headphones className="w-5 h-5" />
                )}
              </button>
              <button
                onClick={() => {
                  setExpanded(false);
                  onDisconnect();
                }}
                title="Colgar llamada"
                className="w-14 h-12 rounded-full bg-[#f23f43] hover:bg-[#d83337] text-white flex items-center justify-center cursor-pointer shadow-lg"
              >
                <PhoneOff className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

const SERVER_ICON_COLORS = [
  '#059669',
  '#23a55a',
  '#5865F2',
  '#ec4899',
  '#f59e0b',
  '#06b6d4',
  '#9333ea',
  '#ef4444',
];

const SERVER_ICON_EMOJIS = ['', '🚀', '🎮', '⚡', '💻', '🔥', '👑', '🎧'];

const DEFAULT_STARTER_ROLES: ServerRole[] = [
  {
    id: 'role-owner',
    name: '👑 Owner',
    color: '#f59e0b',
    hoist: true,
    permissions: ['Administrador'],
  },
  {
    id: 'role-staff',
    name: '🛡️ Staff',
    color: '#38bdf8',
    hoist: true,
    permissions: [
      'Gestionar canales',
      'Gestionar mensajes',
      'Expulsar miembros',
      'Fijar mensajes',
    ],
  },
  {
    id: 'role-mod',
    name: '⚔️ Moderador',
    color: '#a855f7',
    hoist: true,
    permissions: ['Gestionar mensajes', 'Fijar mensajes'],
  },
  {
    id: 'role-member',
    name: '🎮 Miembro',
    color: '#4ade80',
    hoist: false,
    permissions: ['Leer canales', 'Enviar mensajes'],
  },
  {
    id: 'role-everyone',
    name: '@everyone',
    color: '#b5bac1',
    hoist: false,
    permissions: ['Leer canales', 'Enviar mensajes'],
  },
];

const ROLE_SWATCH_COLORS = ['#f59e0b', '#38bdf8', '#4ade80', '#f472b6', '#a855f7', '#ef4444'];

const downscaleIconFile = (file: File): Promise<string> =>
  new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('read_error'));
    reader.onload = () => {
      const raw = typeof reader.result === 'string' ? reader.result : '';
      if (!raw) {
        reject(new Error('empty'));
        return;
      }
      if (file.type === 'image/gif' || file.type === 'image/svg+xml' || raw.length < 180000) {
        resolve(raw);
        return;
      }
      const img = new Image();
      img.onload = () => {
        try {
          const maxSide = 256;
          const scale = Math.min(1, maxSide / Math.max(img.width || maxSide, img.height || maxSide));
          const w = Math.max(1, Math.round(img.width * scale));
          const h = Math.max(1, Math.round(img.height * scale));
          const canvas = document.createElement('canvas');
          canvas.width = w;
          canvas.height = h;
          const ctx = canvas.getContext('2d');
          if (!ctx) {
            resolve(raw);
            return;
          }
          ctx.drawImage(img, 0, 0, w, h);
          resolve(canvas.toDataURL('image/png', 0.9));
        } catch {
          resolve(raw);
        }
      };
      img.onerror = () => resolve(raw);
      img.src = raw;
    };
    reader.readAsDataURL(file);
  });

/* ---------------- CREATE SERVER MODAL ---------------- */
type CreateServerPreset = {
  id: 'gaming' | 'estudio' | 'creadores' | 'amigos' | 'club' | 'local';
  label: string;
  templateId: ServerTemplateId;
  emoji: string;
  accentColor: string;
  defaultName: string;
  gradientClass: string;
};

const CREATE_SERVER_PRESETS: CreateServerPreset[] = [
  {
    id: 'gaming',
    label: 'Gaming',
    templateId: 'gaming',
    emoji: '🎮',
    accentColor: '#7c3aed',
    defaultName: 'Squad Gaming',
    gradientClass: 'bg-[#2a2146] hover:bg-[#332856] border border-purple-500/35',
  },
  {
    id: 'estudio',
    label: 'Estudio',
    templateId: 'study',
    emoji: '📖',
    accentColor: '#7c3aed',
    defaultName: 'Estudio',
    gradientClass: 'bg-[#34234e] hover:bg-[#3e2a5e] border border-purple-500/35',
  },
  {
    id: 'creadores',
    label: 'Creadores',
    templateId: 'art',
    emoji: '🎨',
    accentColor: '#7c3aed',
    defaultName: 'Creadores',
    gradientClass: 'bg-[#2e2040] hover:bg-[#392750] border border-purple-500/30',
  },
  {
    id: 'amigos',
    label: 'Amigos',
    templateId: 'friends',
    emoji: '👥',
    accentColor: '#7c3aed',
    defaultName: 'Solo Amigos',
    gradientClass: 'bg-[#222238] hover:bg-[#2a2a44] border border-purple-500/30',
  },
  {
    id: 'club',
    label: 'Club',
    templateId: 'community',
    emoji: '🏆',
    accentColor: '#7c3aed',
    defaultName: 'Club',
    gradientClass: 'bg-[#31224a] hover:bg-[#3c2a5a] border border-purple-500/35',
  },
  {
    id: 'local',
    label: 'Local',
    templateId: 'community',
    emoji: '📍',
    accentColor: '#7c3aed',
    defaultName: 'Comunidad Local',
    gradientClass: 'bg-[#362247] hover:bg-[#432b57] border border-purple-500/35',
  },
];

export const CreateServerModal: React.FC<{
  open: boolean;
  initialTemplate?: ServerTemplateId;
  onClose: () => void;
  onCreate: (payload: CreateServerPayload) => void;
  onJoinServer?: (serverIdOrInvite: string) => Promise<boolean>;
}> = ({ open, initialTemplate = 'friends', onClose, onCreate, onJoinServer }) => {
  const [step, setStep] = useState<'template' | 'audience' | 'customize' | 'join'>('template');
  const [name, setName] = useState('');
  const [templateId, setTemplateId] = useState<ServerTemplateId>(initialTemplate);
  const [audience, setAudience] = useState<'friends' | 'community'>(
    initialTemplate === 'gaming' || initialTemplate === 'community' ? 'community' : 'friends'
  );
  const [accentColor, setAccentColor] = useState('#7c3aed');
  const [customEmoji, setCustomEmoji] = useState('🚀');
  const [customIconUrl, setCustomIconUrl] = useState<string | undefined>(undefined);
  const [iconError, setIconError] = useState<string | null>(null);
  const [inviteValue, setInviteValue] = useState('');
  const [joining, setJoining] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const backdropDownRef = useRef(false);

  useEffect(() => {
    if (!open) return;
    setStep('template');
    setTemplateId(initialTemplate);
    setAudience(
      initialTemplate === 'gaming' || initialTemplate === 'community' ? 'community' : 'friends'
    );
    setName('');
    setAccentColor(initialTemplate === 'gaming' ? '#7c3aed' : '#8b5cf6');
    setCustomEmoji(initialTemplate === 'gaming' ? '🎮' : '🚀');
    setCustomIconUrl(undefined);
    setIconError(null);
    setInviteValue('');
    setJoining(false);
    setJoinError(null);
  }, [open, initialTemplate]);

  if (!open) return null;

  const placeholder = templateId === 'gaming' ? 'Squad Gaming' : 'Mi espacio';

  const handleIconFile = async (file: File) => {
    setIconError(null);
    try {
      const dataUrl = await downscaleIconFile(file);
      setCustomIconUrl(dataUrl);
    } catch {
      setIconError('No se pudo cargar esa imagen. Prueba con PNG o JPG.');
    }
  };

  const selectTemplatePreset = (preset: CreateServerPreset) => {
    setTemplateId(preset.templateId);
    setAccentColor(preset.accentColor);
    setCustomEmoji(preset.emoji);
    setName(preset.defaultName);
    setStep('audience');
  };

  const submitCreate = (e: React.FormEvent) => {
    e.preventDefault();
    const finalName = name.trim() || placeholder;
    onCreate({
      name: finalName,
      templateId,
      audience,
      accentColor,
      customIconUrl,
      customEmoji: customIconUrl ? undefined : customEmoji || undefined,
      chatTheme: 'black',
      chatMessageStyle: 'classic',
      includeBots: false,
      includeStarterRoles: true,
      includeVoiceChannels: true,
      starterRoles: DEFAULT_STARTER_ROLES.map((r) => ({ ...r, permissions: [...r.permissions] })),
    });
    setName('');
    onClose();
  };

  const submitJoin = async (e: React.FormEvent) => {
    e.preventDefault();
    const clean = inviteValue.trim();
    if (!clean || joining) return;
    if (!onJoinServer) {
      setJoinError('No disponible en este momento.');
      return;
    }
    setJoinError(null);
    setJoining(true);
    try {
      const ok = await onJoinServer(clean);
      if (ok) {
        setInviteValue('');
        onClose();
      } else {
        setJoinError('No encontramos un servidor con esa invitación o ID.');
      }
    } finally {
      setJoining(false);
    }
  };

  const renderSpaceHeroArt = () => (
    <svg viewBox="0 0 130 96" className="w-[116px] h-[84px] shrink-0 drop-shadow-[0_0_18px_rgba(168,85,247,0.6)]" aria-hidden="true">
      <defs>
        <linearGradient id="crystalCore" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#67e8f9" />
          <stop offset="50%" stopColor="#f8fafc" />
          <stop offset="100%" stopColor="#e879f9" />
        </linearGradient>
        <linearGradient id="orbitRing" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#818cf8" stopOpacity="0.2" />
          <stop offset="50%" stopColor="#c084fc" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#f472b6" stopOpacity="0.35" />
        </linearGradient>
      </defs>
      {/* Ambient sparkles & moons */}
      <circle cx="24" cy="22" r="5" fill="#c084fc" opacity="0.8" />
      <circle cx="95" cy="18" r="2.2" fill="#e9d5ff" />
      <circle cx="109" cy="40" r="3" fill="#a855f7" />
      <circle cx="34" cy="75" r="4.5" fill="#6366f1" opacity="0.85" />
      <path d="M98 63 L101 70 L108 73 L101 76 L98 83 L95 76 L88 73 L95 70 Z" fill="#f472b6" />
      <path d="M22 44 L23.5 47.5 L27 49 L23.5 50.5 L22 54 L20.5 50.5 L17 49 L20.5 47.5 Z" fill="#a5f3fc" />
      {/* Outer orbit rings */}
      <ellipse cx="64" cy="48" rx="44" ry="15" transform="rotate(-18 64 48)" fill="none" stroke="url(#orbitRing)" strokeWidth="2.5" />
      <ellipse cx="64" cy="48" rx="34" ry="11" transform="rotate(-18 64 48)" fill="none" stroke="#e9d5ff" strokeWidth="1.2" opacity="0.55" />
      {/* Center multifaceted cosmic crystal */}
      <polygon points="64,25 81,36 79,57 64,69 47,57 46,36" fill="url(#crystalCore)" />
      <polygon points="64,25 81,36 64,46 46,36" fill="#ffffff" opacity="0.65" />
      <polygon points="64,46 81,36 79,57 64,69" fill="#f0abfc" opacity="0.6" />
      <polygon points="46,36 64,46 64,69 47,57" fill="#67e8f9" opacity="0.55" />
    </svg>
  );

  const renderTileIcon = (id: CreateServerPreset['id']) => {
    switch (id) {
      case 'gaming':
        return (
          <svg viewBox="0 0 80 56" className="w-[74px] h-[52px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]" aria-hidden="true">
            <defs>
              <linearGradient id="padGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#d8ccff" />
                <stop offset="100%" stopColor="#8f78ff" />
              </linearGradient>
            </defs>
            <path
              d="M22 14 H58 C66 14 72 21 74 33 C75.5 42 71 48 64 48 C59 48 56 44 53 39 H27 C24 44 21 48 16 48 C9 48 4.5 42 6 33 C8 21 14 14 22 14 Z"
              fill="url(#padGrad)"
            />
            <rect x="20" y="24" width="12" height="4" rx="2" fill="#4f39b8" />
            <rect x="24" y="20" width="4" height="12" rx="2" fill="#4f39b8" />
            <circle cx="53" cy="22" r="2.6" fill="#34d399" />
            <circle cx="59" cy="27" r="2.6" fill="#f472b6" />
            <circle cx="53" cy="32" r="2.6" fill="#60a5fa" />
            <circle cx="47" cy="27" r="2.6" fill="#fde047" />
          </svg>
        );
      case 'estudio':
        return (
          <svg viewBox="0 0 80 56" className="w-[72px] h-[50px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]" aria-hidden="true">
            <path d="M12 13 C22 10 33 12 40 18 L40 46 C33 41 22 40 12 43 Z" fill="#f8f5ff" />
            <path d="M68 13 C58 10 47 12 40 18 L40 46 C47 41 58 40 68 43 Z" fill="#ddd6fe" />
            <path d="M10 17 L12 13 L12 43 L40 46 L68 43 L68 13 L70 17 L70 46 L40 49 L10 46 Z" fill="#a78bfa" opacity="0.65" />
          </svg>
        );
      case 'creadores':
        return (
          <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0 drop-shadow" aria-hidden="true">
            <path
              d="M18 4 C10.3 4 4 9.8 4 17 C4 24.2 9.8 29 15.5 29 C17.3 29 18.5 27.9 18.5 26.5 C18.5 25.6 18 24.8 18 24 C18 22.8 19 22 20.4 22 H24 C28.4 22 32 18.6 32 14.5 C32 8.7 25.8 4 18 4 Z"
              fill="#e9d5ff"
            />
            <circle cx="11.5" cy="14" r="2.1" fill="#f472b6" />
            <circle cx="17.5" cy="10.5" r="2.1" fill="#60a5fa" />
            <circle cx="24" cy="13.5" r="2.1" fill="#facc15" />
            <path d="M9 28 L25 12" stroke="#f8fafc" strokeWidth="3" strokeLinecap="round" />
            <path d="M6.5 30.5 L10 26.5 L11.5 28 Z" fill="#c084fc" />
          </svg>
        );
      case 'amigos':
        return (
          <svg viewBox="0 0 40 32" className="w-8 h-7 shrink-0 drop-shadow" aria-hidden="true">
            <circle cx="11" cy="12" r="4" fill="#c4b5fd" opacity="0.8" />
            <path d="M4 25 C4 20.5 7 18 11 18 C14 18 16.5 19.5 17.5 22" fill="#c4b5fd" opacity="0.8" />
            <circle cx="29" cy="12" r="4" fill="#c4b5fd" opacity="0.8" />
            <path d="M36 25 C36 20.5 33 18 29 18 C26 18 23.5 19.5 22.5 22" fill="#c4b5fd" opacity="0.8" />
            <circle cx="20" cy="10.5" r="5" fill="#f3e8ff" />
            <path d="M10.5 27 C10.5 21.5 14.5 18.5 20 18.5 C25.5 18.5 29.5 21.5 29.5 27 Z" fill="#f3e8ff" />
          </svg>
        );
      case 'club':
        return (
          <svg viewBox="0 0 72 64" className="w-[62px] h-[54px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]" aria-hidden="true">
            <path d="M18 14 H10 C8 14 7 16 7 19 C7 25 11 29 19 30" fill="none" stroke="#d8b4fe" strokeWidth="4" strokeLinecap="round" />
            <path d="M54 14 H62 C64 14 65 16 65 19 C65 25 61 29 53 30" fill="none" stroke="#d8b4fe" strokeWidth="4" strokeLinecap="round" />
            <path d="M18 10 H54 V24 C54 34 46 41 36 41 C26 41 18 34 18 24 Z" fill="#ede9fe" />
            <polygon points="36,16 38.6,21.4 44.5,22.2 40.2,26.3 41.2,32.2 36,29.4 30.8,32.2 31.8,26.3 27.5,22.2 33.4,21.4" fill="#a855f7" opacity="0.55" />
            <rect x="32" y="40" width="8" height="10" fill="#d8b4fe" />
            <rect x="22" y="49" width="28" height="6" rx="2.5" fill="#f3e8ff" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 64 64" className="w-[56px] h-[56px] drop-shadow-[0_8px_14px_rgba(0,0,0,0.28)]" aria-hidden="true">
            <path
              d="M32 6 C20 6 11 15 11 27 C11 41 28 56 31 58.5 C31.6 59 32.4 59 33 58.5 C36 56 53 41 53 27 C53 15 44 6 32 6 Z"
              fill="#e9d5ff"
            />
            <circle cx="32" cy="26" r="13.5" fill="#2e1065" />
            <circle cx="32" cy="23.5" r="3" fill="#f8fafc" />
            <path d="M26.5 32.5 C26.5 29.5 29 28 32 28 C35 28 37.5 29.5 37.5 32.5 Z" fill="#f8fafc" />
            <circle cx="24" cy="24.5" r="2.2" fill="#c4b5fd" />
            <circle cx="40" cy="24.5" r="2.2" fill="#c4b5fd" />
          </svg>
        );
    }
  };

  return (
    <div
      onMouseDown={(e) => {
        backdropDownRef.current = e.target === e.currentTarget;
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget && backdropDownRef.current) {
          onClose();
        }
        backdropDownRef.current = false;
      }}
      className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        onMouseDown={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-t-[28px] sm:rounded-[28px] bg-[#101017] border border-white/[0.1] shadow-2xl h-[92dvh] sm:h-auto sm:max-h-[92dvh] flex flex-col overflow-hidden text-white"
      >
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          className="sr-only"
          onClick={(e) => e.stopPropagation()}
          onChange={(e) => {
            e.stopPropagation();
            const f = e.target.files?.[0];
            if (f) void handleIconFile(f);
            e.target.value = '';
          }}
        />

        {/* Top Bar: Back Chevron + Centered Title */}
        <div className="px-4 pt-4 pb-3 flex items-center justify-between shrink-0">
          <button
            type="button"
            onClick={() => {
              if (step === 'template') onClose();
              else if (step === 'audience') setStep('template');
              else if (step === 'customize') setStep('audience');
              else setStep('template');
            }}
            aria-label={step === 'template' ? 'Cerrar' : 'Volver'}
            className="w-9 h-9 rounded-full hover:bg-white/[0.08] text-purple-400 hover:text-purple-300 flex items-center justify-center cursor-pointer transition-colors"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <h2 className="font-display font-bold text-[19px] tracking-tight text-white">
            Nuevo Espacio
          </h2>

          <div className="w-9" />
        </div>

        {step === 'template' && (
          <div className="flex-1 min-h-0 overflow-y-auto px-4 pb-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              {/* Hero Card: Crear espacio desde cero */}
              <button
                type="button"
                onClick={() => {
                  setTemplateId('custom');
                  setAccentColor('#7c3aed');
                  setCustomEmoji('🚀');
                  setName('');
                  setStep('audience');
                }}
                className="w-full rounded-[20px] border border-purple-500/35 bg-[#1a1628] hover:bg-[#211c33] px-5 py-4 flex items-center justify-between gap-3 text-left transition-colors active:scale-[0.985] cursor-pointer"
              >
                <span className="font-display font-bold text-[19px] leading-[1.15] text-white tracking-tight">
                  Crear
                  <br />
                  espacio
                  <br />
                  desde cero
                </span>
                {renderSpaceHeroArt()}
              </button>

              {/* Row 1: Gaming & Estudio */}
              <div className="grid grid-cols-2 gap-3">
                {CREATE_SERVER_PRESETS.slice(0, 2).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => selectTemplatePreset(preset)}
                    className={`rounded-[20px] ${preset.gradientClass} h-[120px] px-3 py-3 flex flex-col items-center justify-center gap-2 active:scale-[0.97] transition-all cursor-pointer`}
                  >
                    {renderTileIcon(preset.id)}
                    <span className="font-display font-semibold text-[15px] text-white leading-none">
                      {preset.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Row 2: Creadores & Amigos */}
              <div className="grid grid-cols-2 gap-3">
                {CREATE_SERVER_PRESETS.slice(2, 4).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => selectTemplatePreset(preset)}
                    className={`rounded-[16px] ${preset.gradientClass} h-[54px] px-3.5 flex items-center justify-center gap-2.5 active:scale-[0.97] transition-all cursor-pointer`}
                  >
                    {renderTileIcon(preset.id)}
                    <span className="font-display font-semibold text-[14.5px] text-white leading-none">
                      {preset.label}
                    </span>
                  </button>
                ))}
              </div>

              {/* Row 3: Club & Local */}
              <div className="grid grid-cols-2 gap-3">
                {CREATE_SERVER_PRESETS.slice(4, 6).map((preset) => (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => selectTemplatePreset(preset)}
                    className={`rounded-[20px] ${preset.gradientClass} h-[120px] px-3 py-3 flex flex-col items-center justify-center gap-1.5 active:scale-[0.97] transition-all cursor-pointer`}
                  >
                    {renderTileIcon(preset.id)}
                    <span className="font-display font-semibold text-[15px] text-white leading-none">
                      {preset.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* Bottom Invite CTA */}
            <div className="pt-2 space-y-2.5 text-center shrink-0">
              <p className="text-[13px] text-zinc-400">¿Ya eres parte de una comunidad?</p>
              <button
                type="button"
                onClick={() => setStep('join')}
                className="w-full h-11 rounded-2xl bg-[#181722] hover:bg-[#211f2e] border border-white/[0.12] px-4 flex items-center justify-center gap-2.5 text-[14px] font-semibold text-zinc-100 transition-all active:scale-[0.985] cursor-pointer"
              >
                <span>Tengo un código de invitación</span>
                <Ticket className="w-4 h-4 text-zinc-400" />
              </button>
            </div>
          </div>
        )}

        {step === 'audience' && (
          <div className="flex-1 min-h-0 overflow-y-auto px-5 pb-6 space-y-5">
            <div className="text-center space-y-1.5 pt-2">
              <h3 className="font-display font-bold text-[21px] text-white">
                Cuéntanos sobre tu espacio
              </h3>
              <p className="text-[13px] text-zinc-400 leading-snug">
                ¿Este nuevo espacio es para tus amigos cercanos o para toda una comunidad?
              </p>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={() => {
                  setAudience('community');
                  setStep('customize');
                }}
                className="w-full rounded-2xl bg-[#171624] hover:bg-[#211e33] border border-purple-500/35 px-4 py-4 flex items-center gap-3.5 text-left transition-all cursor-pointer"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center shrink-0">
                  <Globe className="w-5 h-5 text-white" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-[15px] text-white">
                    Para un club o una comunidad
                  </p>
                  <p className="text-xs text-zinc-400">Canales públicos, roles y eventos</p>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-500" />
              </button>

              <button
                type="button"
                onClick={() => {
                  setAudience('friends');
                  setStep('customize');
                }}
                className="w-full rounded-2xl bg-[#171624] hover:bg-[#211e33] border border-purple-500/35 px-4 py-4 flex items-center gap-3.5 text-left transition-all cursor-pointer"
              >
                <span className="w-10 h-10 rounded-xl bg-gradient-to-br from-fuchsia-500 to-purple-600 flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5 text-white" />
                </span>
                <div className="flex-1 min-w-0">
                  <p className="font-display font-semibold text-[15px] text-white">
                    Para mí y mis amigos
                  </p>
                  <p className="text-xs text-zinc-400">Un espacio privado para conversar y jugar</p>
                </div>
                <ChevronRight className="w-4 h-4 text-zinc-500" />
              </button>
            </div>

            <p className="text-center text-xs text-zinc-400">
              ¿Tienes dudas? Puedes{' '}
              <button
                type="button"
                onClick={() => setStep('customize')}
                className="text-purple-400 hover:underline font-semibold cursor-pointer"
              >
                omitir este paso.
              </button>
            </p>
          </div>
        )}

        {step === 'customize' && (
          <form onSubmit={submitCreate} className="flex-1 min-h-0 overflow-y-auto px-5 pb-6 space-y-5">
            <div className="text-center space-y-1.5 pt-2">
              <h3 className="font-display font-bold text-[21px] text-white">
                Personaliza tu espacio
              </h3>
              <p className="text-[13px] text-zinc-400 leading-snug">
                Dale nombre e icono a tu servidor. Siempre podrás cambiarlos más adelante.
              </p>
            </div>

            <div className="flex flex-col items-center">
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  fileRef.current?.click();
                }}
                aria-label="Subir icono del servidor"
                className="relative w-24 h-24 rounded-full border-2 border-dashed border-purple-400/60 hover:border-purple-300 bg-[#171624] flex flex-col items-center justify-center gap-1 text-zinc-200 transition-colors cursor-pointer"
              >
                {customIconUrl ? (
                  <img
                    src={customIconUrl}
                    alt="Icono del servidor"
                    className="w-full h-full rounded-full object-cover"
                  />
                ) : (
                  <>
                    <Camera className="w-6 h-6 text-purple-300" />
                    <span className="text-[11px] font-bold tracking-wide text-purple-200">
                      SUBIR
                    </span>
                  </>
                )}
                <span className="absolute -top-0.5 -right-0.5 w-7 h-7 rounded-full bg-purple-600 text-white flex items-center justify-center shadow">
                  <Plus className="w-4 h-4" />
                </span>
              </button>
              {iconError && <p className="text-xs text-rose-400 mt-2">{iconError}</p>}
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-zinc-300 block">
                Nombre del espacio
              </label>
              <input
                type="text"
                autoFocus
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={placeholder}
                className="w-full h-11 rounded-xl bg-[#181722] border border-white/15 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500"
              />
            </div>

            <p className="text-xs text-zinc-500 leading-snug">
              Al crear un espacio, aceptas las{' '}
              <span className="text-purple-400">Directivas de la Comunidad</span> de Primordial.
            </p>

            <button
              type="submit"
              className="w-full h-11 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] hover:brightness-110 text-white font-display font-bold text-sm shadow-[0_8px_22px_-6px_rgba(147,51,234,0.65)] cursor-pointer transition-all"
            >
              Crear espacio
            </button>
          </form>
        )}

        {step === 'join' && (
          <form onSubmit={submitJoin} className="flex-1 min-h-0 overflow-y-auto px-5 pb-6 space-y-5">
            <div className="text-center space-y-1.5 pt-2">
              <h3 className="font-display font-bold text-[21px] text-white">
                Unirse con invitación
              </h3>
              <p className="text-[13px] text-zinc-400 leading-snug">
                Introduce un código de invitación o el ID del espacio al que quieras unirte.
              </p>
            </div>

            <div className="space-y-1.5">
              <label className="text-[13px] font-semibold text-zinc-300 block">
                Código de invitación o ID
              </label>
              <input
                type="text"
                autoFocus
                value={inviteValue}
                onChange={(e) => {
                  setInviteValue(e.target.value);
                  if (joinError) setJoinError(null);
                }}
                placeholder="https://primordial.gg/..."
                className="w-full h-11 rounded-xl bg-[#181722] border border-white/15 px-3.5 text-sm text-white placeholder:text-zinc-500 focus:outline-none focus:border-purple-500"
              />
              {joinError && <p className="text-xs text-[#f23f43] font-semibold">{joinError}</p>}
            </div>

            <button
              type="submit"
              disabled={joining || !inviteValue.trim()}
              className="w-full h-11 rounded-full bg-gradient-to-r from-[#7c3aed] to-[#a855f7] hover:brightness-110 disabled:opacity-45 text-white font-display font-bold text-sm shadow-[0_8px_22px_-6px_rgba(147,51,234,0.65)] cursor-pointer transition-all"
            >
              {joining ? 'Uniéndose...' : 'Unirse al espacio'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

/* ---------------- DISCOVER SERVERS MODAL ---------------- */
export const DiscoverModal: React.FC<{
  open: boolean;
  onClose: () => void;
  discoverableServers?: Server[];
  joinedServerIds?: string[];
  onLoadServers?: () => Promise<Server[]>;
  onJoinServer?: (serverIdOrInvite: string) => Promise<boolean>;
  onOpenCreateServer?: () => void;
}> = ({
  open,
  onClose,
  discoverableServers = [],
  joinedServerIds = [],
  onLoadServers,
  onJoinServer,
  onOpenCreateServer,
}) => {
  const [q, setQ] = useState('');
  const [inviteCode, setInviteCode] = useState('');
  const [servers, setServers] = useState<Server[]>(discoverableServers);
  const [loading, setLoading] = useState(false);
  const [joinError, setJoinError] = useState<string | null>(null);

  const onLoadServersRef = useRef(onLoadServers);
  useEffect(() => {
    onLoadServersRef.current = onLoadServers;
  }, [onLoadServers]);

  useEffect(() => {
    if (!open) return;
    setJoinError(null);
    const mergeWithCurated = (cloudList: Server[]) => {
      const merged = [...CURATED_PUBLIC_SERVERS];
      for (const s of cloudList) {
        if (!merged.some((m) => m.id === s.id)) {
          merged.push(s);
        }
      }
      return merged;
    };

    if (!onLoadServersRef.current) {
      setServers(mergeWithCurated(discoverableServers));
      return;
    }
    let cancelled = false;
    setLoading(true);
    onLoadServersRef.current()
      .then((res) => {
        if (!cancelled) setServers(mergeWithCurated(res));
      })
      .catch(() => {
        if (!cancelled) setServers(mergeWithCurated([]));
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open]);

  if (!open) return null;

  const lowerQ = q.trim().toLowerCase();
  const filtered = servers.filter(
    (s) =>
      !lowerQ ||
      s.name.toLowerCase().includes(lowerQ) ||
      (s.description || '').toLowerCase().includes(lowerQ)
  );

  const handleJoin = async (idOrInvite: string) => {
    if (!onJoinServer) return;
    setJoinError(null);
    const ok = await onJoinServer(idOrInvite);
    if (!ok) {
      setJoinError('No se encontró ese servidor o código de invitación.');
      return;
    }
    setQ('');
    setInviteCode('');
    onClose();
  };

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md rounded-3xl bg-[var(--dc-bg-sheet)] border border-[var(--dc-border)] p-5 space-y-4 max-h-[85vh] flex flex-col"
      >
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#23a55a]" />
            <h3 className="font-display font-bold text-lg text-[var(--dc-text-primary)]">
              Descubrir y unirse a servidores
            </h3>
          </div>
          <button onClick={onClose} className="p-1 text-[var(--dc-text-muted)] cursor-pointer">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Invite code bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (inviteCode.trim()) void handleJoin(inviteCode.trim());
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={inviteCode}
            onChange={(e) => setInviteCode(e.target.value)}
            placeholder="Código o ID de invitación (ej. srv-...)"
            className="flex-1 bg-[var(--dc-bg-input)] border border-[var(--dc-border)] rounded-xl px-3 py-2 text-xs text-[var(--dc-text-primary)] focus:outline-none focus:border-[var(--dc-accent-mint)]"
          />
          <button
            type="submit"
            disabled={!inviteCode.trim()}
            className="px-3.5 py-2 rounded-xl dc-btn-primary text-xs font-bold disabled:opacity-40 cursor-pointer whitespace-nowrap"
          >
            Unirse por ID
          </button>
        </form>

        <div className="flex items-center gap-2 bg-[var(--dc-bg-input)] rounded-xl px-3 py-2 border border-[var(--dc-border)] focus-within:border-[var(--dc-accent-mint)]">
          <Search className="w-4 h-4 text-[var(--dc-text-muted)] shrink-0" />
          <input
            type="text"
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Buscar servidores creados por usuarios..."
            className="flex-1 bg-transparent text-sm text-[var(--dc-text-primary)] focus:outline-none"
          />
          {q && (
            <button
              type="button"
              onClick={() => setQ('')}
              className="text-[var(--dc-text-muted)] hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {joinError && (
          <p className="text-xs font-semibold text-rose-400 bg-rose-500/10 border border-rose-500/25 rounded-xl px-3 py-2">
            {joinError}
          </p>
        )}

        <div className="flex-1 overflow-y-auto space-y-2.5">
          {loading ? (
            <p className="text-xs text-[var(--dc-text-muted)] text-center py-6">
              Cargando servidores reales...
            </p>
          ) : filtered.length === 0 ? (
            <div className="rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] p-5 text-center space-y-3">
              <p className="text-sm font-semibold text-[var(--dc-text-primary)]">
                No hay servidores públicos disponibles aún
              </p>
              <p className="text-xs text-[var(--dc-text-muted)]">
                Crea tu propio servidor o pide el ID de invitación a otro usuario real.
              </p>
              {onOpenCreateServer && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenCreateServer();
                  }}
                  className="px-4 py-2 rounded-full dc-btn-primary text-xs font-bold cursor-pointer"
                >
                  Crear mi servidor
                </button>
              )}
            </div>
          ) : (
            filtered.map((srv) => {
              const alreadyJoined = joinedServerIds.includes(srv.id);
              return (
                <div
                  key={srv.id}
                  className="p-3 rounded-2xl bg-[var(--dc-bg-card)] border border-[var(--dc-border)] flex items-center justify-between gap-3"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div
                      className="w-12 h-12 rounded-2xl overflow-hidden border border-white/15 shrink-0 flex items-center justify-center font-display font-bold text-white"
                      style={{ backgroundColor: srv.accentColor }}
                    >
                      {srv.customIconUrl ? (
                        <SafeImage src={srv.customIconUrl} alt={srv.name} className="w-full h-full object-cover" />
                      ) : (
                        <span>{srv.customEmoji || srv.shortCode}</span>
                      )}
                    </div>
                    <div className="min-w-0">
                      <p className="font-bold text-sm text-[var(--dc-text-primary)] truncate">
                        {srv.name}
                      </p>
                      <p className="text-xs text-[var(--dc-text-muted)] mt-0.5 line-clamp-1">
                        {srv.description || 'Servidor comunitario en Primordial'}
                      </p>
                      <p className="text-[11px] text-[#23a55a] font-semibold mt-1 tabular-nums">
                        {srv.memberCount} {srv.memberCount === 1 ? 'miembro' : 'miembros'}
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    disabled={alreadyJoined}
                    onClick={() => void handleJoin(srv.id)}
                    className={`px-4 py-2 rounded-full text-xs font-bold shrink-0 whitespace-nowrap ${
                      alreadyJoined
                        ? 'bg-white/10 text-zinc-400 cursor-default'
                        : 'dc-btn-success cursor-pointer'
                    }`}
                  >
                    {alreadyJoined ? 'Ya unido' : 'Unirse'}
                  </button>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
};
