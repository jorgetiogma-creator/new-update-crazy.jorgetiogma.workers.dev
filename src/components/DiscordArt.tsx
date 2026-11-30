import React, { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import { BadgeCheck } from 'lucide-react';
import {
  AvatarKey,
  DecorationId,
  NameplateId,
  PresenceStatus,
  ProfileEffectId,
  ProfileFrameId,
  Server,
} from '../types/discord';

export const VerifiedBadge: React.FC<{ size?: 'sm' | 'md'; className?: string }> = ({
  size = 'sm',
  className = '',
}) => (
  <span
    title="Cuenta verificada"
    aria-label="Cuenta verificada"
    className={`inline-flex items-center justify-center shrink-0 ${className}`}
  >
    <BadgeCheck
      className={`${
        size === 'md' ? 'w-5 h-5' : 'w-4 h-4'
      } text-[#38bdf8] fill-[#38bdf8]/20`}
    />
  </span>
);

export const OwnerStaffInsignia: React.FC<{
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}> = ({ size = 'md', className = '' }) => {
  const dim =
    size === 'lg'
      ? 'w-8 h-8 rounded-xl'
      : size === 'md'
      ? 'w-7 h-7 rounded-lg'
      : 'w-6 h-6 rounded-md';
  return (
    <span
      title="Insignia Owner · Primordial"
      aria-label="Insignia Owner"
      className={`inline-flex items-center justify-center shrink-0 overflow-hidden bg-white border border-purple-400/75 shadow-[0_0_12px_rgba(168,85,247,0.45)] ${dim} ${className}`}
    >
      <img
        src="/assets/aistudio/e5bf80b38d6653d7f5871672ae22389b_6ed0dd7b.jpg"
        alt="Insignia Owner"
        referrerPolicy="no-referrer"
        className="w-full h-full object-cover scale-125"
      />
    </span>
  );
};

export const GENERATED_ASSETS = {
  madaraAvatar: '/src/assets/images/avatar_black_cat_1795349127144.jpg',
  snufAvatar: '/src/assets/images/avatar_tokyo_car_1795349126950.jpg',
  alexAvatar: '/src/assets/images/avatar_rooftop_dusk_1795349127113.jpg',
  joawasaAvatar: '/src/assets/images/avatar_shiba_portrait_1795349127656.jpg',
  dragonAvatar: '/src/assets/images/avatar_alpine_monolith_1795349126857.jpg',
  coffeeAvatar: '/src/assets/images/avatar_desk_coffee_1795349126809.jpg',
  hoyoverseIcon: '/src/assets/images/server_hoyoverse_1795280758930.jpg',
  reboIcon: '/src/assets/images/server_rebo_1795280759300.jpg',
  narutoThemeKonoha: '/src/assets/images/naruto_theme_konoha_1795517348276.jpg',
  narutoCollabIcon: '/src/assets/images/naruto_collab_app_icon_1795517346173.jpg',
  narutoSharinganMedallions: '/src/assets/images/naruto_sharingan_medallions_1795517348726.jpg',
  narutoRinneganSusanoo: '/src/assets/images/naruto_rinnegan_susanoo_1795517349154.jpg',
  zzzEllenBanner: '/src/assets/images/banner_zzz_ellen_1795280074875.jpg',
  deadpoolBanner: '/src/assets/images/banner_deadpool_duo_1795280758288.jpg',
  dbdBanner: '/src/assets/images/banner_dbd_1795280075129.jpg',
  duneBanner: '/src/assets/images/banner_dune_1795280073636.jpg',
  monopolyBanner: '/src/assets/images/banner_monopoly_city_1795280759244.jpg',
  shopMiyabiArt: '/src/assets/images/shop_miyabi_art_1795281106262.jpg',
  shopEllenArt: '/src/assets/images/shop_ellen_art_1795281108333.jpg',
  shopBurniceArt: '/src/assets/images/shop_burnice_art_1795281108082.jpg',
  shopLofiPlants: '/src/assets/images/shop_lofi_plants_1795281107687.jpg',
  shopCozyCat: '/src/assets/images/shop_cozy_cat_1795281108030.jpg',
  shopTrappedSouls: '/src/assets/images/shop_trapped_souls_1795281108312.jpg',
  shopObserverEyes: '/src/assets/images/shop_observer_eyes_1795281108045.jpg',
  shopGojoArt: '/src/assets/images/shop_gojo_art_1795286602337.jpg',
  shopSukunaArt: '/src/assets/images/shop_sukuna_art_1795286601954.jpg',
  shopYujiArt: '/src/assets/images/shop_yuji_art_1795286603030.jpg',
  shopCerberoArt: '/src/assets/images/shop_cerbero_art_1795286601612.jpg',
  shopLlamaInfernal: '/src/assets/images/shop_llama_infernal_1795286603800.jpg',
  shopRamaEnFlor: '/src/assets/images/shop_rama_en_flor_1795286601745.jpg',
  shopCondenacionEterna: '/src/assets/images/shop_condenacion_eterna_1795286601053.jpg',
  shopVamosAJugar: '/src/assets/images/shop_vamos_a_jugar_1795286601846.jpg',
  shopEspectroArt: '/src/assets/images/shop_espectro_art_1795286601969.jpg',
  shopGrabadoJapones: '/src/assets/images/shop_grabado_japones_1795286602758.jpg',
  shopLoboLuna: '/src/assets/images/shop_lobo_luna_1795286603884.jpg',
  shopPatoArt: '/src/assets/images/shop_el_mismo_pato_1795286960166.jpg',
  shopVaderArt: '/src/assets/images/shop_darth_vader_1795286979020.jpg',
  shopPesadillaArt: '/src/assets/images/shop_hora_pesadilla_1795286960539.jpg',
  zenithIcon: '/src/assets/images/server_zenith_icon_1795298975258.jpg',
  zenithBanner: '/src/assets/images/server_zenith_banner_1795298975451.jpg',
  shopCromaArt: '/src/assets/images/shop_croma_art_1795298975319.jpg',
  shopOrejasGato: '/src/assets/images/shop_orejas_gato_1795298975480.jpg',
  questBadgesBanner: '/src/assets/images/quest_badges_banner_1795298975739.jpg',
  questExterminautsBanner: '/src/assets/images/quest_exterminauts_banner_1795298975841.jpg',
  aldeaRoleplayIcon: '/src/assets/images/game_aldea_roleplay_1795298975176.jpg',
  boostPerksShowcase: '/src/assets/images/boost_perks_showcase_1795298974887.jpg',
  decoRingPesadilla: '/src/assets/images/deco_ring_pesadilla_1795335721769.jpg',
  decoRingGojo: '/src/assets/images/deco_ring_gojo_1795335722890.jpg',
  decoRingSukuna: '/src/assets/images/deco_ring_sukuna_1795335722623.jpg',
  decoRingGrabado: '/src/assets/images/deco_ring_grabado_1795335722748.jpg',
  decoRingLobo: '/src/assets/images/deco_ring_lobo_1795335722058.jpg',
  shopBannerBonanza: '/src/assets/images/shop_banner_bonanza_1795352099929.jpg',
  shopBannerBorderlands: '/src/assets/images/shop_banner_borderlands_1795352100556.jpg',
  shopBannerSecretGarden: '/src/assets/images/shop_banner_secret_garden_1795352099587.jpg',
  shopBannerRawrXd: '/src/assets/images/shop_banner_rawr_xd_1795352099144.jpg',
  shopMothmanArt: '/src/assets/images/shop_mothman_art_1795352099690.jpg',
  shopMoonflowersArt: '/src/assets/images/shop_moonflowers_art_1795352099282.jpg',
  shopJerseyDevilArt: '/src/assets/images/shop_jersey_devil_art_1795352099050.jpg',
  shopLloronaArt: '/src/assets/images/shop_llorona_art_1795352099493.jpg',
  shopWaterStalkerArt: '/src/assets/images/shop_water_stalker_art_1795352100251.jpg',
  shopDbdHookArt: '/src/assets/images/shop_dbd_hook_art_1795352099003.jpg',
  shopDbdBloodwebArt: '/src/assets/images/shop_dbd_bloodweb_art_1795352099142.jpg',
  shopStrawberryBunnyArt: '/src/assets/images/shop_strawberry_bunny_art_1795352099320.jpg',
  shopCelestialMoonArt: '/src/assets/images/shop_celestial_moon_art_1795352098726.jpg',
  shopRawrSceneArt: '/src/assets/images/shop_rawr_scene_art_1795352102034.jpg',
  narutoHeroArt: '/src/assets/images/naruto_shinobi_hero_1795516021505.jpg',
  narutoKuramaArt: '/src/assets/images/naruto_kurama_baryon_1795516021593.jpg',
  narutoMadaraObitoArt: '/src/assets/images/uchiha_madara_obito_1795516021950.jpg',
  narutoSasukeBorutoArt: '/src/assets/images/sasuke_rinnegan_boruto_1795516023788.jpg',
  narutoDoujutsuArt: '/src/assets/images/doujutsu_sharingan_eye_1795516022472.jpg',
};

export const UPLOADED_FRAME_MAP: Record<
  string,
  { url: string; label: string; accent: string; glow: string; animClass: string; sparkle: string }
> = {
  'frame-eclipse': {
    url: '/assets/frames/frame_1.png',
    label: 'Eclipse Carmesí & Orbe',
    accent: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.55)',
    animClass: 'anim-acc-eclipse',
    sparkle: '#f43f5e',
  },
  'frame-lavender-crest': {
    url: '/assets/frames/frame_2.png',
    label: 'Cresta Real Lavanda',
    accent: '#c084fc',
    glow: 'rgba(192, 132, 252, 0.55)',
    animClass: 'anim-acc-float-glow',
    sparkle: '#e9d5ff',
  },
  'frame-angel-frost': {
    url: '/assets/frames/frame_3.png',
    label: 'Alas de Cristal Glacial',
    accent: '#38bdf8',
    glow: 'rgba(56, 189, 248, 0.58)',
    animClass: 'anim-acc-frost',
    sparkle: '#bae6fd',
  },
  'frame-cyber-wings': {
    url: '/assets/frames/frame_4.png',
    label: 'Alas Prisma Neón',
    accent: '#818cf8',
    glow: 'rgba(129, 140, 248, 0.62)',
    animClass: 'anim-acc-prism',
    sparkle: '#c084fc',
  },
  'frame-sakura-vine': {
    url: '/assets/frames/frame_5.png',
    label: 'Enredadera Sakura',
    accent: '#ec4899',
    glow: 'rgba(236, 72, 153, 0.55)',
    animClass: 'anim-acc-sakura',
    sparkle: '#fbcfe8',
  },
  'frame-amethyst-wings': {
    url: '/assets/frames/frame_6.png',
    label: 'Alas Amatista Real',
    accent: '#9333ea',
    glow: 'rgba(147, 51, 234, 0.6)',
    animClass: 'anim-acc-float-glow',
    sparkle: '#38bdf8',
  },
  'frame-imperial-crown': {
    url: '/assets/frames/frame_7.png',
    label: 'Corona Imperial Violeta',
    accent: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.65)',
    animClass: 'anim-acc-imperial',
    sparkle: '#f0abfc',
  },
  'frame-shadow-vortex': {
    url: '/assets/frames/frame_shadow_vortex.png',
    label: 'Vórtice de Sombra',
    accent: '#7e22ce',
    glow: 'rgba(126, 34, 206, 0.58)',
    animClass: 'anim-acc-vortex',
    sparkle: '#c084fc',
  },
  'frame-panda-bamboo': {
    url: '/assets/frames/frame_panda_bamboo.png',
    label: 'Panda de Bambú',
    accent: '#22c55e',
    glow: 'rgba(34, 197, 94, 0.52)',
    animClass: 'anim-acc-sakura',
    sparkle: '#86efac',
  },
};

export const UPLOADED_ACCESSORY_MAP = UPLOADED_FRAME_MAP;

export const SafeImage: React.FC<{
  src: string;
  alt: string;
  className?: string;
  style?: React.CSSProperties;
  fallbackGradient?: string;
  fallbackLabel?: string;
}> = ({
  src,
  alt,
  className = 'w-full h-full object-cover',
  style,
  fallbackGradient = 'from-indigo-950 via-slate-900 to-zinc-950',
  fallbackLabel,
}) => {
  const [errored, setErrored] = useState(false);

  if (errored || !src) {
    return (
      <div
        className={`w-full h-full bg-gradient-to-br ${fallbackGradient} flex items-center justify-center ${className}`}
        style={style}
      >
        {fallbackLabel && (
          <span className="font-display font-bold text-white/80 text-xs">{fallbackLabel}</span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setErrored(true)}
      className={className}
      style={style}
    />
  );
};

export const PrimordialAppIcon: React.FC<{ className?: string }> = ({
  className = 'w-16 h-16 rounded-2xl',
}) => (
  <div
    className={`relative overflow-hidden select-none bg-[#5861EC] ring-1 ring-inset ring-white/25 shadow-[0_6px_20px_-4px_rgba(88,97,236,0.55)] ${className}`}
  >
    <SafeImage
      src="/icon-512.png?v=6"
      alt="Primordial"
      fallbackGradient="from-[#5861EC] via-[#6d28d9] to-[#4c1d95]"
      fallbackLabel="P"
      className="w-full h-full object-cover"
    />
  </div>
);

export const CollectorAvatarCore: React.FC<{
  variant: string;
  accentColor?: string;
  fallbackArtUrl?: string | null;
}> = ({ variant, accentColor, fallbackArtUrl }) => {
  /* Authentic Crystalline Dōjutsu Iris Medallions */
  if (variant === 'sharingan-3tomoe') {
    const red = accentColor || '#ef4444';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="sh3-iris" cx="46%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#ff6b6b" />
            <stop offset="45%" stopColor={red} />
            <stop offset="84%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#180406" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#sh3-iris)" />
        <circle cx="50" cy="50" r="29" fill="none" stroke="#09090b" strokeWidth="2.4" opacity="0.88" />
        {[0, 120, 240].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const x = 50 + Math.cos(rad) * 29;
          const y = 50 + Math.sin(rad) * 29;
          return (
            <g key={deg} transform={`translate(${x}, ${y}) rotate(${deg})`}>
              <circle cx="0" cy="0" r="6.5" fill="#09090b" />
              <path d="M3 -5 Q10 0 4 6" fill="none" stroke="#09090b" strokeWidth="3.5" strokeLinecap="round" />
            </g>
          );
        })}
        <circle cx="50" cy="50" r="10.5" fill="#09090b" />
        <ellipse cx="38" cy="34" rx="9" ry="5" fill="#ffffff" opacity="0.34" transform="rotate(-28 38 34)" />
        <circle cx="62" cy="64" r="2.6" fill="#fecaca" opacity="0.35" />
      </svg>
    );
  }

  if (variant === 'sharingan-itachi') {
    const red = accentColor || '#dc2626';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="itachi-iris" cx="46%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#f87171" />
            <stop offset="42%" stopColor={red} />
            <stop offset="85%" stopColor="#450a0a" />
            <stop offset="100%" stopColor="#090304" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#itachi-iris)" />
        <circle cx="50" cy="50" r="35" fill="none" stroke="#09090b" strokeWidth="1.6" opacity="0.55" />
        {[0, 120, 240].map((rot) => (
          <path
            key={rot}
            d="M50 50 C52 34 62 20 50 14 C40 20 42 36 50 50 Z"
            fill="#09090b"
            transform={`rotate(${rot} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="8.5" fill={red} stroke="#09090b" strokeWidth="2.5" />
        <circle cx="50" cy="50" r="3.4" fill="#09090b" />
        <ellipse cx="36" cy="34" rx="9" ry="4.5" fill="#ffffff" opacity="0.28" transform="rotate(-30 36 34)" />
      </svg>
    );
  }

  if (variant === 'sharingan-kamui') {
    const red = accentColor || '#ef4444';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="kamui-iris" cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="44%" stopColor={red} />
            <stop offset="84%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#140305" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#kamui-iris)" />
        {[0, 120, 240].map((rot) => (
          <path
            key={rot}
            d="M50 40 C66 20 82 28 70 46 C64 36 56 40 50 50 Z"
            fill="#09090b"
            transform={`rotate(${rot} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="14" fill="none" stroke="#09090b" strokeWidth="4.2" />
        <circle cx="50" cy="50" r="8.5" fill={red} />
        <ellipse cx="37" cy="35" rx="8.5" ry="4.5" fill="#ffffff" opacity="0.28" transform="rotate(-25 37 35)" />
      </svg>
    );
  }

  if (variant === 'sharingan-shisui') {
    const red = accentColor || '#ef4444';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="shisui-iris" cx="46%" cy="44%" r="54%">
            <stop offset="0%" stopColor="#fca5a5" />
            <stop offset="42%" stopColor={red} />
            <stop offset="84%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#140406" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#shisui-iris)" />
        {[0, 90, 180, 270].map((rot) => (
          <path
            key={rot}
            d="M50 44 L59 13 L45 25 L46 44 Z"
            fill="#09090b"
            transform={`rotate(${rot} 50 50)`}
          />
        ))}
        <circle cx="50" cy="50" r="12" fill="#09090b" />
        <circle cx="50" cy="50" r="5" fill={red} />
        <ellipse cx="37" cy="34" rx="8" ry="4.2" fill="#ffffff" opacity="0.3" transform="rotate(-25 37 34)" />
      </svg>
    );
  }

  if (variant === 'ems-sasuke') {
    const red = accentColor || '#dc2626';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="ems-s-iris" cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#ff4d6d" />
            <stop offset="45%" stopColor={red} />
            <stop offset="86%" stopColor="#450a0a" />
            <stop offset="100%" stopColor="#090204" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#ems-s-iris)" />
        <g stroke="#09090b" strokeWidth="5.2" fill="none">
          <ellipse cx="50" cy="50" rx="34" ry="13" />
          <ellipse cx="50" cy="50" rx="34" ry="13" transform="rotate(60 50 50)" />
          <ellipse cx="50" cy="50" rx="34" ry="13" transform="rotate(120 50 50)" />
        </g>
        <circle cx="50" cy="50" r="10.5" fill="#ef4444" stroke="#09090b" strokeWidth="2.8" />
        <circle cx="50" cy="50" r="4.2" fill="#09090b" />
        <ellipse cx="36" cy="34" rx="8" ry="4" fill="#ffffff" opacity="0.3" transform="rotate(-28 36 34)" />
      </svg>
    );
  }

  if (variant === 'ems-madara') {
    const red = accentColor || '#b91c1c';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="ems-m-iris" cx="48%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#fb7185" />
            <stop offset="45%" stopColor={red} />
            <stop offset="86%" stopColor="#450a0a" />
            <stop offset="100%" stopColor="#080203" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#ems-m-iris)" />
        <circle cx="50" cy="50" r="24" fill="none" stroke="#09090b" strokeWidth="5.2" />
        {[0, 120, 240].map((rot) => (
          <g key={rot} transform={`rotate(${rot} 50 50)`}>
            <line x1="50" y1="50" x2="50" y2="12" stroke="#09090b" strokeWidth="6" strokeLinecap="round" />
            <circle cx="50" cy="24" r="7.5" fill="#ef4444" stroke="#09090b" strokeWidth="2.8" />
          </g>
        ))}
        <circle cx="50" cy="50" r="9.5" fill="#09090b" />
        <circle cx="50" cy="50" r="4" fill="#ef4444" />
        <ellipse cx="37" cy="35" rx="8" ry="4" fill="#ffffff" opacity="0.28" transform="rotate(-25 37 35)" />
      </svg>
    );
  }

  if (variant === 'rinnegan-deva' || variant === 'sasuke-rinnegan') {
    const violet = accentColor || '#c084fc';
    const hasTomoe = variant === 'sasuke-rinnegan';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id={`rinn-${variant}`} cx="46%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#f5d0fe" />
            <stop offset="45%" stopColor={violet} />
            <stop offset="85%" stopColor="#581c87" />
            <stop offset="100%" stopColor="#1e0633" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#rinn-${variant})`} />
        {[40, 31, 22, 13].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#1e0633" strokeWidth="2.3" opacity="0.88" />
        ))}
        {hasTomoe &&
          [0, 60, 120, 180, 240, 300].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            const ring = deg % 120 === 0 ? 31 : 22;
            return (
              <circle
                key={deg}
                cx={50 + Math.cos(rad) * ring}
                cy={50 + Math.sin(rad) * ring}
                r="4.2"
                fill="#09090b"
              />
            );
          })}
        <circle cx="50" cy="50" r="6" fill="#09090b" />
        <ellipse cx="36" cy="34" rx="8.5" ry="4.5" fill="#ffffff" opacity="0.34" transform="rotate(-28 36 34)" />
      </svg>
    );
  }

  if (variant === 'rinne-sharingan') {
    const red = accentColor || '#ef4444';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="rs-iris" cx="46%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#fecaca" />
            <stop offset="42%" stopColor={red} />
            <stop offset="84%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#1c0406" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#rs-iris)" />
        {[38, 28, 18].map((r) => (
          <circle key={r} cx="50" cy="50" r={r} fill="none" stroke="#09090b" strokeWidth="2.2" />
        ))}
        {[0, 120, 240].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          return <circle key={`a-${deg}`} cx={50 + Math.cos(rad) * 18} cy={50 + Math.sin(rad) * 18} r="4.2" fill="#09090b" />;
        })}
        {[60, 180, 300].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          return <circle key={`b-${deg}`} cx={50 + Math.cos(rad) * 28} cy={50 + Math.sin(rad) * 28} r="4.2" fill="#09090b" />;
        })}
        {[20, 140, 260].map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          return <circle key={`c-${deg}`} cx={50 + Math.cos(rad) * 38} cy={50 + Math.sin(rad) * 38} r="4.2" fill="#09090b" />;
        })}
        <circle cx="50" cy="50" r="6.5" fill="#09090b" />
        <ellipse cx="36" cy="34" rx="8.5" ry="4.5" fill="#ffffff" opacity="0.3" transform="rotate(-28 36 34)" />
      </svg>
    );
  }

  if (variant === 'naruto-sabio') {
    const gold = accentColor || '#f59e0b';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="nr-sabio-eye" cx="46%" cy="44%" r="55%">
            <stop offset="0%" stopColor="#fef9c3" />
            <stop offset="48%" stopColor={gold} />
            <stop offset="88%" stopColor="#b45309" />
            <stop offset="100%" stopColor="#451a03" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#nr-sabio-eye)" />
        <rect x="20" y="45" width="60" height="10" rx="5" fill="#09090b" />
        <ellipse cx="50" cy="50" rx="6" ry="26" fill="#09090b" />
        <ellipse cx="37" cy="34" rx="8" ry="4" fill="#ffffff" opacity="0.38" transform="rotate(-28 37 34)" />
      </svg>
    );
  }

  if (variant === 'kurama' || variant === 'naruto-barion') {
    const tone = accentColor || (variant === 'naruto-barion' ? '#ef4444' : '#f97316');
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id={`kurama-eye-${variant}`} cx="50%" cy="46%" r="56%">
            <stop offset="0%" stopColor="#fde047" />
            <stop offset="42%" stopColor={tone} />
            <stop offset="84%" stopColor="#7f1d1d" />
            <stop offset="100%" stopColor="#140404" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill={`url(#kurama-eye-${variant})`} />
        <ellipse cx="50" cy="50" rx="6.5" ry="34" fill="#09090b" />
        <ellipse cx="36" cy="34" rx="7" ry="4" fill="#ffffff" opacity="0.34" transform="rotate(-25 36 34)" />
      </svg>
    );
  }

  if (variant === 'obito-tobi') {
    const orange = accentColor || '#f97316';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="tobi-mask" cx="44%" cy="42%" r="60%">
            <stop offset="0%" stopColor="#fb923c" />
            <stop offset="65%" stopColor={orange} />
            <stop offset="100%" stopColor="#7c2d12" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#tobi-mask)" />
        <path
          d="M58 48 C68 38 78 44 76 58 C73 76 50 84 34 72 C16 58 20 30 42 22 C66 13 88 32 86 60"
          fill="none"
          stroke="#180803"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
        <circle cx="58" cy="48" r="14" fill="#09090b" />
        <circle cx="58" cy="48" r="9.5" fill="#ef4444" />
        <circle cx="58" cy="48" r="3.4" fill="#09090b" />
      </svg>
    );
  }

  if (variant === 'boruto-karma') {
    const cyan = accentColor || '#22d3ee';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="jogan-eye" cx="46%" cy="44%" r="56%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="35%" stopColor="#bae6fd" />
            <stop offset="70%" stopColor={cyan} />
            <stop offset="100%" stopColor="#09090b" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="#06080f" />
        <circle cx="50" cy="50" r="30" fill="url(#jogan-eye)" />
        <circle cx="50" cy="50" r="9" fill="#0f172a" />
        <ellipse cx="41" cy="39" rx="6" ry="3.5" fill="#ffffff" opacity="0.65" transform="rotate(-25 41 39)" />
      </svg>
    );
  }

  if (variant === 'zorro-aurora-noir') {
    const aura = accentColor || '#e4e4e7';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="fox-noir-core" cx="46%" cy="40%" r="58%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="48%" stopColor={aura} />
            <stop offset="100%" stopColor="#18181b" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="#0b0b0f" />
        <circle cx="50" cy="50" r="34" fill="url(#fox-noir-core)" opacity="0.22" />
        <path d="M24 22 L38 42 L20 50 Z" fill="#f4f4f5" stroke="#18181b" strokeWidth="2.5" strokeLinejoin="round" />
        <path d="M76 22 L62 42 L80 50 Z" fill="#f4f4f5" stroke="#18181b" strokeWidth="2.5" strokeLinejoin="round" />
        <ellipse cx="50" cy="56" rx="22" ry="17" fill="#18181b" stroke="#f4f4f5" strokeWidth="2" />
        <path d="M37 51 L44 55 L38 58 Z" fill="#f4f4f5" />
        <path d="M63 51 L56 55 L62 58 Z" fill="#f4f4f5" />
        <polygon points="50,65 46,60 54,60" fill="#e4e4e7" />
      </svg>
    );
  }

  if (variant === 'no-te-quito-ojo') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#050507" />
        <g stroke="#f4f4f5" strokeWidth="1.6" fill="#ffffff">
          <ellipse cx="32" cy="36" rx="13" ry="7" />
          <circle cx="32" cy="36" r="4" fill="#050507" />
          <ellipse cx="68" cy="38" rx="12" ry="6.5" />
          <circle cx="68" cy="38" r="3.8" fill="#050507" />
          <ellipse cx="50" cy="60" rx="20" ry="11" />
          <circle cx="50" cy="60" r="6.5" fill="#050507" />
          <circle cx="48" cy="58" r="2" fill="#ffffff" />
        </g>
      </svg>
    );
  }

  if (variant === 'rabia-bunny') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#09090d" />
        <ellipse cx="37" cy="22" rx="7" ry="16" fill="#18181b" stroke="#f4f4f5" strokeWidth="2.2" transform="rotate(-10 37 22)" />
        <ellipse cx="63" cy="22" rx="7" ry="16" fill="#18181b" stroke="#f4f4f5" strokeWidth="2.2" transform="rotate(10 63 22)" />
        <circle cx="50" cy="56" r="25" fill="#18181b" stroke="#f4f4f5" strokeWidth="2.4" />
        <path d="M39 50 C37 46 32 48 34 53 C36 56 41 58 41 58 C41 58 44 54 44 50 C44 47 40 47 39 50 Z" fill="#ffffff" />
        <path d="M61 50 C59 46 54 48 56 53 C58 56 63 58 63 58 C63 58 66 54 66 50 C66 47 62 47 61 50 Z" fill="#ffffff" />
        <path d="M41 68 L44 63 L47 68 L50 63 L53 68 L56 63 L59 68 Z" fill="#ffffff" />
      </svg>
    );
  }

  if (variant === 'garras-abisales') {
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <rect width="100" height="100" fill="#07070a" />
        <path d="M18 68 C22 44 35 34 45 48 C42 36 30 32 22 44 M26 74 C30 56 42 48 48 58" fill="none" stroke="#f4f4f5" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M82 68 C78 44 65 34 55 48 C58 36 70 32 78 44 M74 74 C70 56 58 48 52 58" fill="none" stroke="#f4f4f5" strokeWidth="3.5" strokeLinecap="round" />
        <path d="M46 64 C42 58 48 52 50 56 C52 52 58 58 54 64 L50 70 Z" fill="#e4e4e7" />
      </svg>
    );
  }

  if (variant === 'angel-caido') {
    const wingGlow = accentColor || '#8b5cf6';
    return (
      <svg viewBox="0 0 100 100" className="w-full h-full">
        <defs>
          <radialGradient id="angel-core" cx="50%" cy="45%" r="55%">
            <stop offset="0%" stopColor="#e9d5ff" />
            <stop offset="55%" stopColor={wingGlow} />
            <stop offset="100%" stopColor="#090714" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#angel-core)" />
        <path d="M48 64 Q24 44 16 20 Q28 24 38 38 Q22 36 18 50 Q32 50 48 64 Z" fill="#f4f4f5" stroke="#1e1b4b" strokeWidth="1.8" />
        <path d="M52 64 Q76 44 84 20 Q72 24 62 38 Q78 36 82 50 Q68 50 52 64 Z" fill="#f4f4f5" stroke="#1e1b4b" strokeWidth="1.8" />
        <circle cx="50" cy="40" r="7" fill="none" stroke="#ffffff" strokeWidth="2.2" opacity="0.85" />
      </svg>
    );
  }

  /* Rich Illustration Crop inside Collector Medallion for Characters & All Other Bundles */
  if (fallbackArtUrl) {
    return (
      <SafeImage
        src={fallbackArtUrl}
        alt=""
        className="w-full h-full object-cover object-center"
      />
    );
  }

  return (
    <div className="w-full h-full bg-gradient-to-br from-[#2b2d3a] via-[#1c1e28] to-[#0f1016] flex items-center justify-center">
      <PrimordialAppIcon className="w-8 h-8 rounded-lg" />
    </div>
  );
};

export const DiscordLogo: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 127.14 96.36" fill="currentColor" className={className} aria-hidden="true">
    <path d="M107.7,8.07A105.15,105.15,0,0,0,81.47,0a72.06,72.06,0,0,0-3.36,6.83A97.68,97.68,0,0,0,49,6.83,72.37,72.37,0,0,0,45.64,0,105.89,105.89,0,0,0,19.39,8.09C2.79,32.65-1.71,56.6.54,80.21h0A105.73,105.73,0,0,0,32.71,96.36,77.7,77.7,0,0,0,39.6,85.25a68.42,68.42,0,0,1-10.85-5.18c.91-.66,1.8-1.34,2.66-2a75.57,75.57,0,0,0,64.32,0c.87.71,1.76,1.39,2.66,2a68.68,68.68,0,0,1-10.87,5.19,77,77,0,0,0,6.89,11.1A105.25,105.25,0,0,0,126.6,80.22h0C129.24,52.84,122.09,29.11,107.7,8.07ZM42.45,65.69C36.18,65.69,31,60,31,53s5-12.74,11.43-12.74S54,46,53.89,53,48.84,65.69,42.45,65.69Zm42.24,0C78.41,65.69,73.25,60,73.25,53s5-12.74,11.44-12.74S96.23,46,96.12,53,91.08,65.69,84.69,65.69Z" />
  </svg>
);

export const NitroWheelIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {/* Speed wing bars cleanly merged to the wheel without overlapping the hollow center */}
    <path d="M3.2 5.2h9.2v2.4H4.6a1.2 1.2 0 0 1-1.4-2.4ZM1.8 9.2h6.8v2.2H3a1.1 1.1 0 0 1-1.2-2.2ZM4.4 13h3.9v2H5.4a1 1 0 0 1-1-2Z" />
    {/* Precision hollow wheel + center hub */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M14.2 5a7 7 0 1 0 0 14 7 7 0 0 0 0-14Zm0 3.2a3.8 3.8 0 1 0 0 7.6 3.8 3.8 0 0 0 0-7.6Z"
    />
    <circle cx="14.2" cy="12" r="1.95" />
  </svg>
);

export const ORB_ICON_URL = '/assets/aistudio/0a21360b7f6ba52c24920931691c2f6d_56741f7a.jpg';

export const OrbsCrystalIcon: React.FC<{ className?: string; colored?: boolean }> = ({
  className = 'w-5 h-5',
}) => (
  <span
    className={`relative inline-flex items-center justify-center rounded-full overflow-hidden shrink-0 bg-[#12101f] ring-1 ring-white/20 shadow-[0_2px_8px_rgba(56,189,248,0.35)] ${className}`}
    aria-hidden="true"
  >
    <img
      src={ORB_ICON_URL}
      alt=""
      referrerPolicy="no-referrer"
      className="w-full h-full object-cover object-[48%_50%] scale-[1.2] select-none pointer-events-none"
    />
  </span>
);

export const LaurelQuestIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {/* Symmetrical Left Wreath Branch */}
    <path d="M11.1 19.3C7.1 18.8 4.4 15.6 4.4 11.4c0-2.5.9-4.7 2.5-6.4.4-.4 1-.3 1.2.2.3.9-.1 2-.9 2.6-.9.7-1.4 1.9-1.4 3.4 0 3.3 2.2 5.9 5.5 6.4.4.1.7.5.6.9-.1.5-.4.9-.8.8Z" />
    <path d="M7.1 8.4c-1.5-.1-2.8-1-3.2-2.3-.1-.4.2-.8.6-.7 1.3.2 2.4 1.2 2.9 2.5.1.3-.1.6-.3.5Z" />
    <path d="M5.6 12.1c-1.5.2-2.9-.5-3.6-1.8-.2-.4.1-.8.5-.8 1.3 0 2.5.8 3.3 2 .2.3 0 .6-.2.6Z" />
    <path d="M6.4 15.6c-1.4.6-3 .3-4-.8-.3-.3-.1-.8.3-.9 1.3-.3 2.7.2 3.8 1.2.2.2.1.4-.1.5Z" />
    <path d="M8.9 18.2c-1.1 1-2.7 1.2-4 .5-.4-.2-.3-.7.1-.9 1.2-.6 2.6-.5 3.8.1.3.1.3.3.1.3Z" />

    {/* Symmetrical Right Wreath Branch (mirrored around x = 12) */}
    <path d="M12.9 19.3c4-.5 6.7-3.7 6.7-7.9 0-2.5-.9-4.7-2.5-6.4-.4-.4-1-.3-1.2.2-.3.9.1 2 .9 2.6.9.7 1.4 1.9 1.4 3.4 0 3.3-2.2 5.9-5.5 6.4-.4.1-.7.5-.6.9.1.5.4.9.8.8Z" />
    <path d="M16.9 8.4c1.5-.1 2.8-1 3.2-2.3.1-.4-.2-.8-.6-.7-1.3.2-2.4 1.2-2.9 2.5-.1.3.1.6.3.5Z" />
    <path d="M18.4 12.1c1.5.2 2.9-.5 3.6-1.8.2-.4-.1-.8-.5-.8-1.3 0-2.5.8-3.3 2-.2.3 0 .6.2.6Z" />
    <path d="M17.6 15.6c1.4.6 3 .3 4-.8.3-.3.1-.8-.3-.9-1.3-.3-2.7.2-3.8 1.2-.2.2-.1.4.1.5Z" />
    <path d="M15.1 18.2c1.1 1 2.7 1.2 4 .5.4-.2.3-.7-.1-.9-1.2-.6-2.6-.5-3.8.1-.3.1-.3.3-.1.3Z" />

    {/* Clean Joined Stem Base */}
    <path d="M9.4 20.1c1.7.7 3.5.7 5.2 0a.75.75 0 0 0-.56-1.39c-1.34.54-2.74.54-4.08 0a.75.75 0 0 0-.56 1.39Z" />
  </svg>
);

export const FilledStoreIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    {/* Symmetrical 4-Scallop Storefront Awning (centered at x=12, width 18: 3..21) */}
    <path d="M5.2 3.6h13.6Q20.1 3.6 20.4 4.8L21 8.8a2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0 2.25 2.25 0 0 1-4.5 0l.6-4Q3.9 3.6 5.2 3.6Z" />
    {/* Symmetrical Store Facade with Clean Arched Doorway Cutout */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M4.5 12.2h15v6.3a2 2 0 0 1-2 2h-11a2 2 0 0 1-2-2v-6.3Zm5.3 8.3v-4.2a2.2 2.2 0 0 1 4.4 0v4.2H9.8Z"
    />
  </svg>
);

export const FilledSettingsIcon: React.FC<{ className?: string }> = ({ className = 'w-6 h-6' }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M10.56 2.35a1.5 1.5 0 0 1 2.88 0l.4 1.48c.5.14.98.34 1.43.59l1.33-.76a1.5 1.5 0 0 1 2.04.56l1.44 2.5a1.5 1.5 0 0 1-.55 2.04l-1.3.76c.07.5.07 1.02 0 1.52l1.3.76a1.5 1.5 0 0 1 .55 2.04l-1.44 2.5a1.5 1.5 0 0 1-2.04.56l-1.33-.76c-.45.25-.93.45-1.43.59l-.4 1.48a1.5 1.5 0 0 1-2.88 0l-.4-1.48a6.8 6.8 0 0 1-1.43-.59l-1.33.76a1.5 1.5 0 0 1-2.04-.56l-1.44-2.5a1.5 1.5 0 0 1 .55-2.04l1.3-.76a6.7 6.7 0 0 1 0-1.52l-1.3-.76a1.5 1.5 0 0 1-.55-2.04l1.44-2.5a1.5 1.5 0 0 1 2.04-.56l1.33.76c.45-.25.93-.45 1.43-.59l.4-1.48ZM12 8.75a3.25 3.25 0 1 0 0 6.5 3.25 3.25 0 0 0 0-6.5Z"
    />
  </svg>
);

export const DockQuests3DIcon: React.FC<{ className?: string; showBadge?: boolean }> = ({
  className = 'w-8 h-8',
  showBadge = false,
}) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="dockLaurelLight" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#ffffff" />
        <stop offset="45%" stopColor="#dbe2ec" />
        <stop offset="100%" stopColor="#7d8796" />
      </linearGradient>
      <linearGradient id="dockLaurelDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#cbd5e1" />
        <stop offset="100%" stopColor="#525c6b" />
      </linearGradient>
      <radialGradient id="dockQuestOrb" cx="35%" cy="30%" r="70%">
        <stop offset="0%" stopColor="#fed7aa" />
        <stop offset="45%" stopColor="#fb923c" />
        <stop offset="100%" stopColor="#ea580c" />
      </radialGradient>
    </defs>
    <g filter="drop-shadow(0 2px 4px rgba(0,0,0,0.65))">
      {/* Left branch curved spine */}
      <path
        d="M19.2 32.5 C12.5 31.6 8.6 26.2 8.6 19.6 C8.6 14.8 10.6 10.7 13.6 8.2 C14.3 7.7 15.2 8.3 14.8 9.2 C13.2 12.2 12.2 15.6 12.2 19.5 C12.2 24.8 15 28.9 19.8 30.1 Z"
        fill="url(#dockLaurelDark)"
      />
      {/* Left sculpted leaves */}
      <path d="M13.6 13.2 C10.4 13.2 8.2 11.1 7.8 8.3 C10.5 8.5 12.7 10.3 13.6 13.2 Z" fill="url(#dockLaurelLight)" />
      <path d="M11.6 18.8 C8.3 19.2 6.0 17.5 5.4 14.6 C8.2 14.4 10.6 16.0 11.6 18.8 Z" fill="url(#dockLaurelLight)" />
      <path d="M11.8 24.6 C8.5 25.5 6.0 24.2 5.0 21.6 C7.8 20.9 10.4 22.1 11.8 24.6 Z" fill="url(#dockLaurelLight)" />
      <path d="M14.4 29.4 C11.6 31.0 8.8 30.6 7.3 28.5 C9.7 27.1 12.6 27.4 14.4 29.4 Z" fill="url(#dockLaurelLight)" />
      <path d="M17.8 32.2 C15.8 34.4 13.1 34.9 11.1 33.4 C13.0 31.4 15.7 31.0 17.8 32.2 Z" fill="url(#dockLaurelLight)" />

      {/* Right branch curved spine (mirrored around x = 20) */}
      <path
        d="M20.8 32.5 C27.5 31.6 31.4 26.2 31.4 19.6 C31.4 14.8 29.4 10.7 26.4 8.2 C25.7 7.7 24.8 8.3 25.2 9.2 C26.8 12.2 27.8 15.6 27.8 19.5 C27.8 24.8 25 28.9 20.2 30.1 Z"
        fill="url(#dockLaurelDark)"
      />
      {/* Right sculpted leaves */}
      <path d="M26.4 13.2 C29.6 13.2 31.8 11.1 32.2 8.3 C29.5 8.5 27.3 10.3 26.4 13.2 Z" fill="url(#dockLaurelLight)" />
      <path d="M28.4 18.8 C31.7 19.2 34.0 17.5 34.6 14.6 C31.8 14.4 29.4 16.0 28.4 18.8 Z" fill="url(#dockLaurelLight)" />
      <path d="M28.2 24.6 C31.5 25.5 34.0 24.2 35.0 21.6 C32.2 20.9 29.6 22.1 28.2 24.6 Z" fill="url(#dockLaurelLight)" />
      <path d="M25.6 29.4 C28.4 31.0 31.2 30.6 32.7 28.5 C30.3 27.1 27.4 27.4 25.6 29.4 Z" fill="url(#dockLaurelLight)" />
      <path d="M22.2 32.2 C24.2 34.4 26.9 34.9 28.9 33.4 C27.0 31.4 24.3 31.0 22.2 32.2 Z" fill="url(#dockLaurelLight)" />

      {/* Center crossed stem clasp */}
      <ellipse cx="20" cy="32.2" rx="2.8" ry="1.6" fill="url(#dockLaurelLight)" />
    </g>

    {showBadge && (
      <g filter="drop-shadow(0 0 4px rgba(249,115,22,0.85))">
        <circle cx="31.5" cy="9.2" r="4.1" fill="url(#dockQuestOrb)" />
        <circle cx="30.2" cy="7.8" r="1.2" fill="#ffffff" opacity="0.65" />
      </g>
    )}
  </svg>
);

export const DockShop3DIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg
    viewBox="0 0 40 40"
    className={className}
    style={{ filter: 'drop-shadow(0 0 10px rgba(88, 101, 242, 0.65))' }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="dockShopWall" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#636ef7" />
        <stop offset="100%" stopColor="#373fc2" />
      </linearGradient>
      <linearGradient id="dockShopRoofLight" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#a5b4fc" />
        <stop offset="100%" stopColor="#636ef7" />
      </linearGradient>
      <linearGradient id="dockShopRoofDark" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#5865f2" />
        <stop offset="100%" stopColor="#3139b2" />
      </linearGradient>
    </defs>
    {/* Top pediment cap */}
    <rect x="8.5" y="4.5" width="23" height="3.2" rx="1.5" fill="#7480ff" />
    {/* Store main body */}
    <rect x="7" y="16" width="26" height="17" rx="1.8" fill="url(#dockShopWall)" />
    {/* Recessed window & sill */}
    <rect x="10" y="20.5" width="10" height="7" rx="1.2" fill="#1e2266" stroke="#8592ff" strokeWidth="0.9" />
    <rect x="9.5" y="27.3" width="11" height="1.5" rx="0.7" fill="#7c88ff" />
    {/* Right arched doorway */}
    <rect x="22.5" y="20.2" width="7" height="12.8" rx="1.2" fill="#1e2266" />
    <circle cx="27.8" cy="26.8" r="0.85" fill="#a5b4fc" />
    {/* Stepped bottom plinth */}
    <rect x="5" y="32.5" width="30" height="3.2" rx="1.5" fill="#4f58e2" />
    <rect x="5.5" y="32.5" width="29" height="1.1" rx="0.5" fill="#818cf8" opacity="0.65" />
    {/* Awning shadow */}
    <rect x="7" y="16.5" width="26" height="2.4" fill="#1d226b" opacity="0.45" />
    {/* Striped scalloped awning (5 stripes) */}
    <path d="M8.5 7.5 L13.5 7.5 L12.2 14.5 Q9.2 18.2 5.6 14.5 Z" fill="url(#dockShopRoofDark)" />
    <path d="M13.5 7.5 L17.8 7.5 L17.3 14.5 Q14.8 18.2 12.2 14.5 Z" fill="url(#dockShopRoofLight)" />
    <path d="M17.8 7.5 L22.2 7.5 L22.7 14.5 Q20 18.2 17.3 14.5 Z" fill="url(#dockShopRoofDark)" />
    <path d="M22.2 7.5 L26.5 7.5 L27.8 14.5 Q25.2 18.2 22.7 14.5 Z" fill="url(#dockShopRoofLight)" />
    <path d="M26.5 7.5 L31.5 7.5 L34.4 14.5 Q31 18.2 27.8 14.5 Z" fill="url(#dockShopRoofDark)" />
  </svg>
);

export const DockNitro3DIcon: React.FC<{ className?: string }> = ({ className = 'w-10 h-8' }) => (
  <svg
    viewBox="0 0 48 40"
    className={className}
    style={{ filter: 'drop-shadow(0 0 11px rgba(244, 114, 182, 0.78))' }}
    aria-hidden="true"
  >
    <defs>
      <linearGradient id="dockNitroWheel" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#fdf2f8" />
        <stop offset="35%" stopColor="#f472b6" />
        <stop offset="100%" stopColor="#db2777" />
      </linearGradient>
      <linearGradient id="dockNitroTrail" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0%" stopColor="#f472b6" stopOpacity="0" />
        <stop offset="50%" stopColor="#f472b6" stopOpacity="0.65" />
        <stop offset="100%" stopColor="#fbcfe8" stopOpacity="0.95" />
      </linearGradient>
    </defs>
    {/* Glowing horizontal speed streaks */}
    <rect x="6" y="10.2" width="16" height="2.4" rx="1.2" fill="url(#dockNitroTrail)" />
    <rect x="2" y="15.4" width="15" height="2.3" rx="1.15" fill="url(#dockNitroTrail)" />
    <rect x="10" y="20.4" width="7.5" height="2.2" rx="1.1" fill="url(#dockNitroTrail)" />
    <rect x="5" y="25.2" width="13.5" height="2.2" rx="1.1" fill="url(#dockNitroTrail)" />
    <circle cx="5.5" cy="11.4" r="1.2" fill="#f9a8d4" opacity="0.8" />
    <circle cx="7.2" cy="21.5" r="1.15" fill="#f9a8d4" opacity="0.7" />
    {/* Tilted Nitro speed wheel */}
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M29.5 8.5 A11.5 11.5 0 1 0 29.5 31.5 A11.5 11.5 0 1 0 29.5 8.5 Z M29.5 13.8 A6.2 6.2 0 1 1 29.5 26.2 A6.2 6.2 0 1 1 29.5 13.8 Z"
      fill="url(#dockNitroWheel)"
    />
    {/* Diagonal spoke & glowing hub */}
    <line x1="25.2" y1="15.7" x2="33.8" y2="24.3" stroke="url(#dockNitroWheel)" strokeWidth="2.8" strokeLinecap="round" />
    <circle cx="29.5" cy="20" r="3.4" fill="url(#dockNitroWheel)" />
    <circle cx="28.7" cy="19.1" r="1.1" fill="#ffffff" opacity="0.7" />
  </svg>
);

export const DockSettings3DIcon: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
    <defs>
      <linearGradient id="dockGearMetal" x1="0.15" y1="0.05" x2="0.85" y2="0.95">
        <stop offset="0%" stopColor="#f8fafc" />
        <stop offset="42%" stopColor="#cbd5e1" />
        <stop offset="78%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#475569" />
      </linearGradient>
      <linearGradient id="dockGearInner" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#64748b" />
        <stop offset="100%" stopColor="#cbd5e1" />
      </linearGradient>
    </defs>
    <g filter="drop-shadow(0 2px 4px rgba(0,0,0,0.65))">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M17.8 4.4 a2.2 2.2 0 0 1 4.4 0 l.62 2.24 c.76.22 1.48.52 2.16.9 l2.01-1.15 a2.2 2.2 0 0 1 3.0.82 l2.18 3.78 a2.2 2.2 0 0 1-.82 3.0 l-1.97 1.15 c.11.76.11 1.56 0 2.32 l1.97 1.15 a2.2 2.2 0 0 1 .82 3.0 l-2.18 3.78 a2.2 2.2 0 0 1-3.0.82 l-2.01-1.15 c-.68.38-1.4.68-2.16.9 l-.62 2.24 a2.2 2.2 0 0 1-4.4 0 l-.62-2.24 c-.76-.22-1.48-.52-2.16-.9 l-2.01 1.15 a2.2 2.2 0 0 1-3.0-.82 l-2.18-3.78 a2.2 2.2 0 0 1 .82-3.0 l1.97-1.15 c-.11-.76-.11-1.56 0-2.32 l-1.97-1.15 a2.2 2.2 0 0 1-.82-3.0 l2.18-3.78 a2.2 2.2 0 0 1 3.0-.82 l2.01 1.15 c.68-.38 1.4-.68 2.16-.9 l.62-2.24 Z M20 14.3 a5.7 5.7 0 1 0 0 11.4 a5.7 5.7 0 1 0 0-11.4 Z"
        fill="url(#dockGearMetal)"
      />
      <circle cx="20" cy="20" r="8.2" fill="none" stroke="url(#dockGearInner)" strokeWidth="1.35" opacity="0.7" />
    </g>
  </svg>
);

export const StatusIndicator: React.FC<{
  status: PresenceStatus;
  size?: 'xs' | 'sm' | 'md' | 'lg';
  borderColor?: string;
}> = ({ status, size = 'sm', borderColor = 'var(--dc-bg-sidebar)' }) => {
  const dim =
    size === 'xs'
      ? 'w-3 h-3 border-[2.5px] border-solid'
      : size === 'sm'
      ? 'w-3.5 h-3.5 border-[2.5px] border-solid'
      : size === 'md'
      ? 'w-[18px] h-[18px] border-[3.5px] border-solid'
      : 'w-5 h-5 border-[4px] border-solid';

  if (status === 'online') {
    return (
      <span
        style={{ borderColor }}
        className={`${dim} rounded-full bg-[#23a55a] inline-block shrink-0`}
        title="En línea"
      />
    );
  }
  if (status === 'dnd') {
    return (
      <span
        style={{ borderColor }}
        className={`${dim} rounded-full bg-[#da373c] inline-flex items-center justify-center shrink-0`}
        title="No molestar"
      >
        <span className="w-[55%] h-[2px] bg-white rounded-full" />
      </span>
    );
  }
  if (status === 'idle') {
    return (
      <span
        style={{ borderColor }}
        className={`${dim} rounded-full bg-[#f0b232] inline-flex items-center justify-center shrink-0 relative`}
        title="Ausente"
      >
        <span
          style={{ backgroundColor: borderColor }}
          className="w-[45%] h-[45%] rounded-full absolute -top-[1px] -left-[1px]"
        />
      </span>
    );
  }
  return (
    <span
      style={{ borderColor }}
      className={`${dim} rounded-full bg-[#80848e] inline-flex items-center justify-center shrink-0`}
      title="Desconectado"
    >
      <span style={{ backgroundColor: borderColor }} className="w-[46%] h-[46%] rounded-full" />
    </span>
  );
};

export const AvatarArtwork: React.FC<{ avatar: AvatarKey; className?: string }> = ({
  avatar,
  className = 'w-full h-full',
}) => {
  switch (avatar) {
    case 'madara':
      return (
        <img
          src={GENERATED_ASSETS.madaraAvatar}
          alt="Avatar Gato Noir"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'snuf':
      return (
        <img
          src={GENERATED_ASSETS.snufAvatar}
          alt="Avatar Tokyo Night"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'alex':
      return (
        <img
          src={GENERATED_ASSETS.alexAvatar}
          alt="Avatar Atardecer"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'joawasa':
      return (
        <img
          src={GENERATED_ASSETS.joawasaAvatar}
          alt="Avatar Shiba Inu"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'dragon':
      return (
        <img
          src={GENERATED_ASSETS.dragonAvatar}
          alt="Avatar Cumbre B&N"
          referrerPolicy="no-referrer"
          className={`${className} object-cover scale-110`}
        />
      );
    case 'coffee':
    case 'phibi':
      return (
        <img
          src={GENERATED_ASSETS.coffeeAvatar}
          alt="Avatar Café y Vinilo"
          referrerPolicy="no-referrer"
          className={`${className} object-cover`}
        />
      );
    case 'locke':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="lockeClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#lockeClean)" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="2" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
            letterSpacing="-1"
          >
            LK
          </text>
        </svg>
      );
    case 'bumper':
    case 'yourbot':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id={`botClean-${avatar}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={avatar === 'bumper' ? '#2563eb' : '#4f46e5'} />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill={`url(#botClean-${avatar})`} />
          <rect x="26" y="32" width="48" height="36" rx="12" fill="rgba(255,255,255,0.14)" stroke="rgba(255,255,255,0.3)" strokeWidth="2" />
          <circle cx="41" cy="50" r="4.5" fill="#e0f2fe" />
          <circle cx="59" cy="50" r="4.5" fill="#e0f2fe" />
        </svg>
      );
    case 'discrofy':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="discrofyGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#2c2f36" />
              <stop offset="100%" stopColor="#16171b" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#discrofyGrad)" />
          <circle cx="50" cy="50" r="36" fill="#23252b" stroke="#3f424b" strokeWidth="2" />
          <text
            x="50"
            y="55"
            textAnchor="middle"
            fill="#e4e4e7"
            fontSize="14.5"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            Discrofy
          </text>
        </svg>
      );
    case 'dev':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="devGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#4338ca" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#devGrad)" />
          <path
            d="M23 73C21 75 19 72 20 67C23 48 29 24 51 24C71 24 81 37 81 53C81 69 69 76 51 75C40 74 28 74 23 73Z"
            fill="#ffffff"
          />
          <rect x="42" y="37" width="8" height="22" rx="4" fill="#18181b" />
          <rect x="59" y="37" width="8" height="22" rx="4" fill="#18181b" />
        </svg>
      );
    case 'welcomer':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="welcGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#10b981" />
              <stop offset="100%" stopColor="#047857" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#welcGrad)" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            W
          </text>
        </svg>
      );
    case 'carioca':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="cariocaClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ec4899" />
              <stop offset="100%" stopColor="#831843" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#cariocaClean)" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            CR
          </text>
        </svg>
      );
    case 'primordial-bot':
      return (
        <div className={`${className} relative flex items-center justify-center rounded-full overflow-hidden bg-black`}>
          <SafeImage
            src="/assets/primordial-bot-icon.png"
            alt="Primordial"
            fallbackGradient="from-[#ec4899] via-[#7c3aed] to-black"
            fallbackLabel="BOT"
            className="w-full h-full object-cover scale-105"
          />
        </div>
      );
    case 'jorge':
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="jorgeClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e11d48" />
              <stop offset="100%" stopColor="#881337" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#jorgeClean)" />
          <text
            x="50"
            y="59"
            textAnchor="middle"
            fill="#ffffff"
            fontSize="30"
            fontWeight="800"
            fontFamily="sans-serif"
          >
            JG
          </text>
        </svg>
      );
    case 'discord-blurple':
    case 'discord-green':
    case 'discord-yellow':
    case 'discord-red':
    case 'discord-pink':
    case 'discord-cyan': {
      const palette: Record<string, { bg: string; glyph: string; eye: string }> = {
        'discord-blurple': { bg: '#5861EC', glyph: '#ffffff', eye: '#18181b' },
        'discord-green': { bg: '#23a55A', glyph: '#ffffff', eye: '#18181b' },
        'discord-yellow': { bg: '#FEE75C', glyph: '#ffffff', eye: '#18181b' },
        'discord-red': { bg: '#ED4245', glyph: '#ffffff', eye: '#18181b' },
        'discord-pink': { bg: '#EB459E', glyph: '#ffffff', eye: '#18181b' },
        'discord-cyan': { bg: '#00A8FC', glyph: '#ffffff', eye: '#18181b' },
      };
      const chosen = palette[avatar] || palette['discord-blurple'];
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <rect width="100" height="100" fill={chosen.bg} />
          <path
            d="M23 73C21 75 19 72 20 67C23 48 29 24 51 24C71 24 81 37 81 53C81 69 69 76 51 75C40 74 28 74 23 73Z"
            fill={chosen.glyph}
          />
          <rect x="42" y="37" width="8" height="22" rx="4" fill={chosen.eye} />
          <rect x="59" y="37" width="8" height="22" rx="4" fill={chosen.eye} />
        </svg>
      );
    }
    default:
      return (
        <svg viewBox="0 0 100 100" className={className}>
          <defs>
            <linearGradient id="defaultClean" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#5861EC" />
              <stop offset="100%" stopColor="#4c1d95" />
            </linearGradient>
          </defs>
          <rect width="100" height="100" fill="url(#defaultClean)" />
          <path
            d="M23 73C21 75 19 72 20 67C23 48 29 24 51 24C71 24 81 37 81 53C81 69 69 76 51 75C40 74 28 74 23 73Z"
            fill="#ffffff"
          />
          <rect x="42" y="37" width="8" height="22" rx="4" fill="#18181b" />
          <rect x="59" y="37" width="8" height="22" rx="4" fill="#18181b" />
        </svg>
      );
  }
};

export const AvatarDecorationRing: React.FC<{
  decoration: DecorationId;
  accentColor?: string;
}> = ({ decoration, accentColor }) => {
  if (decoration === 'none') return null;

  const uploadedAccessory = UPLOADED_FRAME_MAP[decoration];
  if (uploadedAccessory) {
    return (
      <div className="absolute -inset-[28%] w-[156%] h-[156%] pointer-events-none z-10 overflow-visible flex items-center justify-center">
        {/* Main Animated Profile Accessory PNG (clean matte render, no glow) */}
        <img
          src={uploadedAccessory.url}
          alt={uploadedAccessory.label}
          referrerPolicy="no-referrer"
          className={`relative z-10 w-full h-full object-contain ${uploadedAccessory.animClass} select-none`}
        />
      </div>
    );
  }

  /* 1. Hoshimi Miyabi — Glacial Cyan Foxfire Halo, Kitsune Eye & Frost Talisman */
  if (decoration === 'miyabi') {
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="miyabiFlameGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a5f3fc" />
              <stop offset="45%" stopColor="#22d3ee" />
              <stop offset="100%" stopColor="#0284c7" />
            </linearGradient>
            <linearGradient id="miyabiScarfGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#09090b" />
              <stop offset="50%" stopColor="#27272a" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
            <filter id="miyabiGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="url(#miyabiFlameGrad)" strokeWidth="2.2" opacity="0.65" />
          <g className="anim-flame" filter="url(#miyabiGlow)">
            <path
              d="M14 48 Q20 10 62 7 Q89 9 102 26 Q81 15 56 20 Q33 25 14 48 Z"
              fill="url(#miyabiFlameGrad)"
              opacity="0.95"
            />
            <path d="M24 26 Q47 3 80 13 Q57 10 38 22 Z" fill="#ecfeff" opacity="0.82" />
            <path d="M98 76 Q92 103 60 112 Q84 98 94 74 Z" fill="#22d3ee" opacity="0.7" />
          </g>
          {/* Floating Kitsune Spirit Mask */}
          <g className="anim-float">
            <circle cx="95" cy="28" r="14" fill="#09090b" stroke="#22d3ee" strokeWidth="2.2" />
            <circle cx="95" cy="28" r="11" fill="none" stroke="#67e8f9" strokeWidth="0.7" opacity="0.6" />
            <path d="M84 15 L89 21 M104 15 L99 21" stroke="#22d3ee" strokeWidth="2.6" strokeLinecap="round" />
            <g className="anim-eye-blink">
              <ellipse cx="95" cy="29" rx="7.2" ry="4" fill="#ef4444" />
              <ellipse cx="95" cy="29" rx="3" ry="3.8" fill="#09090b" />
              <circle cx="96.5" cy="27.5" r="1.1" fill="#ffffff" />
            </g>
          </g>
          {/* Traditional Hairpin & Collar */}
          <path d="M22 92 Q60 115 98 92" stroke="url(#miyabiScarfGrad)" strokeWidth="8" fill="none" strokeLinecap="round" />
          <path d="M26 92 Q60 111 94 92" stroke="#52525b" strokeWidth="2" fill="none" strokeLinecap="round" />
          <rect x="44" y="96" width="32" height="10" rx="5" fill="#f4f4f5" stroke="#18181b" strokeWidth="1.8" />
          <line x1="55" y1="97" x2="55" y2="105" stroke="#18181b" strokeWidth="1.4" />
          <line x1="65" y1="97" x2="65" y2="105" stroke="#18181b" strokeWidth="1.4" />
          {/* Frost Talisman */}
          <g className="anim-sway">
            <rect
              x="7"
              y="66"
              width="16"
              height="19"
              rx="2.5"
              fill="#f4f4f5"
              stroke="#18181b"
              strokeWidth="1.5"
              transform="rotate(-14 15 75)"
            />
            <path d="M12 70 L18 70 M15 70 L15 80 M12 75 L18 75" stroke="#0891b2" strokeWidth="1.8" strokeLinecap="round" transform="rotate(-14 15 75)" />
          </g>
        </svg>
      </div>
    );
  }

  /* 2. Ellen Joe — Shark Maid Headband, Dorsal Teeth & Crimson Tail Accent */
  if (decoration === 'ellen') {
    return (
      <div className="absolute -inset-[20%] w-[140%] h-[140%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="ellenRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#f43f5e" />
              <stop offset="50%" stopColor="#e4e4e7" />
              <stop offset="100%" stopColor="#38bdf8" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50.5" fill="none" stroke="url(#ellenRing)" strokeWidth="2.5" opacity="0.7" />
          <g className="anim-float">
            <path d="M16 40 Q60 -2 104 40" stroke="#f8fafc" strokeWidth="9" fill="none" strokeLinecap="round" />
            <path d="M20 39 Q60 2 100 39" stroke="#e11d48" strokeWidth="3" fill="none" strokeLinecap="round" />
            <polygon points="31,27 39,40 47,24" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" strokeLinejoin="round" />
            <polygon points="52,17 60,33 68,17" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" strokeLinejoin="round" />
            <polygon points="73,24 81,40 89,27" fill="#ffffff" stroke="#18181b" strokeWidth="1.2" strokeLinejoin="round" />
          </g>
          <path d="M22 86 Q60 117 98 86" stroke="#09090b" strokeWidth="8.5" fill="none" strokeLinecap="round" />
          <path d="M25 86 Q60 114 95 86" stroke="#27272a" strokeWidth="3" fill="none" strokeLinecap="round" />
          <polygon points="38,96 45,83 52,99" fill="#f8fafc" stroke="#18181b" strokeWidth="1" />
          <polygon points="68,99 75,83 82,96" fill="#f8fafc" stroke="#18181b" strokeWidth="1" />
          <circle cx="96" cy="84" r="7.5" fill="#e11d48" stroke="#ffffff" strokeWidth="1.8" />
          <circle cx="96" cy="84" r="2.6" fill="#fef2f2" />
        </svg>
      </div>
    );
  }

  /* 3. Burnice White — Nitro-Fuel Blazing Pyromaniac Corona */
  if (decoration === 'burnice') {
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="burniceRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef9c3" />
              <stop offset="38%" stopColor="#fb923c" />
              <stop offset="75%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#991b1b" />
            </linearGradient>
            <filter id="burniceGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.5" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g className="anim-ember" filter="url(#burniceGlow)">
            <circle cx="60" cy="60" r="50.5" fill="none" stroke="url(#burniceRing)" strokeWidth="5" />
            <circle cx="60" cy="60" r="47" fill="none" stroke="#fef08a" strokeWidth="1.2" opacity="0.75" />
            <path d="M13 52 Q2 18 33 7 Q23 23 36 27 Q20 33 13 52 Z" fill="url(#burniceRing)" />
            <path d="M107 52 Q118 18 87 7 Q97 23 84 27 Q100 33 107 52 Z" fill="url(#burniceRing)" />
            <path d="M48 11 Q60 -3 72 11 Q60 15 48 11 Z" fill="#fef08a" />
          </g>
          <g className="anim-flame">
            <path d="M22 96 Q16 86 24 81 Q31 86 22 96 Z" fill="#fde047" />
            <path d="M98 96 Q91 86 99 81 Q106 86 98 96 Z" fill="#fb923c" />
            <circle cx="60" cy="112" r="3.2" fill="#fef08a" />
          </g>
        </svg>
      </div>
    );
  }

  /* 4. Lofi Plants — Botanical Terrarium Vine & Morning Dew Ring */
  if (decoration === 'plantas' || decoration === 'lofi') {
    return (
      <div className="absolute -inset-[20%] w-[140%] h-[140%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-sway">
          <defs>
            <linearGradient id="lofiVineGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#a3e635" />
              <stop offset="50%" stopColor="#4d7c0f" />
              <stop offset="100%" stopColor="#15803d" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50.5" fill="none" stroke="url(#lofiVineGrad)" strokeWidth="4.2" opacity="0.95" />
          <path d="M18 42 Q32 8 64 11 Q95 15 102 48" stroke="#84cc16" strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M20 76 Q32 108 62 108 Q92 106 100 76" stroke="#84cc16" strokeWidth="2.4" fill="none" strokeLinecap="round" opacity="0.9" />
          <ellipse cx="21" cy="46" rx="7" ry="10.5" fill="#65a30d" stroke="#365314" strokeWidth="1" transform="rotate(-24 21 46)" />
          <ellipse cx="15" cy="68" rx="6" ry="9" fill="#84cc16" stroke="#365314" strokeWidth="1" transform="rotate(14 15 68)" />
          <ellipse cx="99" cy="44" rx="7" ry="10.5" fill="#4d7c0f" stroke="#365314" strokeWidth="1" transform="rotate(24 99 44)" />
          <ellipse cx="101" cy="67" rx="6" ry="9" fill="#65a30d" stroke="#365314" strokeWidth="1" transform="rotate(-14 101 67)" />
          <circle cx="50" cy="12" r="5.2" fill="#fef08a" />
          <circle cx="50" cy="12" r="2.2" fill="#f97316" />
          <circle cx="78" cy="17" r="4.2" fill="#fde047" />
          <circle cx="78" cy="17" r="1.8" fill="#ea580c" />
          <circle cx="88" cy="98" r="4.5" fill="#7dd3fc" opacity="0.92" />
        </svg>
      </div>
    );
  }

  /* 5. Onda cromática — Studio Liquid Iridescent Prism Swirl */
  if (decoration === 'croma') {
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-spin-slow"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 42%, rgba(0,0,0,0.9) 50%, black 66%, transparent 94%)',
            maskImage:
              'radial-gradient(circle, transparent 42%, rgba(0,0,0,0.9) 50%, black 66%, transparent 94%)',
            mixBlendMode: 'screen',
            filter: 'saturate(1.35) contrast(1.12) drop-shadow(0 0 14px rgba(168,85,247,0.75))',
          }}
        >
          <img
            src={GENERATED_ASSETS.shopCromaArt}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-115"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible">
          <defs>
            <linearGradient id="cromaRim" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#e879f9" />
              <stop offset="100%" stopColor="#fde047" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="44.5" fill="none" stroke="url(#cromaRim)" strokeWidth="1.6" opacity="0.85" />
          <g className="anim-twinkle">
            <path d="M98 20 L100 25 L105 27 L100 29 L98 34 L96 29 L91 27 L96 25 Z" fill="#ffffff" />
            <path d="M22 92 L23.5 95.5 L27 97 L23.5 98.5 L22 102 L20.5 98.5 L17 97 L20.5 95.5 Z" fill="#e879f9" />
          </g>
        </svg>
      </div>
    );
  }

  /* 6. Gato cómodo — Sleeping Ginger Tabby Purring Above Avatar */
  if (decoration === 'gato') {
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <defs>
            <linearGradient id="tabbyFur" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="100%" stopColor="#c2410c" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50" fill="none" stroke="#fb923c" strokeWidth="2.5" opacity="0.5" />
          <ellipse cx="60" cy="19" rx="25" ry="13.5" fill="url(#tabbyFur)" stroke="#7c2d12" strokeWidth="1.6" />
          <path d="M47 11 Q51 19 47 26 M58 9 Q62 19 58 27 M69 10 Q73 19 69 26" stroke="#7c2d12" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          <polygon points="41,14 46,2 54,12" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="66,12 74,2 79,14" fill="#ea580c" stroke="#7c2d12" strokeWidth="1.4" strokeLinejoin="round" />
          <polygon points="44,12 47,5 51,11" fill="#fed7aa" />
          <polygon points="69,11 73,5 76,12" fill="#fed7aa" />
          <path d="M49 19 Q53 22 57 19 M63 19 Q67 22 71 19" stroke="#fef3c7" strokeWidth="1.9" fill="none" strokeLinecap="round" />
          <path d="M82 22 Q100 26 94 40" stroke="#c2410c" strokeWidth="5.5" fill="none" strokeLinecap="round" />
          <text x="90" y="13" fill="#fde047" fontSize="9.5" fontWeight="900">
            Zzz
          </text>
        </svg>
      </div>
    );
  }

  /* 7. Alex Cyber HUD Ring */
  if (decoration === 'alex') {
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="alexRingGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#60a5fa" />
            </linearGradient>
          </defs>
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            <circle cx="60" cy="60" r="51" fill="none" stroke="url(#alexRingGrad)" strokeWidth="3.8" strokeDasharray="24 6 6 6" />
            <circle cx="96" cy="24" r="4.5" fill="#fbbf24" stroke="#09090b" strokeWidth="1.2" />
            <circle cx="24" cy="96" r="4" fill="#38bdf8" stroke="#09090b" strokeWidth="1.2" />
          </g>
          <g className="anim-spin-reverse" style={{ transformOrigin: '60px 60px' }}>
            <circle cx="60" cy="60" r="55" fill="none" stroke="#38bdf8" strokeWidth="1" strokeDasharray="10 14" opacity="0.6" />
          </g>
        </svg>
      </div>
    );
  }

  /* 8. Marvel Deadpool & Wolverine — Crossed Adamantium Claws & Twin Forged Katanas */
  if (decoration === 'deadpool' || decoration === 'wolverine') {
    const isWolv = decoration === 'wolverine';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="katanaSteel" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#cbd5e1" />
              <stop offset="85%" stopColor="#ef4444" />
              <stop offset="100%" stopColor="#7f1d1d" />
            </linearGradient>
            <linearGradient id="adamantium" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
          </defs>
          {isWolv ? (
            <g className="anim-ember">
              <circle cx="60" cy="60" r="50.5" fill="none" stroke="#eab308" strokeWidth="4.2" />
              <circle cx="60" cy="60" r="47" fill="none" stroke="#fef08a" strokeWidth="1.2" opacity="0.7" />
              <path d="M8 28 L37 45 M5 37 L34 52 M14 18 L41 37" stroke="#09090b" strokeWidth="6.4" strokeLinecap="round" />
              <path d="M8 28 L37 45 M5 37 L34 52 M14 18 L41 37" stroke="url(#adamantium)" strokeWidth="3.6" strokeLinecap="round" />
              <path d="M112 28 L83 45 M115 37 L86 52 M106 18 L79 37" stroke="#09090b" strokeWidth="6.4" strokeLinecap="round" />
              <path d="M112 28 L83 45 M115 37 L86 52 M106 18 L79 37" stroke="url(#adamantium)" strokeWidth="3.6" strokeLinecap="round" />
              <polygon points="56,6 64,6 60,15" fill="#fde047" />
            </g>
          ) : (
            <g className="anim-ember">
              {/* Crossed Katanas behind circle */}
              <line x1="10" y1="10" x2="110" y2="110" stroke="#09090b" strokeWidth="7.5" strokeLinecap="round" />
              <line x1="10" y1="10" x2="110" y2="110" stroke="url(#katanaSteel)" strokeWidth="4.2" strokeLinecap="round" />
              <line x1="110" y1="10" x2="10" y2="110" stroke="#09090b" strokeWidth="7.5" strokeLinecap="round" />
              <line x1="110" y1="10" x2="10" y2="110" stroke="url(#katanaSteel)" strokeWidth="4.2" strokeLinecap="round" />
              {/* Katana Tsuba Guards */}
              <rect x="8" y="16" width="12" height="3.5" rx="1.5" fill="#facc15" transform="rotate(-45 14 18)" />
              <rect x="100" y="16" width="12" height="3.5" rx="1.5" fill="#facc15" transform="rotate(45 106 18)" />
              <circle cx="60" cy="60" r="50.5" fill="none" stroke="#dc2626" strokeWidth="4.8" />
              <circle cx="60" cy="60" r="47" fill="none" stroke="#fecaca" strokeWidth="1" opacity="0.7" />
              <circle cx="60" cy="109" r="5" fill="#dc2626" stroke="#ffffff" strokeWidth="1.5" />
            </g>
          )}
        </svg>
      </div>
    );
  }

  /* 9. Dead by Daylight — The Entity's Jagged Claw Ring & Embers */
  if (decoration === 'dbd') {
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <defs>
            <linearGradient id="dbdFireRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fb923c" />
              <stop offset="50%" stopColor="#dc2626" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50.5" fill="none" stroke="url(#dbdFireRing)" strokeWidth="4.2" />
          <circle cx="60" cy="60" r="47" fill="none" stroke="#fed7aa" strokeWidth="0.9" strokeDasharray="12 6" opacity="0.6" />
          <path d="M10 22 Q20 35 34 45 L20 38 Z" fill="#ea580c" stroke="#09090b" strokeWidth="1.4" />
          <path d="M110 22 Q100 35 86 45 L100 38 Z" fill="#dc2626" stroke="#09090b" strokeWidth="1.4" />
          <path d="M12 96 Q24 85 35 76 L24 91 Z" fill="#f97316" stroke="#09090b" strokeWidth="1.4" />
          <path d="M108 96 Q96 85 85 76 L96 91 Z" fill="#ea580c" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="26" cy="14" r="2.6" fill="#fde047" />
          <circle cx="96" cy="92" r="2.6" fill="#fb923c" />
          <circle cx="60" cy="8" r="2.4" fill="#fca5a5" />
        </svg>
      </div>
    );
  }

  /* 10. Almas atrapadas / Observador — Spectral Eyes & Reaching Ink Hands */
  if (decoration === 'almas' || decoration === 'observador') {
    const isSouls = decoration === 'almas';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ghost">
          <circle cx="60" cy="60" r="50.5" fill="none" stroke="#e4e4e7" strokeWidth="2.8" strokeDasharray="16 5 5 5" opacity="0.85" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#71717a" strokeWidth="1" strokeDasharray="6 8" opacity="0.55" />
          {isSouls ? (
            <>
              {/* Reaching Spectral Hands */}
              <path d="M14 78 L8 60 M18 76 L14 55 M22 76 L21 56 M26 78 L27 60" stroke="#e4e4e7" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M14 78 Q20 88 28 82" fill="#e4e4e7" stroke="#09090b" strokeWidth="1.2" />
              <path d="M94 42 L91 23 M99 41 L99 20 M104 42 L106 23 M108 45 L112 28" stroke="#f4f4f5" strokeWidth="2.4" strokeLinecap="round" />
              <path d="M93 43 Q101 52 109 45" fill="#f4f4f5" stroke="#09090b" strokeWidth="1.2" />
            </>
          ) : (
            <>
              <g className="anim-eye-blink">
                <ellipse cx="95" cy="26" rx="12" ry="6.2" fill="#ffffff" stroke="#09090b" strokeWidth="1.6" />
                <circle cx="95" cy="26" r="3.6" fill="#09090b" />
                <circle cx="96.3" cy="24.7" r="1.2" fill="#ffffff" />
              </g>
              <g className="anim-eye-blink">
                <ellipse cx="24" cy="91" rx="10" ry="5.2" fill="#e4e4e7" stroke="#09090b" strokeWidth="1.6" />
                <circle cx="24" cy="91" r="2.9" fill="#09090b" />
                <circle cx="25" cy="89.8" r="1" fill="#ffffff" />
              </g>
              <g className="anim-eye-blink">
                <ellipse cx="26" cy="26" rx="7.5" ry="4" fill="#d4d4d8" stroke="#09090b" strokeWidth="1.4" />
                <circle cx="26" cy="26" r="2.2" fill="#09090b" />
              </g>
            </>
          )}
        </svg>
      </div>
    );
  }

  /* 11. Llama infernal & Cerbero — Studio-Painted Swirling Hellfire Ring */
  if (decoration === 'llama' || decoration === 'cerbero') {
    const isCerb = decoration === 'cerbero';
    return (
      <div className="absolute -inset-[28%] w-[156%] h-[156%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-spin-slow"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 49%, black 66%, transparent 94%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 49%, black 66%, transparent 94%)',
            mixBlendMode: 'screen',
            filter: 'saturate(1.25) drop-shadow(0 0 14px rgba(236,72,153,0.85))',
          }}
        >
          <img
            src={GENERATED_ASSETS.shopLlamaInfernal}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-120"
          />
        </div>
        {isCerb && (
          <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible anim-ember">
            <circle cx="98" cy="22" r="4.5" fill="#f472b6" />
            <circle cx="22" cy="98" r="4" fill="#fde047" />
          </svg>
        )}
      </div>
    );
  }

  /* 12. Orejas de gato — Ultra-Plush Multi-Swatch Cat Ears & Tapered Whiskers */
  if (decoration === 'orejas') {
    const isNoir = accentColor === '#18181b';
    const innerTint = isNoir ? '#3f3f46' : accentColor || '#f9a8d4';
    const outerTint = isNoir
      ? '#18181b'
      : accentColor === '#fde047'
      ? '#fefce8'
      : accentColor === '#86efac'
      ? '#f0fdf4'
      : accentColor === '#c084fc'
      ? '#faf5ff'
      : '#f8fafc';
    const shadowTint = isNoir
      ? '#09090b'
      : accentColor === '#fde047'
      ? '#fef08a'
      : accentColor === '#86efac'
      ? '#bbf7d0'
      : accentColor === '#c084fc'
      ? '#e9d5ff'
      : '#e2e8f0';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <defs>
            <linearGradient id={`catEarOuterL-${isNoir ? 'noir' : 'light'}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isNoir ? '#3f3f46' : '#ffffff'} />
              <stop offset="65%" stopColor={outerTint} />
              <stop offset="100%" stopColor={shadowTint} />
            </linearGradient>
            <linearGradient id="catEarInner" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={innerTint} />
              <stop offset="100%" stopColor={innerTint} stopOpacity="0.55" />
            </linearGradient>
            <filter id="plushShadow" x="-20%" y="-20%" width="140%" height="140%">
              <feDropShadow dx="0" dy="2" stdDeviation="2" floodColor="#000000" floodOpacity="0.45" />
            </filter>
          </defs>
          <g filter="url(#plushShadow)">
            {/* Left Plush Ear */}
            <path
              d="M15 49 Q13 13 24 8 Q37 12 49 28 Q32 36 15 49 Z"
              fill={`url(#catEarOuterL-${isNoir ? 'noir' : 'light'})`}
              stroke={isNoir ? '#e4e4e7' : '#18181b'}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M20 42 Q20 19 26 15 Q35 19 43 29 Q31 35 20 42 Z" fill="url(#catEarInner)" />
            <path d="M23 38 L29 29 M28 36 L34 28" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" strokeLinecap="round" />
            {/* Right Plush Ear */}
            <path
              d="M105 49 Q107 13 96 8 Q83 12 71 28 Q88 36 105 49 Z"
              fill={`url(#catEarOuterL-${isNoir ? 'noir' : 'light'})`}
              stroke={isNoir ? '#e4e4e7' : '#18181b'}
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M100 42 Q100 19 94 15 Q85 19 77 29 Q89 35 100 42 Z" fill="url(#catEarInner)" />
            <path d="M97 38 L91 29 M92 36 L86 28" stroke="#ffffff" strokeWidth="1.5" opacity="0.8" strokeLinecap="round" />
          </g>
          {/* Tapered Double-Tone Whiskers */}
          <g strokeLinecap="round">
            <path d="M2 53 L22 58 M0 64 L21 64 M3 75 L22 70" stroke="#09090b" strokeWidth="3.6" />
            <path d="M118 53 L98 58 M120 64 L99 64 M117 75 L98 70" stroke="#09090b" strokeWidth="3.6" />
            <path d="M2 53 L22 58 M0 64 L21 64 M3 75 L22 70" stroke="#f8fafc" strokeWidth="1.3" opacity="0.85" />
            <path d="M118 53 L98 58 M120 64 L99 64 M117 75 L98 70" stroke="#f8fafc" strokeWidth="1.3" opacity="0.85" />
          </g>
        </svg>
      </div>
    );
  }

  /* 13. Hora de pesadilla — Studio-Inked Manga Horror Maw & Claws Ring */
  if (decoration === 'pesadilla') {
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-ghost"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, black 45%, black 75%, transparent 90%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, black 45%, black 75%, transparent 90%)',
            filter: 'contrast(1.18) drop-shadow(0 2px 10px rgba(0,0,0,0.9))',
          }}
        >
          <img
            src={GENERATED_ASSETS.decoRingPesadilla}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-105"
          />
        </div>
      </div>
    );
  }

  /* 14. Espectro — Studio-Painted Monochrome Manga Wraith */
  if (decoration === 'espectro') {
    return (
      <div className="absolute -inset-[28%] w-[156%] h-[156%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-ghost"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 49%, black 76%, transparent 96%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 49%, black 76%, transparent 96%)',
            filter: 'contrast(1.12) drop-shadow(0 2px 10px rgba(0,0,0,0.85))',
          }}
        >
          <img
            src={GENERATED_ASSETS.shopEspectroArt}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-105"
          />
        </div>
      </div>
    );
  }

  /* 15. el mismo pato — Crystalline Pond Ripple & Illustrated Diving Duck */
  if (decoration === 'pato') {
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="duckPondRing" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#e0f2fe" />
              <stop offset="50%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#7dd3fc" />
            </linearGradient>
            <linearGradient id="duckFeather" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="51" fill="none" stroke="url(#duckPondRing)" strokeWidth="3.5" opacity="0.92" />
          <circle cx="60" cy="60" r="55" fill="none" stroke="#bae6fd" strokeWidth="1.2" strokeDasharray="16 8" opacity="0.65" />
          <ellipse cx="22" cy="24" rx="12" ry="5" fill="#4ade80" stroke="#166534" strokeWidth="1.2" transform="rotate(-16 22 24)" />
          <path d="M14 25 L22 24" stroke="#166534" strokeWidth="1" transform="rotate(-16 22 24)" />
          <g className="anim-float">
            <ellipse cx="92" cy="23" rx="16.5" ry="12.5" fill="url(#duckFeather)" stroke="#94a3b8" strokeWidth="1.2" />
            <ellipse cx="87" cy="19" rx="10" ry="6" fill="#ffffff" />
            <path d="M96 30 L103 44 L110 39 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="1" strokeLinejoin="round" />
            <path d="M102 27 L112 37 L116 31 Z" fill="#f97316" stroke="#c2410c" strokeWidth="1" strokeLinejoin="round" />
            <circle cx="80" cy="36" r="10.5" fill="url(#duckFeather)" stroke="#cbd5e1" strokeWidth="1.2" />
            <path d="M70 36 Q57 38 58 43 Q62 46 72 43 Z" fill="#fb923c" stroke="#c2410c" strokeWidth="1" strokeLinejoin="round" />
            <circle cx="75.5" cy="34.5" r="2" fill="#0f172a" />
            <circle cx="76.2" cy="33.8" r="0.7" fill="#ffffff" />
            <circle cx="61" cy="22" r="2.7" fill="#e0f2fe" opacity="0.95" />
            <circle cx="52" cy="16" r="1.9" fill="#e0f2fe" opacity="0.85" />
          </g>
        </svg>
      </div>
    );
  }

  /* 16. Satoru Gojo — Studio-Rendered Electric Cyan & Violet Infinity Halo */
  if (decoration === 'gojo') {
    return (
      <div className="absolute -inset-[28%] w-[156%] h-[156%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-spin-slow"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 48%, black 70%, transparent 95%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 48%, black 70%, transparent 95%)',
            mixBlendMode: 'screen',
            filter: 'saturate(1.25) drop-shadow(0 0 14px rgba(56,189,248,0.85))',
          }}
        >
          <img
            src={GENERATED_ASSETS.decoRingGojo}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-115"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="44" fill="none" stroke="#bae6fd" strokeWidth="1.2" opacity="0.7" />
        </svg>
      </div>
    );
  }

  /* 17. Ryomen Sukuna — Studio-Rendered Malevolent Shrine Fire & Slash Ring */
  if (decoration === 'sukuna') {
    return (
      <div className="absolute -inset-[28%] w-[156%] h-[156%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-ember"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 48%, black 70%, transparent 95%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.92) 48%, black 70%, transparent 95%)',
            mixBlendMode: 'screen',
            filter: 'saturate(1.25) drop-shadow(0 0 14px rgba(239,68,68,0.85))',
          }}
        >
          <img
            src={GENERATED_ASSETS.decoRingSukuna}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-115"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="44" fill="none" stroke="#fca5a5" strokeWidth="1.1" opacity="0.55" />
        </svg>
      </div>
    );
  }

  /* 18. Yuji Itadori — Layered Crimson Jujutsu Collar & Black Flash Lightning */
  if (decoration === 'yuji') {
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="yujiHood" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#dc2626" />
              <stop offset="50%" stopColor="#991b1b" />
              <stop offset="100%" stopColor="#450a0a" />
            </linearGradient>
            <filter id="blackFlashGlow" x="-30%" y="-30%" width="160%" height="160%">
              <feGaussianBlur stdDeviation="2.2" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <circle cx="60" cy="60" r="50.5" fill="none" stroke="#ef4444" strokeWidth="2.4" opacity="0.65" />
          {/* Draped Crimson Collar */}
          <path
            d="M14 78 Q60 123 106 78 Q88 100 60 103 Q32 100 14 78 Z"
            fill="url(#yujiHood)"
            stroke="#270606"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M22 86 Q60 114 98 86" stroke="#f87171" strokeWidth="2.4" fill="none" opacity="0.7" />
          <path d="M32 95 Q60 112 88 95" stroke="#450a0a" strokeWidth="2" fill="none" opacity="0.6" />
          {/* Black Flash Cursed Sparks */}
          <g filter="url(#blackFlashGlow)" className="anim-flame">
            <path d="M95 10 L74 30 L88 33 L67 55" stroke="#09090b" strokeWidth="6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M95 10 L74 30 L88 33 L67 55" stroke="#fb7185" strokeWidth="3.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M95 10 L74 30 L88 33 L67 55" stroke="#ffffff" strokeWidth="1.2" fill="none" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M25 14 L38 28 L29 31 L42 44" stroke="#ef4444" strokeWidth="2.6" fill="none" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      </div>
    );
  }

  /* 19. Grabado japonés — Studio-Rendered Sumi-e Brush Circle, Red Seal & Sakura Petals */
  if (decoration === 'grabado') {
    return (
      <div className="absolute -inset-[27%] w-[154%] h-[154%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, black 46%, black 80%, transparent 96%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, black 46%, black 80%, transparent 96%)',
            filter: 'drop-shadow(0 0 8px rgba(255,255,255,0.22))',
          }}
        >
          <img
            src={GENERATED_ASSETS.decoRingGrabado}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-108"
          />
        </div>
      </div>
    );
  }

  /* 20. Lobo y Luna — Studio-Rendered Filigree Crescent Moon & Twilight Mist Halo */
  if (decoration === 'lobo') {
    return (
      <div className="absolute -inset-[28%] w-[156%] h-[156%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-float"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.95) 47%, black 75%, transparent 96%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.95) 47%, black 75%, transparent 96%)',
            mixBlendMode: 'screen',
            filter: 'saturate(1.2) drop-shadow(0 0 12px rgba(192,132,252,0.8))',
          }}
        >
          <img
            src={GENERATED_ASSETS.decoRingLobo}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-110"
          />
        </div>
      </div>
    );
  }

  /* 21. Hora del tentempié (Night Terrors) — Manga Ink Jagged Teeth Ring */
  if (decoration === 'tentempie') {
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-ghost"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, black 46%, black 76%, transparent 92%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, black 46%, black 76%, transparent 92%)',
            filter: 'contrast(1.25) drop-shadow(0 2px 10px rgba(0,0,0,0.95))',
          }}
        >
          <img
            src={GENERATED_ASSETS.decoRingPesadilla}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-108"
          />
        </div>
      </div>
    );
  }

  /* 22. Polilla fantasma (Dark Folklore) — Veined Spectral Luna-Moth Wings & Plumed Antennae */
  if (decoration === 'polilla') {
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <defs>
            <linearGradient id="mothWingL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor="#d4d4d8" />
              <stop offset="100%" stopColor="#52525b" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="49.5" fill="none" stroke="#e4e4e7" strokeWidth="1.8" opacity="0.65" />
          {/* Feathered Moth Antennae on Top */}
          <path d="M55 15 Q40 1 20 7 Q31 15 48 18" fill="url(#mothWingL)" stroke="#27272a" strokeWidth="1.1" />
          <path d="M65 15 Q80 1 100 7 Q89 15 72 18" fill="url(#mothWingL)" stroke="#27272a" strokeWidth="1.1" />
          {/* Sculpted Veined Moth Wings */}
          <path d="M12 61 Q2 89 22 106 Q42 114 53 98 Q36 86 24 60 Z" fill="url(#mothWingL)" stroke="#18181b" strokeWidth="1.3" opacity="0.95" />
          <path d="M108 61 Q118 89 98 106 Q78 114 67 98 Q84 86 96 60 Z" fill="url(#mothWingL)" stroke="#18181b" strokeWidth="1.3" opacity="0.95" />
          <circle cx="24" cy="91" r="4.8" fill="#18181b" stroke="#f4f4f5" strokeWidth="1.2" />
          <circle cx="96" cy="91" r="4.8" fill="#18181b" stroke="#f4f4f5" strokeWidth="1.2" />
          <circle cx="24" cy="91" r="1.8" fill="#ef4444" />
          <circle cx="96" cy="91" r="1.8" fill="#ef4444" />
        </svg>
      </div>
    );
  }

  /* 23. Flores de luna (Dark Folklore) — Blooming Botanical Moonflowers & Climbing Vines */
  if (decoration === 'flores-luna') {
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-sway"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, black 47%, black 80%, transparent 96%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, black 47%, black 80%, transparent 96%)',
            filter: 'saturate(1.2) drop-shadow(0 0 12px rgba(187,247,208,0.55))',
          }}
        >
          <img
            src={GENERATED_ASSETS.shopMoonflowersArt}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-110"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="45" fill="none" stroke="#86efac" strokeWidth="1.3" opacity="0.7" />
          <circle cx="60" cy="8" r="5" fill="#fef9c3" />
          <circle cx="24" cy="90" r="5.5" fill="#fef08a" stroke="#4d7c0f" strokeWidth="1.2" />
          <circle cx="96" cy="88" r="5.5" fill="#fef9c3" stroke="#4d7c0f" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  /* 24. Cuernos de demonio (Dark Folklore) — Ridged Cryptid Horns & Furry Ears */
  if (decoration === 'cuernos') {
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <defs>
            <linearGradient id="hornMetal" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#cbd5e1" />
              <stop offset="45%" stopColor="#334155" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="49.5" fill="none" stroke="#64748b" strokeWidth="2.4" opacity="0.7" />
          <path d="M25 43 Q6 16 23 2 Q20 19 35 32 Z" fill="url(#hornMetal)" stroke="#e2e8f0" strokeWidth="1.1" />
          <path d="M95 43 Q114 16 97 2 Q100 19 85 32 Z" fill="url(#hornMetal)" stroke="#e2e8f0" strokeWidth="1.1" />
          <path d="M18 30 L27 28 M16 21 L24 20 M102 30 L93 28 M104 21 L96 20" stroke="#94a3b8" strokeWidth="1.1" strokeLinecap="round" />
          <path d="M15 48 Q2 35 12 26 Q23 35 28 45 Z" fill="#1e293b" stroke="#fb923c" strokeWidth="1.2" />
          <path d="M105 48 Q118 35 108 26 Q97 35 92 45 Z" fill="#1e293b" stroke="#fb923c" strokeWidth="1.2" />
          <circle cx="22" cy="4" r="1.8" fill="#fb923c" />
          <circle cx="98" cy="4" r="1.8" fill="#fb923c" />
        </svg>
      </div>
    );
  }

  /* 25. Fuegos fatuos (Dark Folklore) — Orbiting Cyan-Emerald Spectral Wisps */
  if (decoration === 'fuegos-fatuos') {
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-spin-slow">
          <defs>
            <radialGradient id="wispGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="35%" stopColor="#5eead4" />
              <stop offset="100%" stopColor="#0d9488" stopOpacity="0" />
            </radialGradient>
          </defs>
          <circle cx="60" cy="60" r="49" fill="none" stroke="#2dd4bf" strokeWidth="2.4" strokeDasharray="20 8" opacity="0.65" />
          <circle cx="22" cy="30" r="15" fill="url(#wispGlow)" />
          <circle cx="98" cy="36" r="12" fill="url(#wispGlow)" />
          <circle cx="88" cy="96" r="16" fill="url(#wispGlow)" />
          <circle cx="24" cy="86" r="11" fill="url(#wispGlow)" />
          <path d="M56 12 Q60 2 65 12 Q60 17 56 12 Z" fill="#ccfbf1" />
        </svg>
      </div>
    );
  }

  /* 26. El Ente (Dead by Daylight) — Blazing Orange-Black Entity Spider Claws */
  if (decoration === 'el-ente') {
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <defs>
            <linearGradient id="entityClaw" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fdba74" />
              <stop offset="50%" stopColor="#ea580c" />
              <stop offset="100%" stopColor="#09090b" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="49.5" fill="none" stroke="#f97316" strokeWidth="3.2" opacity="0.9" />
          <circle cx="60" cy="60" r="46.5" fill="none" stroke="#fed7aa" strokeWidth="0.9" opacity="0.6" />
          <path d="M18 32 Q5 12 29 6 Q18 21 31 32 Z" fill="url(#entityClaw)" stroke="#09090b" strokeWidth="1.3" />
          <path d="M102 32 Q115 12 91 6 Q102 21 89 32 Z" fill="url(#entityClaw)" stroke="#09090b" strokeWidth="1.3" />
          <path d="M12 76 Q-1 97 23 110 Q16 90 25 80 Z" fill="url(#entityClaw)" stroke="#09090b" strokeWidth="1.3" />
          <path d="M108 76 Q121 97 97 110 Q104 90 95 80 Z" fill="url(#entityClaw)" stroke="#09090b" strokeWidth="1.3" />
          <path d="M55 12 Q60 -3 68 8 Q62 15 60 15 Z" fill="#fb923c" />
        </svg>
      </div>
    );
  }

  /* 26b. Tenazas del Ente — Animated Chitinous Crimson Claws & Pincers */
  if (decoration === 'tenazas-ente') {
    const isPlum = accentColor === '#be185d';
    const isDeepRed = accentColor === '#7f1d1d';
    const shellDark = isPlum ? '#230616' : '#1b0408';
    const shellMid = isPlum ? '#86194f' : isDeepRed ? '#6f1419' : '#7a1929';
    const shellBright = isPlum ? '#be185d' : isDeepRed ? '#991b1b' : '#9f283b';
    const shellSpec = isPlum ? '#f472b6' : isDeepRed ? '#dc6b6b' : '#d67380';
    return (
      <div className="absolute -inset-[20%] w-[140%] h-[140%] pointer-events-none z-[15] overflow-visible">
        <svg viewBox="0 0 140 140" className="w-full h-full overflow-visible drop-shadow-[0_3px_6px_rgba(0,0,0,0.72)]">
          <defs>
            <linearGradient id="tenazaShellMain" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={shellSpec} />
              <stop offset="32%" stopColor={shellBright} />
              <stop offset="72%" stopColor={shellMid} />
              <stop offset="100%" stopColor={shellDark} />
            </linearGradient>
            <linearGradient id="tenazaShellDark" x1="0" y1="1" x2="1" y2="0">
              <stop offset="0%" stopColor={shellDark} />
              <stop offset="55%" stopColor={shellMid} />
              <stop offset="100%" stopColor={shellBright} />
            </linearGradient>
          </defs>

          {/* Top Crown Articulated Feelers / Antennae */}
          <g className="anim-claw-antennae" stroke="#140306" strokeWidth="1.05" strokeLinejoin="round">
            {/* Inner crown pincer hooks */}
            <path d="M67 21 C66 15 68 10 64 7 C62 11 63 16 65 21 Z" fill="url(#tenazaShellMain)" />
            <path d="M73 21 C74 15 72 10 76 7 C78 11 77 16 75 21 Z" fill="url(#tenazaShellMain)" />
            {/* Left segmented antenna chain */}
            {[
              { cx: 62, cy: 18.5, r: 2.3, rot: -12 },
              { cx: 56.5, cy: 17, r: 2.4, rot: -18 },
              { cx: 51, cy: 15.6, r: 2.3, rot: -22 },
              { cx: 45.5, cy: 14, r: 2.1, rot: -26 },
              { cx: 40.5, cy: 11.8, r: 1.9, rot: -32 },
            ].map((seg, idx) => (
              <g key={`ant-l-${idx}`} transform={`translate(${seg.cx},${seg.cy}) rotate(${seg.rot})`}>
                <path
                  d={`M-${seg.r} 1 L0 -${seg.r * 1.45} L${seg.r} 1 Q0 ${seg.r * 0.9} -${seg.r} 1 Z`}
                  fill="url(#tenazaShellMain)"
                />
                <circle cx="0" cy="-0.4" r={seg.r * 0.42} fill={shellSpec} opacity="0.65" stroke="none" />
              </g>
            ))}
            {/* Right segmented antenna chain */}
            {[
              { cx: 78, cy: 18.5, r: 2.3, rot: 12 },
              { cx: 83.5, cy: 17, r: 2.4, rot: 18 },
              { cx: 89, cy: 15.6, r: 2.3, rot: 22 },
              { cx: 94.5, cy: 14, r: 2.1, rot: 26 },
              { cx: 99.5, cy: 11.8, r: 1.9, rot: 32 },
            ].map((seg, idx) => (
              <g key={`ant-r-${idx}`} transform={`translate(${seg.cx},${seg.cy}) rotate(${seg.rot})`}>
                <path
                  d={`M-${seg.r} 1 L0 -${seg.r * 1.45} L${seg.r} 1 Q0 ${seg.r * 0.9} -${seg.r} 1 Z`}
                  fill="url(#tenazaShellMain)"
                />
                <circle cx="0" cy="-0.4" r={seg.r * 0.42} fill={shellSpec} opacity="0.65" stroke="none" />
              </g>
            ))}
          </g>

          {/* Upper Left Lunging Grabbing Claw */}
          <g className="anim-claw-upper-left" stroke="#140306" strokeWidth="1.2" strokeLinejoin="round">
            {/* Raised upper pincer stalk + open crab claw */}
            <path d="M29 29 L29.5 22 L33.5 22.5 L34.5 28.5 Z" fill="url(#tenazaShellDark)" />
            <path
              d="M29 22 C24 20 22 15.5 26.5 14 C29 14.2 31 16.5 29.5 18.5 C32 16 35.5 15.5 37.5 17.5 C35.5 19.5 34.5 21.8 33.5 23 Z"
              fill="url(#tenazaShellMain)"
            />
            {/* Main shoulder carapace + elbow spur + hooked inner talon gripping avatar */}
            <path
              d="M24 49 C18 42 17 34 22 29.5 C26 26.5 34 26 40 28.5 C43 30 43.5 32.5 40.5 33.8 C44 35.5 47.5 39.2 46.5 43.2 C43.5 39.5 38 35.8 33.5 35 C29.5 34.5 27.5 36.8 28.2 40.5 C25.5 42.5 24.8 45.8 24 49 Z"
              fill="url(#tenazaShellMain)"
            />
            {/* Outer elbow spike */}
            <path d="M18.5 36 L12.5 34.5 L18 32 Z" fill={shellMid} />
            <path d="M26 27.5 L27.5 24.2 L29.5 27.2 Z" fill={shellBright} />
            {/* Ridged chitin sheen */}
            <path d="M23 32.5 Q31 29.5 38.5 31.5" fill="none" stroke={shellSpec} strokeWidth="1.5" strokeLinecap="round" opacity="0.72" />
            <path d="M35.5 34.5 Q42 37.2 45 41" fill="none" stroke={shellSpec} strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
          </g>

          {/* Upper Right Lunging Grabbing Claw */}
          <g className="anim-claw-upper-right" stroke="#140306" strokeWidth="1.2" strokeLinejoin="round">
            <path d="M111 29 L110.5 22 L106.5 22.5 L105.5 28.5 Z" fill="url(#tenazaShellDark)" />
            <path
              d="M111 22 C116 20 118 15.5 113.5 14 C111 14.2 109 16.5 110.5 18.5 C108 16 104.5 15.5 102.5 17.5 C104.5 19.5 105.5 21.8 106.5 23 Z"
              fill="url(#tenazaShellMain)"
            />
            <path
              d="M116 49 C122 42 123 34 118 29.5 C114 26.5 106 26 100 28.5 C97 30 96.5 32.5 99.5 33.8 C96 35.5 92.5 39.2 93.5 43.2 C96.5 39.5 102 35.8 106.5 35 C110.5 34.5 112.5 36.8 111.8 40.5 C114.5 42.5 115.2 45.8 116 49 Z"
              fill="url(#tenazaShellMain)"
            />
            <path d="M121.5 36 L127.5 34.5 L122 32 Z" fill={shellMid} />
            <path d="M114 27.5 L112.5 24.2 L110.5 27.2 Z" fill={shellBright} />
            <path d="M117 32.5 Q109 29.5 101.5 31.5" fill="none" stroke={shellSpec} strokeWidth="1.5" strokeLinecap="round" opacity="0.72" />
            <path d="M104.5 34.5 Q98 37.2 95 41" fill="none" stroke={shellSpec} strokeWidth="1.1" strokeLinecap="round" opacity="0.65" />
          </g>

          {/* Mid-Left Gripping Limb & Dual-Pronged Front Pincer */}
          <g className="anim-claw-mid-left" stroke="#140306" strokeWidth="1.15" strokeLinejoin="round">
            {/* Outer carapace plate */}
            <path
              d="M21 55 C16.5 55.5 14 58.5 15.5 67 C16.8 76 19.2 84.5 22.8 90.5 C24.5 87 23.2 81.5 22 74 C21.2 66.5 22.2 59.5 21 55 Z"
              fill="url(#tenazaShellDark)"
            />
            {/* Forearm clasping diagonally inward over lower-left avatar */}
            <path
              d="M17.5 64 C20 73.5 26 83 34.5 89 C38 91.5 41.2 92.2 43.5 91.2 C41 93.8 42.5 96.5 46 96.8 C41.5 98.8 36 98.2 31.8 94.8 C24.5 89 19 79.5 16.5 68 Z"
              fill="url(#tenazaShellMain)"
            />
            {/* Upper inner pincer barb */}
            <path d="M36 90.2 C40 89.2 42.5 86.2 43 84 C42.8 87.5 41.5 90.5 39 92 Z" fill={shellBright} />
            <path d="M22.5 72 Q28.5 82.5 36.5 89" fill="none" stroke={shellSpec} strokeWidth="1.3" strokeLinecap="round" opacity="0.68" />
          </g>

          {/* Mid-Right Gripping Limb & Dual-Pronged Front Pincer */}
          <g className="anim-claw-mid-right" stroke="#140306" strokeWidth="1.15" strokeLinejoin="round">
            <path
              d="M119 55 C123.5 55.5 126 58.5 124.5 67 C123.2 76 120.8 84.5 117.2 90.5 C115.5 87 116.8 81.5 118 74 C118.8 66.5 117.8 59.5 119 55 Z"
              fill="url(#tenazaShellDark)"
            />
            <path
              d="M122.5 64 C120 73.5 114 83 105.5 89 C102 91.5 98.8 92.2 96.5 91.2 C99 93.8 97.5 96.5 94 96.8 C98.5 98.8 104 98.2 108.2 94.8 C115.5 89 121 79.5 123.5 68 Z"
              fill="url(#tenazaShellMain)"
            />
            <path d="M104 90.2 C100 89.2 97.5 86.2 97 84 C97.2 87.5 98.5 90.5 101 92 Z" fill={shellBright} />
            <path d="M117.5 72 Q111.5 82.5 103.5 89" fill="none" stroke={shellSpec} strokeWidth="1.3" strokeLinecap="round" opacity="0.68" />
          </g>

          {/* Lower Left Wrapping Arm & Segmented Pinching Tail-Pincer */}
          <g className="anim-claw-lower-left" stroke="#140306" strokeWidth="1.15" strokeLinejoin="round">
            {/* Base leg curve wrapping lower-left perimeter */}
            <path
              d="M21 82 C19.5 94 24.5 104.5 34.5 110 C40 113 46.5 113.5 50.5 112 C49.5 115.5 46.5 117.8 40 117.5 C28.5 116.5 18.5 104 19 88 Z"
              fill="url(#tenazaShellMain)"
            />
            <path d="M36 109.5 L38 106 L40.5 110.2 Z" fill={shellBright} />
            <path d="M48 112 L52.5 108 L50.5 113.5 Z" fill={shellBright} />
            {/* 4 Articulated chitin segments leading to bottom-center pincer */}
            <path d="M47 114.5 Q51.5 112.5 54 116.5 Q51.5 120.5 47.5 118 Z" fill="url(#tenazaShellDark)" />
            <path d="M53.5 117 Q57.5 115 60 119.2 Q57.5 123 53.8 120.5 Z" fill="url(#tenazaShellMain)" />
            <path d="M59.5 119.5 Q63 117.5 65 121.2 Q63 124.8 59.5 122.5 Z" fill="url(#tenazaShellDark)" />
            {/* Curved biting pincer tip */}
            <path
              d="M64 119.8 C66.8 117.2 69 116.5 69.2 119.2 C67.2 120 66.8 121.5 69.4 123.4 C66.2 124.2 63.8 122.5 64 119.8 Z"
              fill="url(#tenazaShellMain)"
            />
            <path d="M26 101.5 Q34 110 44.5 112.5" fill="none" stroke={shellSpec} strokeWidth="1.35" strokeLinecap="round" opacity="0.7" />
          </g>

          {/* Lower Right Wrapping Arm & Segmented Pinching Tail-Pincer */}
          <g className="anim-claw-lower-right" stroke="#140306" strokeWidth="1.15" strokeLinejoin="round">
            <path
              d="M119 82 C120.5 94 115.5 104.5 105.5 110 C100 113 93.5 113.5 89.5 112 C90.5 115.5 93.5 117.8 100 117.5 C111.5 116.5 121.5 104 121 88 Z"
              fill="url(#tenazaShellMain)"
            />
            <path d="M104 109.5 L102 106 L99.5 110.2 Z" fill={shellBright} />
            <path d="M92 112 L87.5 108 L89.5 113.5 Z" fill={shellBright} />
            <path d="M93 114.5 Q88.5 112.5 86 116.5 Q88.5 120.5 92.5 118 Z" fill="url(#tenazaShellDark)" />
            <path d="M86.5 117 Q82.5 115 80 119.2 Q82.5 123 86.2 120.5 Z" fill="url(#tenazaShellMain)" />
            <path d="M80.5 119.5 Q77 117.5 75 121.2 Q77 124.8 80.5 122.5 Z" fill="url(#tenazaShellDark)" />
            <path
              d="M76 119.8 C73.2 117.2 71 116.5 70.8 119.2 C72.8 120 73.2 121.5 70.6 123.4 C73.8 124.2 76.2 122.5 76 119.8 Z"
              fill="url(#tenazaShellMain)"
            />
            <path d="M114 101.5 Q106 110 95.5 112.5" fill="none" stroke={shellSpec} strokeWidth="1.35" strokeLinecap="round" opacity="0.7" />
          </g>
        </svg>
      </div>
    );
  }

  /* 27. Luna oscura (Dead by Daylight) — Ink Brush Eclipse Ring (supports silver / crimson swatch) */
  if (decoration === 'luna-oscura') {
    const ringTone = accentColor === '#ef4444' ? '#ef4444' : '#e2e8f0';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ghost">
          <path
            d="M46 12 A49 49 0 1 0 98 92 A41 41 0 1 1 46 12 Z"
            fill="#09090b"
            stroke={ringTone}
            strokeWidth="2.5"
          />
          <circle cx="60" cy="60" r="50.5" fill="none" stroke={ringTone} strokeWidth="1.7" strokeDasharray="34 10 8 6" opacity="0.88" />
          <path d="M88 18 Q94 12 98 18 L94 21 Z" fill={ringTone} />
          <circle cx="24" cy="28" r="2.2" fill={ringTone} />
          <circle cx="94" cy="84" r="2.2" fill={ringTone} />
        </svg>
      </div>
    );
  }

  /* 28. Red de sangre (Dead by Daylight) — Organic Crimson Bloodweb Ring */
  if (decoration === 'red-sangre') {
    return (
      <div className="absolute -inset-[27%] w-[154%] h-[154%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-ember"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.95) 47%, black 78%, transparent 95%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, rgba(0,0,0,0.95) 47%, black 78%, transparent 95%)',
            filter: 'saturate(1.35) drop-shadow(0 0 14px rgba(220,38,38,0.9))',
          }}
        >
          <img
            src={GENERATED_ASSETS.shopDbdBloodwebArt}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-115"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="44.5" fill="none" stroke="#ef4444" strokeWidth="1.8" opacity="0.8" />
        </svg>
      </div>
    );
  }

  /* 29. Calabazas del Vacío (Dead by Daylight) — Orbiting Fiery Jack-o'-Lantern Ring */
  if (decoration === 'calabazas') {
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#f97316" strokeWidth="4" opacity="0.9" />
          <circle cx="60" cy="60" r="53.5" fill="none" stroke="#fde047" strokeWidth="1.2" strokeDasharray="24 12" opacity="0.75" />
          <g transform="translate(86, 11)">
            <path d="M12 0 Q14 -4 16 -2" stroke="#4d7c0f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <circle cx="12" cy="12" r="10.5" fill="#ea580c" stroke="#18181b" strokeWidth="1.4" />
            <polygon points="7,9 10,12 6,12" fill="#fef08a" />
            <polygon points="17,9 14,12 18,12" fill="#fef08a" />
            <path d="M7 15 Q12 19 17 15" stroke="#fef08a" strokeWidth="2" fill="none" />
          </g>
          <g transform="translate(8, 86)">
            <path d="M12 0 Q10 -4 8 -2" stroke="#4d7c0f" strokeWidth="2.2" fill="none" strokeLinecap="round" />
            <circle cx="12" cy="12" r="10.5" fill="#c2410c" stroke="#18181b" strokeWidth="1.4" />
            <polygon points="7,9 10,12 6,12" fill="#fde047" />
            <polygon points="17,9 14,12 18,12" fill="#fde047" />
            <path d="M7 15 Q12 19 17 15" stroke="#fde047" strokeWidth="2" fill="none" />
          </g>
        </svg>
      </div>
    );
  }

  /* 30. Stardust & Lights (¡Luces, cámara...!, Onda cósmica) — Golden/Emerald Shimmering Stardust Ring */
  if (decoration === 'luces-camara' || decoration === 'onda-cosmica') {
    const color = decoration === 'onda-cosmica' ? '#4ade80' : '#fbbf24';
    const secColor = decoration === 'onda-cosmica' ? '#2dd4bf' : '#fef08a';
    const glow = decoration === 'onda-cosmica' ? 'rgba(74,222,128,0.85)' : 'rgba(251,191,36,0.85)';
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            <circle
              cx="60"
              cy="60"
              r="50"
              fill="none"
              stroke={color}
              strokeWidth="3.6"
              strokeDasharray="10 4 2 4 16 4"
              style={{ filter: `drop-shadow(0 0 10px ${glow})` }}
            />
            <circle cx="60" cy="60" r="54.5" fill="none" stroke="#ffffff" strokeWidth="1.2" strokeDasharray="3 8 1 6" opacity="0.85" />
          </g>
          <g className="anim-twinkle">
            <path d="M60 3 L62.5 9.5 L69 12 L62.5 14.5 L60 21 L57.5 14.5 L51 12 L57.5 9.5 Z" fill="#ffffff" />
            <path d="M108 58 L110.5 62 L114.5 64 L110.5 66 L108 70 L105.5 66 L101.5 64 L105.5 62 Z" fill={secColor} />
            <path d="M16 86 L18 89.5 L21.5 91.5 L18 93.5 L16 97 L14 93.5 L10.5 91.5 L14 89.5 Z" fill="#ffffff" />
          </g>
        </svg>
      </div>
    );
  }

  /* 31. Borderlands 4 (boveda, saqueo, claptrap) */
  if (decoration === 'boveda' || decoration === 'saqueo' || decoration === 'claptrap') {
    if (decoration === 'claptrap') {
      return (
        <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
          <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
            <circle cx="60" cy="60" r="49.5" fill="none" stroke="#facc15" strokeWidth="3.2" strokeDasharray="24 6" />
            <circle cx="60" cy="60" r="46" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
            <g transform="translate(6, 65)">
              <rect x="6" y="4" width="25" height="27" rx="4.5" fill="#facc15" stroke="#09090b" strokeWidth="2.2" />
              <rect x="6" y="14" width="25" height="5.5" fill="#f8fafc" />
              <circle cx="18.5" cy="11" r="4.8" fill="#38bdf8" stroke="#09090b" strokeWidth="1.5" />
              <circle cx="19.5" cy="10" r="1.4" fill="#ffffff" />
              <line x1="18.5" y1="-2" x2="18.5" y2="4" stroke="#94a3b8" strokeWidth="2" />
              <circle cx="18.5" cy="-3" r="2.2" fill="#ef4444" />
              <line x1="1" y1="16" x2="6" y2="14" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
              <line x1="31" y1="14" x2="36" y2="7" stroke="#94a3b8" strokeWidth="2.4" strokeLinecap="round" />
              <circle cx="18.5" cy="36.5" r="5" fill="#27272a" stroke="#09090b" strokeWidth="1.8" />
            </g>
          </svg>
        </div>
      );
    }
    const isRainbow = decoration === 'saqueo';
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <defs>
            <linearGradient id={`blGrad-${decoration}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={isRainbow ? '#facc15' : '#38bdf8'} />
              <stop offset="50%" stopColor={isRainbow ? '#ec4899' : '#c084fc'} />
              <stop offset="100%" stopColor={isRainbow ? '#22d3ee' : '#f97316'} />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="50.5" fill="none" stroke={`url(#blGrad-${decoration})`} strokeWidth="5" />
          <circle cx="60" cy="60" r="46" fill="none" stroke="#ffffff" strokeWidth="1.2" opacity="0.7" />
          {/* Vault Crest Top */}
          <circle cx="60" cy="10" r="7.5" fill="#09090b" stroke={isRainbow ? '#facc15' : '#f97316'} strokeWidth="2.2" />
          <path d="M55 13 L60 5 L65 13" fill="none" stroke={isRainbow ? '#ec4899' : '#38bdf8'} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      </div>
    );
  }

  /* 32. Celestial & Nocturno (luna-mistica, estrella-nocturna, flores-lunares) */
  if (decoration === 'luna-mistica' || decoration === 'estrella-nocturna' || decoration === 'flores-lunares') {
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-float"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, black 47%, black 78%, transparent 95%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, black 47%, black 78%, transparent 95%)',
            mixBlendMode: 'screen',
            filter: 'saturate(1.3) drop-shadow(0 0 14px rgba(96,165,250,0.9))',
          }}
        >
          <img
            src={GENERATED_ASSETS.shopCelestialMoonArt}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-115"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="45" fill="none" stroke="#a5b4fc" strokeWidth="1.4" opacity="0.75" />
          <g className="anim-twinkle">
            <path d="M96 20 L98 24 L102 26 L98 28 L96 32 L94 28 L90 26 L94 24 Z" fill="#fef9c3" />
          </g>
        </svg>
      </div>
    );
  }

  /* 33. Secret Garden (trebol, jardin-secreto, lirio) */
  if (decoration === 'trebol' || decoration === 'jardin-secreto' || decoration === 'lirio') {
    const tone = decoration === 'lirio' ? '#34d399' : decoration === 'trebol' ? '#22c55e' : '#a3e635';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-sway">
          <circle cx="60" cy="60" r="50" fill="none" stroke={tone} strokeWidth="3.8" opacity="0.92" />
          <circle cx="60" cy="60" r="46.5" fill="none" stroke="#dcfce7" strokeWidth="1" opacity="0.65" />
          <ellipse cx="20" cy="40" rx="8" ry="12" fill="#16a34a" stroke="#14532d" strokeWidth="1.2" transform="rotate(-25 20 40)" />
          <ellipse cx="100" cy="42" rx="8" ry="12" fill="#22c55e" stroke="#14532d" strokeWidth="1.2" transform="rotate(25 100 42)" />
          {/* 4-leaf clover accent at top */}
          <g transform="translate(52, 2)">
            <circle cx="5" cy="5" r="4" fill="#22c55e" stroke="#14532d" strokeWidth="0.9" />
            <circle cx="11" cy="5" r="4" fill="#4ade80" stroke="#14532d" strokeWidth="0.9" />
            <circle cx="5" cy="11" r="4" fill="#4ade80" stroke="#14532d" strokeWidth="0.9" />
            <circle cx="11" cy="11" r="4" fill="#22c55e" stroke="#14532d" strokeWidth="0.9" />
          </g>
          <circle cx="30" cy="96" r="4.5" fill="#fef9c3" />
          <circle cx="90" cy="94" r="4.5" fill="#fde047" />
        </svg>
      </div>
    );
  }

  /* 34. Rawr xD (adorable, random-xd, scene-xd) */
  if (decoration === 'adorable' || decoration === 'random-xd' || decoration === 'scene-xd') {
    const primary = decoration === 'scene-xd' ? '#a3e635' : decoration === 'random-xd' ? '#f472b6' : '#c084fc';
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <div
          className="w-full h-full rounded-full overflow-hidden anim-float"
          style={{
            WebkitMaskImage:
              'radial-gradient(circle, transparent 41%, black 47%, black 78%, transparent 94%)',
            maskImage:
              'radial-gradient(circle, transparent 41%, black 47%, black 78%, transparent 94%)',
            filter: `drop-shadow(0 0 12px ${primary})`,
          }}
        >
          <img
            src={GENERATED_ASSETS.shopRawrSceneArt}
            alt=""
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover scale-115"
          />
        </div>
        <svg viewBox="0 0 120 120" className="absolute inset-0 w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="45" fill="none" stroke={primary} strokeWidth="1.6" strokeDasharray="8 4" />
        </svg>
      </div>
    );
  }

  /* 35. Exclusivo de Nitro (nitro-disco, nitro-auris, nitro-chip) */
  if (decoration === 'nitro-disco') {
    return (
      <div className="absolute -inset-[20%] w-[140%] h-[140%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-spin-slow">
          <defs>
            <linearGradient id="nitro-disco-g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#bef264" />
              <stop offset="50%" stopColor="#f4f4f5" />
              <stop offset="100%" stopColor="#65a30d" />
            </linearGradient>
          </defs>
          <path
            d="M22 36 A46 46 0 1 1 88 96 L80 86 A36 36 0 1 0 32 44 Z"
            fill="url(#nitro-disco-g)"
            stroke="#18181b"
            strokeWidth="1.8"
          />
          <circle cx="60" cy="60" r="53" fill="none" stroke="#a3e635" strokeWidth="1" strokeDasharray="4 6" opacity="0.7" />
          <polygon points="94,22 97,28 103,31 97,34 94,40 91,34 85,31 91,28" fill="#bef264" />
          <polygon points="22,88 24,93 29,95 24,97 22,102 20,97 15,95 20,93" fill="#a3e635" />
        </svg>
      </div>
    );
  }

  if (decoration === 'nitro-auris') {
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <path d="M20 62 C20 24 100 24 100 62" fill="none" stroke="#1d4ed8" strokeWidth="7.5" strokeLinecap="round" />
          <path d="M22 60 C22 27 98 27 98 60" fill="none" stroke="#38bdf8" strokeWidth="3" strokeLinecap="round" />
          <rect x="8" y="51" width="16" height="30" rx="6.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <rect x="96" y="51" width="16" height="30" rx="6.5" fill="#0f172a" stroke="#38bdf8" strokeWidth="2.5" />
          <circle cx="16" cy="66" r="3.4" fill="#818cf8" />
          <circle cx="104" cy="66" r="3.4" fill="#818cf8" />
        </svg>
      </div>
    );
  }

  if (decoration === 'nitro-chip') {
    return (
      <div className="absolute -inset-[21%] w-[142%] h-[142%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <defs>
            <linearGradient id="nitro-chip-g" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="50%" stopColor="#818cf8" />
              <stop offset="100%" stopColor="#22d3ee" />
            </linearGradient>
          </defs>
          <path
            d="M16 28 L34 14 L88 14 L104 28 L104 92 L88 106 L34 106 L16 92 Z"
            fill="none"
            stroke="url(#nitro-chip-g)"
            strokeWidth="3.8"
            strokeLinejoin="round"
          />
          <path d="M26 24 H52 M68 96 H94" stroke="#f472b6" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="92" cy="24" r="3.4" fill="#22d3ee" />
          <circle cx="28" cy="96" r="3.4" fill="#f472b6" />
        </svg>
      </div>
    );
  }

  /* ================= NARUTO · 18 SHINOBI & DŌJUTSU DECORATIONS ================= */

  /* N1. Naruto Sabio de los Seis Caminos — Rasenshuriken & Truth-Seeking Orbs */
  if (decoration === 'naruto-sabio') {
    const tone = accentColor || '#f59e0b';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="n-sabio-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor={tone} />
              <stop offset="100%" stopColor="#ea580c" />
            </linearGradient>
          </defs>
          <circle cx="60" cy="60" r="49" fill="none" stroke="url(#n-sabio-g)" strokeWidth="4.2" className="anim-ember" />
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            <circle cx="60" cy="60" r="54" fill="none" stroke="#fde047" strokeWidth="1.2" strokeDasharray="6 6" opacity="0.7" />
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 60 + Math.cos(rad) * 53;
              const cy = 60 + Math.sin(rad) * 53;
              return (
                <g key={deg}>
                  <circle cx={cx} cy={cy} r="5.2" fill="#09090b" stroke="#fde047" strokeWidth="1.4" />
                  <circle cx={cx - 1.5} cy={cy - 1.5} r="1.4" fill="#fef08a" opacity="0.8" />
                </g>
              );
            })}
          </g>
          {/* Konoha / Rikudō Crest Top */}
          <path d="M51 11 H69 L65 18 H55 Z" fill="#09090b" stroke="#fbbf24" strokeWidth="1.4" />
        </svg>
      </div>
    );
  }

  /* N2. Naruto Modo Barión — Nuclear Crimson & Solar Fox Chakra Blades */
  if (decoration === 'naruto-barion') {
    const tone = accentColor || '#ef4444';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-flame">
          <defs>
            <linearGradient id="n-baryon-g" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#fde047" />
              <stop offset="45%" stopColor="#f97316" />
              <stop offset="100%" stopColor={tone} />
            </linearGradient>
          </defs>
          {/* Fox Ears */}
          <path d="M22 40 L15 8 L43 24 Z" fill={tone} stroke="#fef08a" strokeWidth="1.6" strokeLinejoin="round" />
          <path d="M98 40 L105 8 L77 24 Z" fill={tone} stroke="#fef08a" strokeWidth="1.6" strokeLinejoin="round" />
          {/* Blazing Baryon Ring */}
          <circle cx="60" cy="60" r="49" fill="none" stroke="url(#n-baryon-g)" strokeWidth="5.5" />
          <path
            d="M14 74 Q4 96 26 106 Q18 92 24 80 M106 74 Q116 96 94 106 Q102 92 96 80"
            fill="none"
            stroke="#fb923c"
            strokeWidth="4"
            strokeLinecap="round"
          />
          <circle cx="60" cy="11" r="3.5" fill="#fef08a" />
        </svg>
      </div>
    );
  }

  /* N3. Kurama (Kyūbi) — 9 Chakra Tails Crown */
  if (decoration === 'kurama') {
    const tone = accentColor || '#f97316';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <circle cx="60" cy="60" r="48" fill="none" stroke={tone} strokeWidth="4.6" />
          <circle cx="60" cy="60" r="52.5" fill="none" stroke="#fde047" strokeWidth="1.4" strokeDasharray="4 4" />
          {/* 9 Chakra Tails Fanning Upward */}
          {[-48, -36, -24, -12, 0, 12, 24, 36, 48].map((ang, idx) => {
            const rad = ((ang - 90) * Math.PI) / 180;
            const x1 = 60 + Math.cos(rad) * 46;
            const y1 = 60 + Math.sin(rad) * 46;
            const x2 = 60 + Math.cos(rad) * (idx % 2 === 0 ? 59 : 55);
            const y2 = 60 + Math.sin(rad) * (idx % 2 === 0 ? 59 : 55);
            return (
              <path
                key={ang}
                d={`M${x1} ${y1} Q${(x1 + x2) / 2 + 3} ${(y1 + y2) / 2 - 2} ${x2} ${y2}`}
                fill="none"
                stroke={idx % 2 === 0 ? '#fde047' : tone}
                strokeWidth="3.6"
                strokeLinecap="round"
              />
            );
          })}
          {/* Kyūbi Slit Eyes Accent at Bottom */}
          <path d="M44 106 L53 108 L46 111 Z" fill="#ef4444" />
          <path d="M76 106 L67 108 L74 111 Z" fill="#ef4444" />
        </svg>
      </div>
    );
  }

  /* N4. Sasuke Uchiha — Chidori Lightning Storm + Uchiha Fan Crest */
  if (decoration === 'sasuke') {
    const bolt = accentColor || '#38bdf8';
    return (
      <div className="absolute -inset-[22%] w-[144%] h-[144%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <circle cx="60" cy="60" r="49" fill="none" stroke="#6366f1" strokeWidth="4" />
          <circle cx="60" cy="60" r="52.5" fill="none" stroke={bolt} strokeWidth="2" strokeDasharray="12 5" />
          {/* Chidori Bolts */}
          <path d="M22 24 L32 34 L25 38 L37 48" fill="none" stroke={bolt} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M98 24 L88 34 L95 38 L83 48" fill="none" stroke={bolt} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M18 82 L28 74 L24 66" fill="none" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M102 82 L92 74 L96 66" fill="none" stroke="#e0f2fe" strokeWidth="2.2" strokeLinecap="round" />
          {/* Mini Uchiha Crest Bottom */}
          <path d="M53 107 A7 7 0 1 1 67 107 Z" fill="#ef4444" stroke="#ffffff" strokeWidth="1" />
          <rect x="58.3" y="107" width="3.4" height="6" fill="#ffffff" rx="1" />
        </svg>
      </div>
    );
  }

  /* N5. Sasuke Rinnegan Supremo — 6-Tomoe Rinnegan & Purple Susanoo Ribcage */
  if (decoration === 'sasuke-rinnegan') {
    const tone = accentColor || '#a855f7';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="4.4" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#e9d5ff" strokeWidth="1.2" opacity="0.6" />
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            {[0, 60, 120, 180, 240, 300].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              const cx = 60 + Math.cos(rad) * 51;
              const cy = 60 + Math.sin(rad) * 51;
              return <circle key={deg} cx={cx} cy={cy} r="3.4" fill="#09090b" stroke="#f3e8ff" strokeWidth="1.4" />;
            })}
          </g>
          {/* Susanoo Spectral Arrows Left & Right */}
          <path d="M6 60 L18 52 L16 60 L18 68 Z" fill={tone} stroke="#ffffff" strokeWidth="1" />
          <path d="M114 60 L102 52 L104 60 L102 68 Z" fill={tone} stroke="#ffffff" strokeWidth="1" />
        </svg>
      </div>
    );
  }

  /* N6. Óbito Uchiha (Tobi) — Spiral Orange Mask Vortex */
  if (decoration === 'obito-tobi') {
    const tone = accentColor || '#f97316';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="5" />
          <circle cx="60" cy="60" r="53" fill="none" stroke="#09090b" strokeWidth="2.2" strokeDasharray="10 4" className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }} />
          {/* Tobi Swirl Crest Top-Right */}
          <g transform="translate(88, 22)">
            <circle cx="0" cy="0" r="12" fill={tone} stroke="#09090b" strokeWidth="2" />
            <path d="M0 0 C4 -4 8 -2 8 2 C8 7 1 10 -4 6 C-9 2 -7 -7 0 -8" fill="none" stroke="#09090b" strokeWidth="2" strokeLinecap="round" />
            <circle cx="1.5" cy="-1" r="2.6" fill="#ef4444" stroke="#09090b" strokeWidth="1" />
          </g>
        </svg>
      </div>
    );
  }

  /* N7. Óbito Diez Colas (Jūbi) — Shakujō Rings & Rinnegan-Sharingan Halo */
  if (decoration === 'obito-juubi') {
    const tone = accentColor || '#e4e4e7';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="4.2" />
          <circle cx="60" cy="60" r="54" fill="none" stroke="#ef4444" strokeWidth="1.4" strokeDasharray="3 5" />
          {/* Shakujo Crescent Top */}
          <path d="M44 13 A16 14 0 0 0 76 13" fill="none" stroke="#e4e4e7" strokeWidth="3.6" strokeLinecap="round" />
          <circle cx="60" cy="11" r="5" fill="#09090b" stroke="#e4e4e7" strokeWidth="1.8" />
          {/* Truth-Seeking Orbs */}
          <circle cx="14" cy="40" r="4.5" fill="#09090b" stroke="#a855f7" strokeWidth="1.4" />
          <circle cx="106" cy="40" r="4.5" fill="#09090b" stroke="#ef4444" strokeWidth="1.4" />
          <circle cx="14" cy="80" r="4.5" fill="#09090b" stroke="#e4e4e7" strokeWidth="1.4" />
          <circle cx="106" cy="80" r="4.5" fill="#09090b" stroke="#e4e4e7" strokeWidth="1.4" />
        </svg>
      </div>
    );
  }

  /* N8. Madara Uchiha Edo Tensei — Crimson Gunbai & Susanoo Blades */
  if (decoration === 'madara-edo') {
    const tone = accentColor || '#dc2626';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="49" fill="none" stroke="#991b1b" strokeWidth="5" />
          <circle cx="60" cy="60" r="53.5" fill="none" stroke={tone} strokeWidth="2" />
          {/* Gunbai Fan Top Left */}
          <g transform="translate(22, 22) rotate(-32)">
            <circle cx="0" cy="0" r="10" fill="#7c2d12" stroke="#fef3c7" strokeWidth="1.6" />
            <circle cx="-3" cy="-2" r="2.2" fill="#09090b" />
            <circle cx="3" cy="-2" r="2.2" fill="#09090b" />
            <circle cx="0" cy="4" r="2.2" fill="#09090b" />
          </g>
          {/* Edo Cracks Glow */}
          <path d="M90 16 L96 26 L92 32 M28 96 L35 104" stroke="#fca5a5" strokeWidth="2" strokeLinecap="round" fill="none" />
          {/* Royal Blue Susanoo Slash Bottom Right */}
          <path d="M84 96 Q104 88 110 68" fill="none" stroke="#60a5fa" strokeWidth="3.5" strokeLinecap="round" />
        </svg>
      </div>
    );
  }

  /* N9. Madara Sabio Rikudō — Celestial Horn Crown & Truth-Seeking Staff */
  if (decoration === 'madara-rikudo') {
    const tone = accentColor || '#e4e4e7';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="4.6" />
          {/* Madara Forehead Horns + Third Rinne-Sharingan Eye */}
          <path d="M36 18 L52 6 L60 15 L68 6 L84 18" fill="none" stroke="#f4f4f5" strokeWidth="4.2" strokeLinecap="round" strokeLinejoin="round" />
          <ellipse cx="60" cy="11" rx="8.5" ry="5" fill="#dc2626" stroke="#09090b" strokeWidth="1.4" />
          <circle cx="60" cy="11" r="2.2" fill="#09090b" />
          {/* 8 Dark Orbs */}
          {[30, 75, 110, 150, 210, 250, 285, 330].map((deg) => {
            const rad = (deg * Math.PI) / 180;
            return (
              <circle
                key={deg}
                cx={60 + Math.cos(rad) * 54}
                cy={60 + Math.sin(rad) * 54}
                r="3.8"
                fill="#09090b"
                stroke="#f4f4f5"
                strokeWidth="1.3"
              />
            );
          })}
        </svg>
      </div>
    );
  }

  /* N10. Boruto Karma / Jōgan — Cyan Karma Circuit & Glowing Jōgan Moon */
  if (decoration === 'boruto-karma') {
    const tone = accentColor || '#22d3ee';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <circle cx="60" cy="60" r="49" fill="none" stroke="#09090b" strokeWidth="5.5" />
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="3.2" strokeDasharray="18 6 6 6" />
          {/* Karma Seal Markings */}
          <path d="M18 32 L28 32 L34 40 M102 88 L92 88 L86 80" fill="none" stroke={tone} strokeWidth="3.2" strokeLinecap="round" />
          <polygon points="94,16 102,24 94,32 86,24" fill="#09090b" stroke={tone} strokeWidth="2.2" />
          {/* Jōgan Eye Crest */}
          <circle cx="24" cy="92" r="8" fill="#09090b" stroke={tone} strokeWidth="2" />
          <circle cx="24" cy="92" r="4" fill="#bae6fd" />
        </svg>
      </div>
    );
  }

  /* N11. Rinnegan Supremo (Deva) — Concentric Lavender Ripples */
  if (decoration === 'rinnegan-deva') {
    const tone = accentColor || '#c084fc';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="47" fill="none" stroke={tone} strokeWidth="2.4" opacity="0.9" />
          <circle cx="60" cy="60" r="51" fill="none" stroke="#e9d5ff" strokeWidth="1.8" opacity="0.75" />
          <circle cx="60" cy="60" r="55" fill="none" stroke="#a855f7" strokeWidth="1.8" opacity="0.6" />
          <circle cx="60" cy="60" r="59" fill="none" stroke="#09090b" strokeWidth="1.3" strokeDasharray="6 6" className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }} />
          {/* Top & Bottom Rinnegan Eyes */}
          {[10, 110].map((cyPos) => (
            <g key={cyPos} transform={`translate(60, ${cyPos})`}>
              <ellipse cx="0" cy="0" rx="13" ry="7.5" fill="#d8b4fe" stroke="#09090b" strokeWidth="1.8" />
              <ellipse cx="0" cy="0" rx="8.5" ry="5" fill="none" stroke="#4c1d95" strokeWidth="1.1" />
              <circle cx="0" cy="0" r="2.4" fill="#09090b" />
            </g>
          ))}
        </svg>
      </div>
    );
  }

  /* N12. Rinne-Sharingan Lunar — Crimson Concentric Moon Eye + 9 Tomoe */
  if (decoration === 'rinne-sharingan') {
    const tone = accentColor || '#ef4444';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <circle cx="60" cy="60" r="47.5" fill="none" stroke={tone} strokeWidth="2.8" />
          <circle cx="60" cy="60" r="52" fill="none" stroke="#991b1b" strokeWidth="2" />
          <circle cx="60" cy="60" r="56.5" fill="none" stroke="#fecaca" strokeWidth="1.2" opacity="0.75" />
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            {[0, 40, 80, 120, 160, 200, 240, 280, 320].map((deg) => {
              const rad = (deg * Math.PI) / 180;
              return (
                <circle
                  key={deg}
                  cx={60 + Math.cos(rad) * 52}
                  cy={60 + Math.sin(rad) * 52}
                  r="3.2"
                  fill="#09090b"
                  stroke="#fca5a5"
                  strokeWidth="1"
                />
              );
            })}
          </g>
          <circle cx="60" cy="9" r="5" fill={tone} stroke="#09090b" strokeWidth="1.5" />
          <circle cx="60" cy="9" r="2" fill="#09090b" />
        </svg>
      </div>
    );
  }

  /* N13. Sharingan 3 Tomoe — Iconic Rotating Crimson 3-Tomoe Halo */
  if (decoration === 'sharingan-3tomoe') {
    const tone = accentColor || '#ef4444';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="4.6" />
          <circle cx="60" cy="60" r="53" fill="none" stroke="#09090b" strokeWidth="2" />
          <g className="anim-spin-slow" style={{ transformOrigin: '60px 60px' }}>
            {[0, 120, 240].map((deg) => {
              const rad = ((deg - 90) * Math.PI) / 180;
              const cx = 60 + Math.cos(rad) * 50.5;
              const cy = 60 + Math.sin(rad) * 50.5;
              return (
                <g key={deg} transform={`translate(${cx}, ${cy}) rotate(${deg})`}>
                  <circle cx="0" cy="0" r="5.2" fill="#09090b" stroke="#fca5a5" strokeWidth="1.1" />
                  <path d="M2 -4 Q7 -1 4 4" fill="none" stroke="#09090b" strokeWidth="2.4" strokeLinecap="round" />
                </g>
              );
            })}
          </g>
          {/* Featured Top Sharingan Emblem */}
          <circle cx="60" cy="10" r="8" fill={tone} stroke="#09090b" strokeWidth="1.8" />
          <circle cx="60" cy="10" r="4.5" fill="none" stroke="#09090b" strokeWidth="1" />
          <circle cx="60" cy="10" r="2" fill="#09090b" />
        </svg>
      </div>
    );
  }

  /* N14. Mangekyō Sharingan Itachi — Amaterasu Black Flames + Tsukuyomi Pinwheel */
  if (decoration === 'sharingan-itachi') {
    const tone = accentColor || '#dc2626';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <circle cx="60" cy="60" r="49" fill="none" stroke="#09090b" strokeWidth="6" />
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="2.6" />
          {/* Amaterasu Black Flame Tongues */}
          <path d="M18 42 Q6 24 24 14 Q20 28 30 32 Z" fill="#09090b" stroke={tone} strokeWidth="1.3" />
          <path d="M102 42 Q114 24 96 14 Q100 28 90 32 Z" fill="#09090b" stroke={tone} strokeWidth="1.3" />
          <path d="M22 86 Q10 100 28 106 Q26 96 34 92 Z" fill="#09090b" stroke={tone} strokeWidth="1.3" />
          {/* Top Itachi Pinwheel Badge */}
          <g transform="translate(60, 11)">
            <circle cx="0" cy="0" r="9.5" fill={tone} stroke="#09090b" strokeWidth="1.8" />
            <path d="M0 -8 Q5 -3 0 0 Q5 3 7 6 M0 0 Q-5 3 -7 6 M0 0 Q-5 -3 0 -8" fill="#09090b" stroke="#09090b" strokeWidth="1.8" strokeLinecap="round" />
            <circle cx="0" cy="0" r="2.2" fill={tone} />
          </g>
        </svg>
      </div>
    );
  }

  /* N15. Mangekyō Sharingan Kakashi / Óbito — Kamui Dimensional Vortex */
  if (decoration === 'sharingan-kamui') {
    const tone = accentColor || '#ef4444';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="4.2" />
          <g className="anim-spin-reverse" style={{ transformOrigin: '60px 60px' }}>
            <path d="M60 8 A52 52 0 0 1 112 60" fill="none" stroke="#fca5a5" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M60 112 A52 52 0 0 1 8 60" fill="none" stroke="#818cf8" strokeWidth="2.4" strokeLinecap="round" />
          </g>
          {/* Kamui Shuriken Badge */}
          <g transform="translate(60, 11)">
            <circle cx="0" cy="0" r="9.5" fill={tone} stroke="#09090b" strokeWidth="1.8" />
            {[0, 120, 240].map((rot) => (
              <path
                key={rot}
                d="M0 -8 Q5 -4 3 0 Q1 -2 0 0 Z"
                fill="#09090b"
                transform={`rotate(${rot})`}
              />
            ))}
            <circle cx="0" cy="0" r="2.4" fill="#ef4444" stroke="#09090b" strokeWidth="1.2" />
          </g>
        </svg>
      </div>
    );
  }

  /* N16. Mangekyō Sharingan Shisui — Kotoamatsukami 4-Point Windmill */
  if (decoration === 'sharingan-shisui') {
    const tone = accentColor || '#ef4444';
    return (
      <div className="absolute -inset-[23%] w-[146%] h-[146%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="4.4" />
          <circle cx="60" cy="60" r="53.5" fill="none" stroke="#4ade80" strokeWidth="1.4" strokeDasharray="5 5" opacity="0.75" />
          <g transform="translate(60, 11)">
            <circle cx="0" cy="0" r="10" fill={tone} stroke="#09090b" strokeWidth="1.8" />
            {[0, 90, 180, 270].map((rot) => (
              <path
                key={rot}
                d="M0 -9 L3 -2 L0 0 L-2 -3 Z"
                fill="#09090b"
                transform={`rotate(${rot})`}
              />
            ))}
            <circle cx="0" cy="0" r="2.3" fill={tone} stroke="#09090b" strokeWidth="1.2" />
          </g>
        </svg>
      </div>
    );
  }

  /* N17. Mangekyō Eterno Sasuke — Hexagram Atom Star Halo */
  if (decoration === 'ems-sasuke') {
    const tone = accentColor || '#dc2626';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="4.6" />
          <circle cx="60" cy="60" r="53.5" fill="none" stroke="#a855f7" strokeWidth="1.8" />
          {/* Top Sasuke EMS Crest */}
          <g transform="translate(60, 11)">
            <circle cx="0" cy="0" r="10.5" fill={tone} stroke="#09090b" strokeWidth="1.8" />
            <ellipse cx="0" cy="0" rx="8.5" ry="3.2" fill="none" stroke="#09090b" strokeWidth="1.6" />
            <ellipse cx="0" cy="0" rx="8.5" ry="3.2" fill="none" stroke="#09090b" strokeWidth="1.6" transform="rotate(60)" />
            <ellipse cx="0" cy="0" rx="8.5" ry="3.2" fill="none" stroke="#09090b" strokeWidth="1.6" transform="rotate(120)" />
            <circle cx="0" cy="0" r="2.2" fill="#ef4444" stroke="#09090b" strokeWidth="1.2" />
          </g>
        </svg>
      </div>
    );
  }

  /* N18. Mangekyō Eterno Madara — Eternal Linked Triple Blades */
  if (decoration === 'ems-madara') {
    const tone = accentColor || '#b91c1c';
    return (
      <div className="absolute -inset-[24%] w-[148%] h-[148%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ember">
          <circle cx="60" cy="60" r="49" fill="none" stroke={tone} strokeWidth="5" />
          <circle cx="60" cy="60" r="53.5" fill="none" stroke="#fef2f2" strokeWidth="1.4" opacity="0.7" />
          {/* Top Madara EMS Crest */}
          <g transform="translate(60, 11)">
            <circle cx="0" cy="0" r="10.5" fill="#ef4444" stroke="#09090b" strokeWidth="1.8" />
            <circle cx="0" cy="0" r="6.5" fill="none" stroke="#09090b" strokeWidth="1.8" />
            {[0, 120, 240].map((rot) => (
              <g key={rot} transform={`rotate(${rot})`}>
                <line x1="0" y1="0" x2="0" y2="-9" stroke="#09090b" strokeWidth="2.2" strokeLinecap="round" />
                <circle cx="0" cy="-6" r="2.1" fill="#ef4444" stroke="#09090b" strokeWidth="1.1" />
              </g>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  /* D1. Zorro de la aurora (noir) — Silver-White & Noir Plush Fox Hood Ears + Fluffy Fox Tail */
  if (decoration === 'zorro-aurora-noir') {
    const tint = accentColor || '#f4f4f5';
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible">
          <defs>
            <linearGradient id="foxNoirFur" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="55%" stopColor={tint === '#38bdf8' ? '#bae6fd' : '#d4d4d8'} />
              <stop offset="100%" stopColor="#27272a" />
            </linearGradient>
            <linearGradient id="foxNoirTail" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#f4f4f5" />
              <stop offset="58%" stopColor="#a1a1aa" />
              <stop offset="100%" stopColor="#18181b" />
            </linearGradient>
          </defs>
          {/* Plush Circular Fur Ring */}
          <circle cx="60" cy="60" r="49" fill="none" stroke="url(#foxNoirFur)" strokeWidth="6.5" />
          {/* Left & Right Fox Hood Ears + Cheek Fur Tufts */}
          <g className="anim-float">
            <path d="M16 44 Q11 8 27 4 Q41 11 49 23 Q30 28 16 44 Z" fill="url(#foxNoirFur)" stroke="#09090b" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M22 36 Q20 17 28 12 Q35 16 42 24 Z" fill="#18181b" />
            <path d="M104 44 Q109 8 93 4 Q79 11 71 23 Q90 28 104 44 Z" fill="url(#foxNoirFur)" stroke="#09090b" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M98 36 Q100 17 92 12 Q85 16 78 24 Z" fill="#18181b" />
            {/* Forehead Fur Crest */}
            <path d="M47 13 L56 4 L60 11 L67 4 L72 13 Z" fill="#f4f4f5" stroke="#18181b" strokeWidth="1.5" strokeLinejoin="round" />
            {/* Side Cheek Fur Tufts */}
            <path d="M12 52 L3 60 L11 66 L5 74 L15 78" fill="#f4f4f5" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
            <path d="M108 52 L117 60 L109 66 L115 74 L105 78" fill="#e4e4e7" stroke="#18181b" strokeWidth="2" strokeLinejoin="round" />
          </g>
          {/* Sweeping Fluffy Fox Tail Across Bottom */}
          <path
            d="M16 90 Q36 122 86 112 Q105 106 94 94 Q72 103 44 96 Q24 91 16 90 Z"
            fill="url(#foxNoirTail)"
            stroke="#09090b"
            strokeWidth="2.3"
            strokeLinejoin="round"
          />
          <circle cx="96" cy="24" r="1.8" fill="#ffffff" opacity="0.85" />
          <circle cx="105" cy="40" r="1.3" fill="#e4e4e7" opacity="0.7" />
        </svg>
      </div>
    );
  }

  /* D2. No te quito ojo — Swirling Monochrome Manga Ink Tendrils Studded With Staring Eyes */
  if (decoration === 'no-te-quito-ojo') {
    const eyes = [
      { cx: 60, cy: 11, rx: 8.5, ry: 4.5, r: 0 },
      { cx: 34, cy: 17, rx: 7, ry: 3.8, r: -28 },
      { cx: 88, cy: 18, rx: 7.5, ry: 4, r: 26 },
      { cx: 14, cy: 40, rx: 7.5, ry: 4.2, r: -62 },
      { cx: 106, cy: 42, rx: 7.2, ry: 4, r: 64 },
      { cx: 12, cy: 69, rx: 7, ry: 3.8, r: -98 },
      { cx: 108, cy: 70, rx: 7.5, ry: 4, r: 95 },
      { cx: 26, cy: 96, rx: 8, ry: 4.5, r: 40 },
      { cx: 92, cy: 96, rx: 8, ry: 4.5, r: -38 },
      { cx: 60, cy: 109, rx: 9, ry: 4.8, r: 0 },
    ];
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ghost">
          {/* Dense Swirling Ink Halo */}
          <circle cx="60" cy="60" r="51" fill="none" stroke="#09090b" strokeWidth="13" />
          <circle cx="60" cy="60" r="56" fill="none" stroke="#e4e4e7" strokeWidth="1.6" strokeDasharray="11 7 5 6" opacity="0.82" />
          <circle cx="60" cy="60" r="46" fill="none" stroke="#f4f4f5" strokeWidth="1.4" strokeDasharray="8 6" opacity="0.7" />
          {/* Curling Ink Tendrils */}
          <path d="M18 28 Q6 14 22 6 Q16 18 28 16" fill="none" stroke="#09090b" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M102 28 Q114 14 98 6 Q104 18 92 16" fill="none" stroke="#09090b" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M18 92 Q4 106 24 114 Q14 102 28 104" fill="none" stroke="#09090b" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M102 92 Q116 106 96 114 Q106 102 92 104" fill="none" stroke="#09090b" strokeWidth="5.5" strokeLinecap="round" />
          {/* Staring Monochrome Eyes */}
          <g className="anim-eye-blink">
            {eyes.map((eye, idx) => (
              <g key={idx} transform={`translate(${eye.cx}, ${eye.cy}) rotate(${eye.r})`}>
                <ellipse cx="0" cy="0" rx={eye.rx} ry={eye.ry} fill="#ffffff" stroke="#09090b" strokeWidth="1.5" />
                <circle cx="0" cy="0" r={eye.ry * 0.62} fill="#09090b" />
                <circle cx={-eye.ry * 0.22} cy={-eye.ry * 0.22} r={eye.ry * 0.19} fill="#ffffff" />
              </g>
            ))}
          </g>
        </svg>
      </div>
    );
  }

  /* D3. Rabia Dark Mode — Stitched Gothic Plush Bunny Ears, Heart Eyes & Jagged Fangs */
  if (decoration === 'rabia-bunny') {
    const stitchPink = accentColor === '#ec4899' ? '#f472b6' : '#e4e4e7';
    return (
      <div className="absolute -inset-[25%] w-[150%] h-[150%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <circle cx="60" cy="60" r="49" fill="none" stroke="#18181b" strokeWidth="6" />
          <circle cx="60" cy="60" r="52" fill="none" stroke="#f4f4f5" strokeWidth="1.6" strokeDasharray="5 4" />
          {/* Jagged Gothic Bunny Ears */}
          <path d="M22 44 Q14 4 31 2 Q45 8 47 26 Z" fill="#18181b" stroke="#f4f4f5" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M27 36 Q24 14 32 10 Q39 14 40 25 Z" fill="#3f3f46" />
          <path d="M98 44 Q106 4 89 2 Q75 8 73 26 Z" fill="#18181b" stroke="#f4f4f5" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M93 36 Q96 14 88 10 Q81 14 80 25 Z" fill="#3f3f46" />
          {/* Top Stitched Gothic Lace Bow & Heart Badge */}
          <path d="M44 14 L76 14" stroke={stitchPink} strokeWidth="2.2" strokeDasharray="4 3" />
          <path d="M60 18 C54 12 46 16 49 23 C51 27 60 32 60 32 C60 32 69 27 71 23 C74 16 66 12 60 18 Z" fill="#09090b" stroke={stitchPink} strokeWidth="1.8" />
          {/* Side Plush Paw Accents */}
          <circle cx="14" cy="84" r="9.5" fill="#18181b" stroke="#f4f4f5" strokeWidth="1.8" />
          <circle cx="14" cy="85" r="3.5" fill={stitchPink} />
          <circle cx="106" cy="84" r="9.5" fill="#18181b" stroke="#f4f4f5" strokeWidth="1.8" />
          <circle cx="106" cy="85" r="3.5" fill={stitchPink} />
        </svg>
      </div>
    );
  }

  /* D4. Garras abisales (No me sueltes) — Twin Monochrome Clawed Hands Gripping Avatar Edges */
  if (decoration === 'garras-abisales') {
    return (
      <div className="absolute -inset-[26%] w-[152%] h-[152%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-ghost">
          <circle cx="60" cy="60" r="49" fill="none" stroke="#18181b" strokeWidth="4.5" />
          <circle cx="60" cy="60" r="51.5" fill="none" stroke="#e4e4e7" strokeWidth="1.3" opacity="0.65" />
          {/* Left Gripping Clawed Hand */}
          <g fill="#f4f4f5" stroke="#09090b" strokeWidth="2" strokeLinejoin="round">
            <path d="M4 54 Q6 34 22 24 L29 31 Q17 40 16 52 Z" />
            <path d="M2 66 Q4 48 23 40 L28 48 Q16 55 15 66 Z" />
            <path d="M5 78 Q10 62 27 56 L30 64 Q18 70 18 80 Z" />
            <path d="M12 90 Q18 76 34 73 L36 81 Q25 84 23 94 Z" />
          </g>
          {/* Right Gripping Clawed Hand */}
          <g fill="#f4f4f5" stroke="#09090b" strokeWidth="2" strokeLinejoin="round">
            <path d="M116 54 Q114 34 98 24 L91 31 Q103 40 104 52 Z" />
            <path d="M118 66 Q116 48 97 40 L92 48 Q104 55 105 66 Z" />
            <path d="M115 78 Q110 62 93 56 L90 64 Q102 70 102 80 Z" />
            <path d="M108 90 Q102 76 86 73 L84 81 Q95 84 97 94 Z" />
          </g>
        </svg>
      </div>
    );
  }

  /* D5. Ángel caído (sombranoche) — Twin Violet-Indigo & Silver Feathered Angel Wings */
  if (decoration === 'angel-caido') {
    const primaryWing = accentColor || '#8b5cf6';
    return (
      <div className="absolute -inset-[27%] w-[154%] h-[154%] pointer-events-none z-10">
        <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-float">
          <defs>
            <linearGradient id="fallenWingL" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#c4b5fd" />
              <stop offset="100%" stopColor={primaryWing} />
            </linearGradient>
            <filter id="fallenWingGlow" x="-25%" y="-25%" width="150%" height="150%">
              <feGaussianBlur stdDeviation="2.2" result="b" />
              <feMerge>
                <feMergeNode in="b" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>
          <g filter="url(#fallenWingGlow)">
            {/* Left Layered Angel Wing */}
            <path d="M44 102 Q10 72 8 18 Q26 24 38 48 Q18 42 15 58 Q28 60 40 72 Q22 72 22 86 Q34 86 44 102 Z" fill="url(#fallenWingL)" stroke="#1e1b4b" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M14 26 L36 52 M18 46 L38 68 M24 68 L41 86" stroke="#312e81" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
            {/* Right Layered Angel Wing */}
            <path d="M76 102 Q110 72 112 18 Q94 24 82 48 Q102 42 105 58 Q92 60 80 72 Q98 72 98 86 Q86 86 76 102 Z" fill="url(#fallenWingL)" stroke="#1e1b4b" strokeWidth="1.8" strokeLinejoin="round" />
            <path d="M106 26 L84 52 M102 46 L82 68 M96 68 L79 86" stroke="#312e81" strokeWidth="1.3" strokeLinecap="round" opacity="0.7" />
          </g>
        </svg>
      </div>
    );
  }

  /* 36. Fallback Premium Iridescent Ring (ofrenda / enfado / etc.) */
  return (
    <div className="absolute -inset-[18%] w-[136%] h-[136%] pointer-events-none z-10">
      <svg viewBox="0 0 120 120" className="w-full h-full overflow-visible anim-holo-glow">
        <defs>
          <linearGradient id="fallbackRingG" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#f472b6" />
            <stop offset="50%" stopColor="#a855f7" />
            <stop offset="100%" stopColor="#38bdf8" />
          </linearGradient>
        </defs>
        <circle cx="60" cy="60" r="51" fill="none" stroke="url(#fallbackRingG)" strokeWidth="4.2" />
        <circle cx="60" cy="60" r="47" fill="none" stroke="#ffffff" strokeWidth="1" opacity="0.6" />
      </svg>
    </div>
  );
};

/* Profile frames removed in favor of animated profile accessories */
export const ProfileFrameArtwork: React.FC<{
  frame?: ProfileFrameId;
  accentColor?: string;
  variant?: 'card' | 'thumb';
}> = () => null;

export const UserAvatar: React.FC<{
  avatar: AvatarKey;
  customAvatarUrl?: string;
  status?: PresenceStatus;
  decoration?: DecorationId;
  decorationAccent?: string;
  profileFrame?: ProfileFrameId;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  borderColor?: string;
  showStatus?: boolean;
}> = ({
  avatar,
  customAvatarUrl,
  status = 'online',
  decoration = 'none',
  decorationAccent,
  profileFrame,
  size = 'md',
  borderColor = 'var(--dc-bg-sidebar)',
  showStatus = true,
}) => {
  const sizeClass =
    size === 'xs'
      ? 'w-6 h-6'
      : size === 'sm'
      ? 'w-8 h-8'
      : size === 'md'
      ? 'w-10 h-10'
      : size === 'lg'
      ? 'w-12 h-12'
      : size === 'xl'
      ? 'w-20 h-20'
      : 'w-28 h-28';

  const statusSize = size === 'xl' || size === '2xl' ? 'lg' : size === 'lg' ? 'md' : size === 'xs' ? 'xs' : 'sm';
  const resolvedDeco: DecorationId =
    decoration !== 'none'
      ? decoration
      : profileFrame && UPLOADED_FRAME_MAP[profileFrame]
      ? (profileFrame as DecorationId)
      : 'none';

  return (
    <div className={`relative inline-flex shrink-0 ${sizeClass}`}>
      <div
        className={`w-full h-full rounded-full overflow-hidden bg-[var(--dc-bg-card)] ${
          !customAvatarUrl && avatar === 'primordial-bot'
            ? 'ring-2 ring-[#f472b6]/80 shadow-[0_0_18px_rgba(236,72,153,0.45)]'
            : ''
        }`}
      >
        {customAvatarUrl ? (
          <img
            src={customAvatarUrl}
            alt="Avatar personalizado"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        ) : (
          <AvatarArtwork avatar={avatar} />
        )}
      </div>
      <AvatarDecorationRing decoration={resolvedDeco} accentColor={decorationAccent} />
      {showStatus && (
        <span className="absolute -bottom-0.5 -right-0.5 z-20 flex">
          <StatusIndicator status={status} size={statusSize} borderColor={borderColor} />
        </span>
      )}
    </div>
  );
};

export const ServerIconArt: React.FC<{ server: Server; className?: string }> = ({
  server,
  className = 'w-full h-full',
}) => {
  if (server.customIconUrl) {
    return (
      <div className={`${className} bg-[#09090b] relative overflow-hidden`}>
        <SafeImage
          src={server.customIconUrl}
          alt={server.name}
          fallbackGradient="from-[#1e1b4b] via-[#312e81] to-[#0f172a]"
          fallbackLabel={server.shortCode}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 ring-1 ring-inset ring-white/15 pointer-events-none" />
      </div>
    );
  }

  switch (server.iconStyle) {
    case 'jmt':
      return (
        <div className={`${className} bg-gradient-to-br from-[#0d111a] via-[#090b12] to-[#020305] flex flex-col items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(59,130,246,0.42),transparent_68%)]" />
          <div className="absolute inset-y-0 left-2 w-1 bg-gradient-to-b from-white via-sky-200 to-white/40 opacity-85" />
          <div className="absolute inset-y-0 right-2 w-1 bg-gradient-to-b from-white via-sky-200 to-white/40 opacity-85" />
          <span className="z-10 px-1.5 py-0.5 rounded-md bg-gradient-to-br from-blue-500 via-blue-600 to-indigo-700 text-white font-display font-black text-[9.5px] tracking-tighter shadow-[0_2px_10px_rgba(37,99,235,0.8)] border border-white/25">
            JMT
          </span>
        </div>
      );
    case 'hoyoverse':
      return (
        <div className={`${className} bg-gradient-to-br from-pink-200 via-sky-200 to-purple-200 relative overflow-hidden`}>
          <SafeImage
            src={GENERATED_ASSETS.hoyoverseIcon}
            alt="HoYoverse Oficial"
            className="w-full h-full object-cover"
          />
          <span className="absolute bottom-0 inset-x-0 bg-black/75 text-[6px] font-extrabold tracking-wider text-white text-center py-[1px] backdrop-blur-[1px]">
            HOYOVERSE
          </span>
        </div>
      );
    case 'mtg':
      return (
        <div className={`${className} bg-gradient-to-br from-sky-400 via-slate-900 to-orange-600 flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.35),transparent_58%)]" />
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.75)] relative z-10" fill="currentColor">
            <path d="M12 2L9 10l-4-2 3 11h8l3-11-4 2-3-8z" />
          </svg>
        </div>
      );
    case 'zn':
      return (
        <div className={`${className} bg-[#140407] relative overflow-hidden`}>
          <SafeImage
            src={GENERATED_ASSETS.zenithIcon}
            alt={server.name}
            fallbackGradient="from-red-950 via-[#1a050a] to-black"
            fallbackLabel="Zn"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-white/10 pointer-events-none" />
          <div className="absolute inset-0 ring-1 ring-inset ring-red-400/25 pointer-events-none" />
        </div>
      );
    case 'tnu':
      return (
        <div className={`${className} bg-gradient-to-br from-[#0a2342] via-[#051426] to-[#020812] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(56,189,248,0.48),transparent_65%)]" />
          <span className="relative z-10 font-display font-black text-[13px] tracking-tight text-sky-100 drop-shadow-[0_0_12px_rgba(56,189,248,0.95)]">
            TNU
          </span>
          <div className="absolute inset-0 ring-1 ring-inset ring-sky-400/30 pointer-events-none" />
        </div>
      );
    case 'b':
      return (
        <div className={`${className} bg-gradient-to-br from-fuchsia-500 via-amber-400 to-cyan-400 flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.4),transparent_55%)]" />
          <span className="relative z-10 font-display font-black text-2xl text-white drop-shadow-[0_2px_6px_rgba(0,0,0,0.45)]">
            B
          </span>
        </div>
      );
    case 'imperio':
      return (
        <div className={`${className} bg-gradient-to-br from-[#1b3b82] via-[#0f2454] to-[#060f24] flex flex-col items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(251,191,36,0.22),transparent_60%)]" />
          <svg viewBox="0 0 24 24" className="w-4.5 h-4.5 text-amber-300 drop-shadow-[0_0_8px_rgba(251,191,36,0.85)] relative z-10" fill="currentColor">
            <path d="M3 18h18v2H3v-2zm0-2l2-9 4.5 4L12 5l2.5 6L19 7l2 9H3z" />
          </svg>
          <span className="relative z-10 text-[7px] font-extrabold tracking-wider text-sky-100 mt-0.5">IMPERIO</span>
          <div className="absolute inset-0 ring-1 ring-inset ring-sky-400/30 pointer-events-none" />
        </div>
      );
    case 'fl':
      return (
        <div className={`${className} bg-gradient-to-br from-[#062840] via-[#031525] to-[#010b14] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(34,211,238,0.45),transparent_65%)]" />
          <span className="relative z-10 font-display font-black text-xl text-cyan-100 drop-shadow-[0_0_12px_rgba(34,211,238,0.95)]">
            FL
          </span>
          <div className="absolute inset-0 ring-1 ring-inset ring-cyan-400/30 pointer-events-none" />
        </div>
      );
    case 'au':
      return (
        <div className={`${className} bg-gradient-to-br from-[#450a0a] via-[#2b0404] to-[#0f0202] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_25%,rgba(248,113,113,0.4),transparent_65%)]" />
          <span className="relative z-10 font-display font-black text-lg text-red-200 tracking-tighter drop-shadow">
            AU
          </span>
          <div className="absolute inset-0 ring-1 ring-inset ring-red-500/30 pointer-events-none" />
        </div>
      );
    case 'zevr':
      return (
        <div className={`${className} bg-gradient-to-br from-sky-400 via-blue-600 to-indigo-900 flex flex-col items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_55%)]" />
          <span className="relative z-10 font-display font-black italic text-[12px] text-white leading-none drop-shadow">ZEVR</span>
          <span className="relative z-10 text-[6px] text-sky-100 uppercase tracking-tight font-bold">Uncopy</span>
        </div>
      );
    case 'slbr':
      return (
        <div className={`${className} bg-gradient-to-br from-fuchsia-600 via-purple-700 to-cyan-500 flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_25%_20%,rgba(255,255,255,0.35),transparent_60%)]" />
          <span className="relative z-10 font-display font-black text-[12px] text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.45)]">
            SLBR
          </span>
        </div>
      );
    case 'rebo':
      return (
        <div className={`${className} bg-zinc-900 relative overflow-hidden border border-amber-500/45`}>
          <SafeImage
            src={GENERATED_ASSETS.reboIcon}
            alt="REBO Uncopylocked"
            className="w-full h-full object-cover"
          />
        </div>
      );
    case 'arrow':
      return (
        <div className={`${className} bg-gradient-to-br from-[#14141c] via-[#09090d] to-[#040406] flex items-center justify-center relative overflow-hidden`}>
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_20%,rgba(255,255,255,0.22),transparent_65%)]" />
          <svg viewBox="0 0 24 24" className="w-6 h-6 text-white drop-shadow-[0_0_8px_rgba(255,255,255,0.6)] relative z-10" fill="currentColor">
            <path d="M12 4L4 19l8-4 8 4L12 4zm0 5.5l2.5 5-2.5-1.2-2.5 1.2 2.5-5z" />
          </svg>
        </div>
      );
    default:
      return (
        <div
          className={`${className} flex items-center justify-center font-display font-bold text-white text-base relative overflow-hidden`}
          style={{
            background: `linear-gradient(135deg, ${server.accentColor || '#5865F2'} 0%, #11121a 100%)`,
          }}
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.28),transparent_60%)]" />
          <span className={`relative z-10 drop-shadow ${server.customEmoji ? 'text-2xl leading-none' : ''}`}>
            {server.customEmoji || server.shortCode}
          </span>
        </div>
      );
  }
};

export const getNameplateArtworkUrl = (nameplate: NameplateId): string | null => {
  switch (nameplate) {
    case 'rama':
    case 'sakura':
      return GENERATED_ASSETS.shopRamaEnFlor;
    case 'condenacion':
      return GENERATED_ASSETS.shopCondenacionEterna;
    case 'almas':
      return GENERATED_ASSETS.shopTrappedSouls;
    case 'observador':
      return GENERATED_ASSETS.shopObserverEyes;
    case 'acechador':
      return GENERATED_ASSETS.shopWaterStalkerArt;
    case 'diablo-jersey':
      return GENERATED_ASSETS.shopJerseyDevilArt;
    case 'fuegos-fatuos':
    case 'jardin-secreto':
      return GENERATED_ASSETS.shopBannerSecretGarden;
    case 'polilla':
      return GENERATED_ASSETS.shopMothmanArt;
    case 'flores-luna':
    case 'jackalope':
      return GENERATED_ASSETS.shopMoonflowersArt;
    case 'marcas-aranazos':
    case 'dbd':
      return GENERATED_ASSETS.dbdBanner;
    case 'luna-oscura':
      return GENERATED_ASSETS.shopLoboLuna;
    case 'red-sangre':
      return GENERATED_ASSETS.shopDbdBloodwebArt;
    case 'conejito-fresero':
      return GENERATED_ASSETS.shopStrawberryBunnyArt;
    case 'el-mismo-pato':
      return GENERATED_ASSETS.shopPatoArt;
    case 'marea-lluvia':
      return GENERATED_ASSETS.shopCondenacionEterna;
    case 'vader':
      return GENERATED_ASSETS.shopVaderArt;
    case 'gojo':
      return GENERATED_ASSETS.shopGojoArt;
    case 'sukuna':
      return GENERATED_ASSETS.shopSukunaArt;
    case 'yuji':
      return GENERATED_ASSETS.shopYujiArt;
    case 'cerbero':
      return GENERATED_ASSETS.shopCerberoArt;
    case 'lobo':
      return GENERATED_ASSETS.shopLoboLuna;
    case 'miyabi':
      return GENERATED_ASSETS.shopMiyabiArt;
    case 'deadpool':
    case 'wolverine':
      return GENERATED_ASSETS.deadpoolBanner;
    case 'konoha-naranja':
      return GENERATED_ASSETS.narutoThemeKonoha;
    case 'kurama':
    case 'naruto-sabio':
      return GENERATED_ASSETS.narutoKuramaArt;
    case 'uchiha-sharingan':
    case 'obito-kamui':
    case 'madara-susanoo':
      return GENERATED_ASSETS.narutoMadaraObitoArt;
    case 'rinnegan':
      return GENERATED_ASSETS.narutoDoujutsuArt;
    case 'boruto-karma':
      return GENERATED_ASSETS.narutoSasukeBorutoArt;
    default:
      return null;
  }
};

/* Full seamless painted background strip for Discord Nameplates (used in Shop cards, Modals, Profile, and Member Lists) */
export const NameplateStripBackground: React.FC<{
  nameplate: NameplateId;
  accentColor?: string;
}> = ({ nameplate, accentColor }) => {
  if (nameplate === 'none') return null;
  const artUrl = getNameplateArtworkUrl(nameplate);

  if (artUrl) {
    const isCoralCondenacion = nameplate === 'condenacion' && accentColor === '#fb7185';
    const isCyanScratch = nameplate === 'marcas-aranazos' && accentColor === '#38bdf8';
    const isMagentaScratch = nameplate === 'marcas-aranazos' && accentColor === '#d946ef';
    const isCrimsonMoon = nameplate === 'luna-oscura' && accentColor === '#ef4444';
    const isLightWash = nameplate === 'rama' || nameplate === 'sakura';
    const isVader = nameplate === 'vader';

    const filterStyle = isCoralCondenacion
      ? 'hue-rotate(155deg) saturate(1.3) contrast(1.06)'
      : isCyanScratch
      ? 'hue-rotate(185deg) saturate(1.4) contrast(1.08)'
      : isMagentaScratch
      ? 'hue-rotate(285deg) saturate(1.45) contrast(1.08)'
      : isCrimsonMoon
      ? 'hue-rotate(95deg) saturate(1.5) contrast(1.1)'
      : 'saturate(1.12) contrast(1.04)';

    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <img
          src={artUrl}
          alt=""
          referrerPolicy="no-referrer"
          className="absolute right-0 inset-y-0 w-full h-full object-cover object-center transition-all duration-300"
          style={{
            filter: filterStyle,
            WebkitMaskImage: isLightWash
              ? 'linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.88) 42%, black 75%)'
              : 'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.68) 38%, black 70%)',
            maskImage: isLightWash
              ? 'linear-gradient(90deg, rgba(0,0,0,0.45) 0%, rgba(0,0,0,0.88) 42%, black 75%)'
              : 'linear-gradient(90deg, rgba(0,0,0,0.18) 0%, rgba(0,0,0,0.68) 38%, black 70%)',
          }}
        />
        <div
          className="absolute inset-0"
          style={{
            background: isLightWash
              ? 'linear-gradient(90deg, rgba(252,235,238,0.72) 0%, rgba(252,235,238,0.28) 42%, transparent 78%)'
              : isVader
              ? 'linear-gradient(90deg, rgba(28,8,12,0.88) 0%, rgba(69,10,10,0.35) 45%, transparent 82%)'
              : 'linear-gradient(90deg, rgba(14,15,20,0.85) 0%, rgba(14,15,20,0.42) 44%, transparent 85%)',
          }}
        />
        <div className="absolute inset-x-0 top-0 h-[1px] bg-white/25" />
      </div>
    );
  }

  if (nameplate === 'no-te-quito-ojo' || nameplate === 'rabia-bunny' || nameplate === 'garras-abisales' || nameplate === 'angel-caido') {
    const bgStyle =
      nameplate === 'angel-caido'
        ? 'linear-gradient(90deg, rgba(16,14,32,0.94) 0%, rgba(109,40,217,0.34) 54%, rgba(228,228,231,0.22) 100%)'
        : nameplate === 'rabia-bunny'
        ? 'linear-gradient(90deg, rgba(12,12,16,0.96) 0%, rgba(39,39,42,0.85) 55%, rgba(244,244,245,0.22) 100%)'
        : 'linear-gradient(90deg, rgba(8,8,12,0.96) 0%, rgba(24,24,27,0.92) 55%, rgba(212,212,216,0.2) 100%)';

    return (
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="w-full h-full" style={{ background: bgStyle }} />
        {nameplate === 'no-te-quito-ojo' && (
          <svg viewBox="0 0 240 60" className="absolute right-0 inset-y-0 h-full w-auto opacity-75">
            <ellipse cx="148" cy="22" rx="18" ry="10" fill="#ffffff" stroke="#09090b" strokeWidth="2" />
            <circle cx="148" cy="22" r="5.5" fill="#09090b" />
            <ellipse cx="195" cy="36" rx="22" ry="12" fill="#ffffff" stroke="#09090b" strokeWidth="2" />
            <circle cx="195" cy="36" r="7" fill="#09090b" />
            <ellipse cx="226" cy="16" rx="12" ry="6.5" fill="#ffffff" stroke="#09090b" strokeWidth="1.6" />
            <circle cx="226" cy="16" r="3.5" fill="#09090b" />
          </svg>
        )}
        {nameplate === 'angel-caido' && (
          <svg viewBox="0 0 240 60" className="absolute right-0 inset-y-0 h-full w-auto opacity-80">
            <path d="M165 56 Q190 22 232 10 Q218 32 235 44 Q205 48 165 56 Z" fill="#18181b" stroke="#c4b5fd" strokeWidth="1.2" />
            <path d="M134 18 Q144 10 152 18 L145 21 Z" fill="#09090b" />
            <path d="M174 28 Q182 20 190 28 L184 31 Z" fill="#09090b" />
          </svg>
        )}
        <div className="absolute inset-x-0 top-0 h-[1px] bg-white/25" />
      </div>
    );
  }

  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div
        className="w-full h-full"
        style={{
          background:
            'linear-gradient(90deg, rgba(16,18,27,0.92) 0%, rgba(88,101,242,0.34) 55%, rgba(236,72,153,0.28) 100%)',
        }}
      />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-white/25" />
    </div>
  );
};

export const NameplateRowDecor: React.FC<{ nameplate: NameplateId }> = ({ nameplate }) => {
  if (nameplate === 'none') return null;

  if (nameplate === 'miyabi') {
    return (
      <div className="flex items-center justify-end shrink-0 z-10">
        <svg viewBox="0 0 80 48" className="w-16 h-10 shrink-0 overflow-visible">
          <path d="M5 42 Q25 10 60 18 Q42 36 18 46 Z" fill="#22d3ee" opacity="0.55" className="anim-flame" />
          <g className="anim-float">
            <circle cx="52" cy="24" r="13" fill="#18181b" stroke="#38bdf8" strokeWidth="2" />
            <g className="anim-eye-blink">
              <ellipse cx="52" cy="25" rx="7" ry="4" fill="#ef4444" />
              <circle cx="52" cy="25" r="2" fill="#000" />
            </g>
          </g>
        </svg>
      </div>
    );
  }

  /* Custom SVG Emblem Crests for every Nameplate (zero raw emoji fallbacks) */
  if (nameplate === 'deadpool' || nameplate === 'wolverine') {
    const isWolv = nameplate === 'wolverine';
    return (
      <svg viewBox="0 0 40 32" className="w-9 h-7 shrink-0 z-10 anim-float">
        {isWolv ? (
          <>
            <path d="M10 26 L18 5 M19 27 L25 4 M28 26 L33 6" stroke="#facc15" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M10 26 L18 5 M19 27 L25 4 M28 26 L33 6" stroke="#ffffff" strokeWidth="1.1" strokeLinecap="round" />
          </>
        ) : (
          <>
            <line x1="8" y1="5" x2="32" y2="27" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <line x1="32" y1="5" x2="8" y2="27" stroke="#e2e8f0" strokeWidth="3" strokeLinecap="round" />
            <circle cx="20" cy="16" r="7" fill="#dc2626" stroke="#09090b" strokeWidth="1.5" />
            <ellipse cx="17.5" cy="15.5" rx="1.6" ry="2.2" fill="#ffffff" />
            <ellipse cx="22.5" cy="15.5" rx="1.6" ry="2.2" fill="#ffffff" />
          </>
        )}
      </svg>
    );
  }

  if (nameplate === 'dbd' || nameplate === 'marcas-aranazos' || nameplate === 'red-sangre') {
    const tone = nameplate === 'red-sangre' ? '#ef4444' : '#f97316';
    return (
      <svg viewBox="0 0 40 32" className="w-9 h-7 shrink-0 z-10 anim-ember">
        <path d="M8 25 Q18 14 34 6" stroke={tone} strokeWidth="3" strokeLinecap="round" fill="none" />
        <path d="M12 28 Q21 18 35 12" stroke="#fca5a5" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        <path d="M18 29 Q25 22 36 18" stroke={tone} strokeWidth="2" strokeLinecap="round" fill="none" />
      </svg>
    );
  }

  if (nameplate === 'conejito-fresero') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-float">
        <ellipse cx="14" cy="10" rx="3.2" ry="7.5" fill="#fdf2f8" stroke="#ec4899" strokeWidth="1.3" transform="rotate(-10 14 10)" />
        <ellipse cx="22" cy="10" rx="3.2" ry="7.5" fill="#fdf2f8" stroke="#ec4899" strokeWidth="1.3" transform="rotate(10 22 10)" />
        <circle cx="18" cy="20" r="8" fill="#fdf2f8" stroke="#ec4899" strokeWidth="1.4" />
        <circle cx="15" cy="19" r="1.3" fill="#be185d" />
        <circle cx="21" cy="19" r="1.3" fill="#be185d" />
        <path d="M16.5 22 Q18 23.8 19.5 22" stroke="#f43f5e" strokeWidth="1.3" fill="none" strokeLinecap="round" />
      </svg>
    );
  }

  if (nameplate === 'el-mismo-pato') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-float">
        <circle cx="18" cy="16" r="9" fill="#ffffff" stroke="#38bdf8" strokeWidth="1.4" />
        <path d="M24 16 Q32 16 31 19 Q27 21 23 19 Z" fill="#fb923c" />
        <circle cx="21" cy="14" r="1.4" fill="#0f172a" />
      </svg>
    );
  }

  if (nameplate === 'gojo' || nameplate === 'sukuna' || nameplate === 'yuji') {
    const c1 = nameplate === 'gojo' ? '#38bdf8' : nameplate === 'sukuna' ? '#ef4444' : '#fb7185';
    const c2 = nameplate === 'gojo' ? '#a855f7' : '#f97316';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-holo-glow">
        <circle cx="14" cy="16" r="7" fill="none" stroke={c1} strokeWidth="2.4" />
        <circle cx="22" cy="16" r="7" fill="none" stroke={c2} strokeWidth="2.4" />
        <circle cx="18" cy="16" r="2.2" fill="#ffffff" />
      </svg>
    );
  }

  if (nameplate === 'observador' || nameplate === 'almas' || nameplate === 'luna-oscura' || nameplate === 'lobo') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-ghost">
        <path d="M22 6 A10 10 0 1 0 28 24 A8 8 0 1 1 22 6 Z" fill="#f4f4f5" />
        <circle cx="25" cy="12" r="1.5" fill="#ffffff" />
      </svg>
    );
  }

  if (nameplate === 'rama' || nameplate === 'sakura' || nameplate === 'flores-luna' || nameplate === 'jardin-secreto') {
    const petal = nameplate === 'flores-luna' ? '#fef08a' : nameplate === 'jardin-secreto' ? '#4ade80' : '#f9a8d4';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-sway">
        <circle cx="18" cy="11" r="4" fill={petal} />
        <circle cx="13" cy="16" r="4" fill={petal} />
        <circle cx="23" cy="16" r="4" fill={petal} />
        <circle cx="16" cy="21" r="4" fill={petal} />
        <circle cx="20" cy="21" r="4" fill={petal} />
        <circle cx="18" cy="16" r="2.6" fill="#fde047" />
      </svg>
    );
  }

  if (nameplate === 'uchiha-sharingan' || nameplate === 'obito-kamui') {
    const tone = nameplate === 'obito-kamui' ? '#f97316' : '#ef4444';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-spin-slow">
        <circle cx="18" cy="16" r="10" fill={tone} stroke="#09090b" strokeWidth="1.6" />
        <circle cx="18" cy="16" r="5.5" fill="none" stroke="#09090b" strokeWidth="1.1" />
        <circle cx="18" cy="16" r="2.2" fill="#09090b" />
        <circle cx="18" cy="10.5" r="1.4" fill="#09090b" />
        <circle cx="13.2" cy="18.8" r="1.4" fill="#09090b" />
        <circle cx="22.8" cy="18.8" r="1.4" fill="#09090b" />
      </svg>
    );
  }

  if (nameplate === 'rinnegan' || nameplate === 'madara-susanoo') {
    const tone = nameplate === 'rinnegan' ? '#c084fc' : '#6366f1';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-holo-glow">
        <circle cx="18" cy="16" r="10" fill={tone} stroke="#09090b" strokeWidth="1.5" />
        <circle cx="18" cy="16" r="6.5" fill="none" stroke="#3b0764" strokeWidth="1.2" />
        <circle cx="18" cy="16" r="3" fill="#09090b" />
      </svg>
    );
  }

  if (nameplate === 'kurama' || nameplate === 'naruto-sabio') {
    const tone = nameplate === 'naruto-sabio' ? '#fbbf24' : '#f97316';
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-ember">
        <circle cx="18" cy="16" r="9.5" fill="none" stroke={tone} strokeWidth="2.4" />
        <path d="M12 10 Q18 3 24 10" stroke="#fef08a" strokeWidth="2" fill="none" strokeLinecap="round" />
        <circle cx="18" cy="16" r="3" fill="#fef08a" />
      </svg>
    );
  }

  if (nameplate === 'boruto-karma') {
    return (
      <svg viewBox="0 0 36 32" className="w-8 h-7 shrink-0 z-10 anim-holo-glow">
        <polygon points="18,6 28,16 18,26 8,16" fill="#09090b" stroke="#22d3ee" strokeWidth="2" />
        <circle cx="18" cy="16" r="2.8" fill="#bae6fd" />
      </svg>
    );
  }

  if (nameplate === 'no-te-quito-ojo') {
    return (
      <svg viewBox="0 0 40 32" className="w-9 h-7 shrink-0 z-10 anim-eye-blink">
        <ellipse cx="20" cy="16" rx="14" ry="8" fill="#ffffff" stroke="#09090b" strokeWidth="1.8" />
        <circle cx="20" cy="16" r="4.8" fill="#09090b" />
        <circle cx="18.5" cy="14.5" r="1.5" fill="#ffffff" />
      </svg>
    );
  }

  if (nameplate === 'rabia-bunny') {
    return (
      <svg viewBox="0 0 40 32" className="w-9 h-7 shrink-0 z-10 anim-float">
        <ellipse cx="14" cy="9" rx="3" ry="7" fill="#18181b" stroke="#f4f4f5" strokeWidth="1.2" transform="rotate(-10 14 9)" />
        <ellipse cx="26" cy="9" rx="3" ry="7" fill="#18181b" stroke="#f4f4f5" strokeWidth="1.2" transform="rotate(10 26 9)" />
        <circle cx="20" cy="20" r="8" fill="#18181b" stroke="#f4f4f5" strokeWidth="1.4" />
        <circle cx="17" cy="19" r="1.6" fill="#ffffff" />
        <circle cx="23" cy="19" r="1.6" fill="#ffffff" />
      </svg>
    );
  }

  if (nameplate === 'garras-abisales') {
    return (
      <svg viewBox="0 0 40 32" className="w-9 h-7 shrink-0 z-10 anim-ghost">
        <path d="M8 22 Q11 8 20 14 Q29 8 32 22 Q24 27 20 29 Q16 27 8 22 Z" fill="none" stroke="#f4f4f5" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M12 10 L16 18 M28 10 L24 18" stroke="#e4e4e7" strokeWidth="1.8" strokeLinecap="round" />
      </svg>
    );
  }

  if (nameplate === 'angel-caido') {
    return (
      <svg viewBox="0 0 40 32" className="w-9 h-7 shrink-0 z-10 anim-float">
        <path d="M18 24 Q6 14 6 4 Q14 8 18 16 Z" fill="#c4b5fd" stroke="#1e1b4b" strokeWidth="1.2" />
        <path d="M22 24 Q34 14 34 4 Q26 8 22 16 Z" fill="#c4b5fd" stroke="#1e1b4b" strokeWidth="1.2" />
        <circle cx="20" cy="18" r="2.4" fill="#ffffff" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 32 32" className="w-7 h-7 shrink-0 z-10 anim-twinkle">
      <path d="M16 4 L18.5 12.5 L27 15 L18.5 17.5 L16 26 L13.5 17.5 L5 15 L13.5 12.5 Z" fill="#ffffff" opacity="0.88" />
    </svg>
  );
};

export const PROFILE_EFFECT_META: Record<
  Exclude<ProfileEffectId, 'none'>,
  {
    title: string;
    primary: string;
    secondary: string;
    artUrl?: string;
    particles: 'sparks' | 'slashes' | 'embers' | 'petals' | 'lightning' | 'horror' | 'cyber' | 'shadow';
  }
> = {
  gojo: {
    title: 'VACÍO PÚRPURA',
    primary: '#38bdf8',
    secondary: '#a855f7',
    artUrl: GENERATED_ASSETS.shopGojoArt,
    particles: 'lightning',
  },
  sukuna: {
    title: 'SANTUARIO MALÉVOLO',
    primary: '#f97316',
    secondary: '#ef4444',
    artUrl: GENERATED_ASSETS.shopSukunaArt,
    particles: 'slashes',
  },
  yuji: {
    title: 'DESTELLO NEGRO',
    primary: '#fb7185',
    secondary: '#dc2626',
    artUrl: GENERATED_ASSETS.shopYujiArt,
    particles: 'lightning',
  },
  cerbero: {
    title: 'CERBERO',
    primary: '#ec4899',
    secondary: '#a855f7',
    artUrl: GENERATED_ASSETS.shopCerberoArt,
    particles: 'embers',
  },
  pesadilla: {
    title: 'HORA DE PESADILLA',
    primary: '#e4e4e7',
    secondary: '#52525b',
    artUrl: GENERATED_ASSETS.shopPesadillaArt,
    particles: 'horror',
  },
  jugar: {
    title: 'VAMOS A JUGAR',
    primary: '#f4f4f5',
    secondary: '#71717a',
    artUrl: GENERATED_ASSETS.shopVamosAJugar,
    particles: 'horror',
  },
  observador: {
    title: 'OBSERVADOR',
    primary: '#ffffff',
    secondary: '#52525b',
    artUrl: GENERATED_ASSETS.shopObserverEyes,
    particles: 'horror',
  },
  almas: {
    title: 'ALMAS ATRAPADAS',
    primary: '#e4e4e7',
    secondary: '#71717a',
    artUrl: GENERATED_ASSETS.shopTrappedSouls,
    particles: 'horror',
  },
  'hombre-polilla': {
    title: 'HOMBRE POLILLA',
    primary: '#ef4444',
    secondary: '#94a3b8',
    artUrl: GENERATED_ASSETS.shopMothmanArt,
    particles: 'horror',
  },
  'flores-luna': {
    title: 'FLORES DE LUNA',
    primary: '#fef08a',
    secondary: '#4ade80',
    artUrl: GENERATED_ASSETS.shopMoonflowersArt,
    particles: 'petals',
  },
  'diablo-jersey': {
    title: 'DIABLO DE JERSEY',
    primary: '#94a3b8',
    secondary: '#38bdf8',
    artUrl: GENERATED_ASSETS.shopJerseyDevilArt,
    particles: 'horror',
  },
  llorona: {
    title: 'LA LLORONA',
    primary: '#2dd4bf',
    secondary: '#99f6e4',
    artUrl: GENERATED_ASSETS.shopLloronaArt,
    particles: 'sparks',
  },
  jackalope: {
    title: 'JACKALOPE',
    primary: '#bef264',
    secondary: '#fde047',
    artUrl: GENERATED_ASSETS.shopMoonflowersArt,
    particles: 'petals',
  },
  gancho: {
    title: 'GANCHO DEL ENTE',
    primary: '#f97316',
    secondary: '#dc2626',
    artUrl: GENERATED_ASSETS.shopDbdHookArt,
    particles: 'embers',
  },
  'cuervos-luna': {
    title: 'CUERVOS DE LUNA OSCURA',
    primary: '#e2e8f0',
    secondary: '#475569',
    artUrl: GENERATED_ASSETS.shopLoboLuna,
    particles: 'horror',
  },
  'red-sangre': {
    title: 'RED DE SANGRE',
    primary: '#ef4444',
    secondary: '#991b1b',
    artUrl: GENERATED_ASSETS.shopDbdBloodwebArt,
    particles: 'embers',
  },
  'el-ente': {
    title: 'EL ENTE',
    primary: '#fb923c',
    secondary: '#dc2626',
    artUrl: GENERATED_ASSETS.shopDbdHookArt,
    particles: 'embers',
  },
  boveda: {
    title: 'MÁS ALLÁ DE LA CÁMARA',
    primary: '#f97316',
    secondary: '#38bdf8',
    artUrl: GENERATED_ASSETS.shopBannerBorderlands,
    particles: 'lightning',
  },
  saqueo: {
    title: 'SAQUEO ARCOÍRIS',
    primary: '#facc15',
    secondary: '#ec4899',
    artUrl: GENERATED_ASSETS.shopCromaArt,
    particles: 'sparks',
  },
  trebol: {
    title: 'TRÉBOL DE LA SUERTE',
    primary: '#4ade80',
    secondary: '#fde047',
    artUrl: GENERATED_ASSETS.shopLofiPlants,
    particles: 'petals',
  },
  'jardin-secreto': {
    title: 'JARDÍN SECRETO',
    primary: '#2dd4bf',
    secondary: '#86efac',
    artUrl: GENERATED_ASSETS.shopBannerSecretGarden,
    particles: 'petals',
  },
  'luna-mistica': {
    title: 'LUNA MÍSTICA',
    primary: '#60a5fa',
    secondary: '#c084fc',
    artUrl: GENERATED_ASSETS.shopCelestialMoonArt,
    particles: 'sparks',
  },
  adorable: {
    title: 'ADORABLE',
    primary: '#f472b6',
    secondary: '#c084fc',
    artUrl: GENERATED_ASSETS.shopBannerRawrXd,
    particles: 'sparks',
  },
  'scene-xd': {
    title: 'SCENE RAWR XD',
    primary: '#a3e635',
    secondary: '#ec4899',
    artUrl: GENERATED_ASSETS.shopRawrSceneArt,
    particles: 'lightning',
  },
  grabado: {
    title: 'GRABADO JAPONÉS',
    primary: '#f472b6',
    secondary: '#dc2626',
    artUrl: GENERATED_ASSETS.shopGrabadoJapones,
    particles: 'petals',
  },
  lobo: {
    title: 'LOBO Y LUNA',
    primary: '#c084fc',
    secondary: '#fef08a',
    artUrl: GENERATED_ASSETS.shopLoboLuna,
    particles: 'sparks',
  },
  miyabi: {
    title: 'HOSHIMI MIYABI',
    primary: '#38bdf8',
    secondary: '#ef4444',
    artUrl: GENERATED_ASSETS.shopMiyabiArt,
    particles: 'slashes',
  },
  ellen: {
    title: 'ELLEN JOE',
    primary: '#38bdf8',
    secondary: '#f43f5e',
    artUrl: GENERATED_ASSETS.shopEllenArt,
    particles: 'slashes',
  },
  burnice: {
    title: 'BURNICE',
    primary: '#fb923c',
    secondary: '#fde047',
    artUrl: GENERATED_ASSETS.shopBurniceArt,
    particles: 'embers',
  },
  deadpool: {
    title: 'DEADPOOL & WOLVERINE',
    primary: '#ef4444',
    secondary: '#facc15',
    artUrl: GENERATED_ASSETS.deadpoolBanner,
    particles: 'slashes',
  },
  dbd: {
    title: 'LA ENTIDAD',
    primary: '#dc2626',
    secondary: '#f97316',
    artUrl: GENERATED_ASSETS.dbdBanner,
    particles: 'embers',
  },
  sparks: {
    title: 'CHISPAS NEÓN',
    primary: '#38bdf8',
    secondary: '#fde047',
    particles: 'sparks',
  },
  cyber: {
    title: 'LLUVIA CIBERNÉTICA',
    primary: '#22d3ee',
    secondary: '#818cf8',
    particles: 'cyber',
  },
  crimson: {
    title: 'AURA CARMESÍ',
    primary: '#ef4444',
    secondary: '#fb7185',
    particles: 'embers',
  },
  kurama: {
    title: 'CHAKRA DE KURAMA',
    primary: '#f97316',
    secondary: '#fbbf24',
    artUrl: GENERATED_ASSETS.narutoKuramaArt,
    particles: 'embers',
  },
  'tsukuyomi-sharingan': {
    title: 'TSUKUYOMI INFINITO',
    primary: '#dc2626',
    secondary: '#09090b',
    artUrl: GENERATED_ASSETS.narutoDoujutsuArt,
    particles: 'horror',
  },
  'rinnegan-chibaku': {
    title: 'CHIBAKU TENSEI',
    primary: '#a855f7',
    secondary: '#c084fc',
    artUrl: GENERATED_ASSETS.narutoDoujutsuArt,
    particles: 'sparks',
  },
  'kamui-vortex': {
    title: 'VÓRTICE KAMUI',
    primary: '#f97316',
    secondary: '#ef4444',
    artUrl: GENERATED_ASSETS.narutoMadaraObitoArt,
    particles: 'slashes',
  },
  'susanoo-madara': {
    title: 'SUSANOO PERFECTO',
    primary: '#6366f1',
    secondary: '#ef4444',
    artUrl: GENERATED_ASSETS.narutoMadaraObitoArt,
    particles: 'slashes',
  },
  'chidori-sasuke': {
    title: 'CHIDORI KIRIN',
    primary: '#38bdf8',
    secondary: '#818cf8',
    artUrl: GENERATED_ASSETS.narutoSasukeBorutoArt,
    particles: 'lightning',
  },
  'baryon-mode': {
    title: 'MODO BARIÓN',
    primary: '#ef4444',
    secondary: '#f59e0b',
    artUrl: GENERATED_ASSETS.narutoKuramaArt,
    particles: 'embers',
  },
  'karma-boruto': {
    title: 'SELLO KARMA',
    primary: '#22d3ee',
    secondary: '#6366f1',
    artUrl: GENERATED_ASSETS.narutoSasukeBorutoArt,
    particles: 'cyber',
  },
  'rabia-bunny': {
    title: 'DARK MODE FRIDAY',
    primary: '#f4f4f5',
    secondary: '#18181b',
    artUrl: GENERATED_ASSETS.shopPesadillaArt,
    particles: 'horror',
  },
  'garras-abisales': {
    title: 'NO ME SUELTES',
    primary: '#e4e4e7',
    secondary: '#3f3f46',
    artUrl: GENERATED_ASSETS.shopTrappedSouls,
    particles: 'horror',
  },
  'nunca-mas': {
    title: 'NUNCA MÁS',
    primary: '#a78bfa',
    secondary: '#e4e4e7',
    artUrl: GENERATED_ASSETS.shopLoboLuna,
    particles: 'horror',
  },
  'vortice-sombra': {
    title: 'VÓRTICE DE SOMBRA',
    primary: '#9333ea',
    secondary: '#3b0764',
    artUrl: '/assets/frames/frame_shadow_vortex.png',
    particles: 'shadow',
  },
};

export const ProfileEffectAnimationOverlay: React.FC<{
  effect?: ProfileEffectId;
  playKey?: number | string;
  className?: string;
  fullscreen?: boolean;
}> = ({ effect, playKey = 0, className = '', fullscreen = false }) => {
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!effect || effect === 'none') {
      setPlaying(false);
      return;
    }
    setPlaying(true);
    const timer = setTimeout(() => {
      setPlaying(false);
    }, 3550);
    return () => clearTimeout(timer);
  }, [effect, playKey]);

  if (!effect || effect === 'none') return null;
  const meta = PROFILE_EFFECT_META[effect];
  if (!meta) return null;

  const particlesList = fullscreen
    ? [
        { left: '14%', top: '18%', size: 22, delay: 0.05, rot: 12 },
        { left: '28%', top: '68%', size: 24, delay: 0.18, rot: -18 },
        { left: '44%', top: '24%', size: 20, delay: 0.12, rot: 25 },
        { left: '62%', top: '16%', size: 26, delay: 0.0, rot: 14 },
        { left: '78%', top: '34%', size: 28, delay: 0.15, rot: -22 },
        { left: '88%', top: '22%', size: 22, delay: 0.3, rot: 35 },
        { left: '54%', top: '52%', size: 24, delay: 0.4, rot: -15 },
        { left: '72%', top: '68%', size: 26, delay: 0.2, rot: 28 },
        { left: '91%', top: '58%', size: 21, delay: 0.45, rot: -30 },
        { left: '18%', top: '42%', size: 23, delay: 0.28, rot: 18 },
        { left: '36%', top: '82%', size: 20, delay: 0.36, rot: -24 },
        { left: '84%', top: '80%', size: 24, delay: 0.25, rot: 20 },
      ]
    : [
        { left: '62%', top: '18%', size: 13, delay: 0, rot: 14 },
        { left: '78%', top: '34%', size: 15, delay: 0.15, rot: -22 },
        { left: '88%', top: '22%', size: 11, delay: 0.3, rot: 35 },
        { left: '54%', top: '44%', size: 12, delay: 0.45, rot: -15 },
        { left: '72%', top: '56%', size: 14, delay: 0.2, rot: 28 },
        { left: '91%', top: '48%', size: 11, delay: 0.5, rot: -30 },
        { left: '44%', top: '24%', size: 10, delay: 0.35, rot: 10 },
      ];

  const overlayContent = (
    <AnimatePresence>
      {playing && (
        <motion.div
          key={`${effect}-${playKey}`}
          initial={{ opacity: 0, scale: fullscreen ? 1.02 : 0.96 }}
          animate={{
            opacity: [0, 1, 1, 0],
            scale: fullscreen ? [1.02, 1, 1.01, 1.03] : [0.96, 1, 1.01, 1.04],
          }}
          exit={{ opacity: 0 }}
          transition={{
            duration: 3.45,
            times: [0, 0.13, 0.74, 1],
            ease: 'easeInOut',
          }}
          className={
            fullscreen
              ? `fixed inset-0 pointer-events-none overflow-hidden z-[120] ${className}`
              : `absolute inset-0 pointer-events-none overflow-hidden z-20 ${className}`
          }
        >
          {/* Ambient theme radial glow */}
          <div
            className="absolute inset-0"
            style={{
              background: fullscreen
                ? `radial-gradient(circle at 50% 42%, ${meta.primary}62 0%, ${meta.secondary}3c 44%, rgba(6,7,11,0.35) 100%)`
                : `radial-gradient(circle at 76% 24%, ${meta.primary}48 0%, ${meta.secondary}26 42%, transparent 78%)`,
            }}
          />

          {/* Studio artwork entrance sweep */}
          {meta.artUrl && (
            <motion.img
              src={meta.artUrl}
              alt=""
              referrerPolicy="no-referrer"
              initial={{ x: fullscreen ? 40 : 26, scale: 1.08, opacity: 0 }}
              animate={{
                x: fullscreen ? [40, 0, -10] : [26, 0, -6],
                scale: [1.08, 1.02, 1.06],
                opacity: fullscreen ? [0, 0.85, 0.7] : [0, 0.88, 0.78],
              }}
              transition={{ duration: 2.6, ease: 'easeOut' }}
              className="absolute inset-0 w-full h-full object-cover object-center mix-blend-screen"
              style={{
                maskImage: fullscreen
                  ? 'radial-gradient(ellipse 92% 90% at 50% 46%, black 28%, rgba(0,0,0,0.55) 68%, transparent 96%)'
                  : 'radial-gradient(ellipse 80% 85% at 78% 35%, black 22%, rgba(0,0,0,0.45) 58%, transparent 88%)',
                WebkitMaskImage: fullscreen
                  ? 'radial-gradient(ellipse 92% 90% at 50% 46%, black 28%, rgba(0,0,0,0.55) 68%, transparent 96%)'
                  : 'radial-gradient(ellipse 80% 85% at 78% 35%, black 22%, rgba(0,0,0,0.45) 58%, transparent 88%)',
              }}
            />
          )}

          {/* Diagonal energy slash / beam flash on entry */}
          <motion.div
            initial={{ x: '-120%', opacity: 0 }}
            animate={{ x: ['-120%', '135%'], opacity: [0, 0.85, 0] }}
            transition={{ duration: 1.15, ease: 'easeOut' }}
            className="absolute inset-y-0 w-1/2 -skew-x-12"
            style={{
              background: `linear-gradient(90deg, transparent, ${meta.primary}55, #ffffff70, ${meta.secondary}45, transparent)`,
            }}
          />

          {/* Kinetic particle system matching effect style */}
          {meta.particles === 'slashes' && (
            <svg
              viewBox="0 0 400 260"
              preserveAspectRatio={fullscreen ? 'none' : 'xMidYMid meet'}
              className="absolute inset-0 w-full h-full"
            >
              <motion.path
                d="M 40 210 Q 190 105 390 25"
                fill="none"
                stroke={meta.primary}
                strokeWidth="6"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.5, times: [0, 0.35, 1] }}
              />
              <motion.path
                d="M 85 240 Q 245 140 395 75"
                fill="none"
                stroke="#ffffff"
                strokeWidth="3"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0] }}
                transition={{ duration: 1.5, delay: 0.14, times: [0, 0.35, 1] }}
              />
              <motion.path
                d="M 10 130 Q 180 45 360 12"
                fill="none"
                stroke={meta.secondary}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.9, 0] }}
                transition={{ duration: 1.4, delay: 0.25, times: [0, 0.35, 1] }}
              />
            </svg>
          )}

          {meta.particles === 'lightning' && (
            <svg
              viewBox="0 0 400 260"
              preserveAspectRatio={fullscreen ? 'none' : 'xMidYMid meet'}
              className="absolute inset-0 w-full h-full"
            >
              <motion.path
                d="M 290 8 L 255 72 L 288 86 L 235 162"
                fill="none"
                stroke={meta.primary}
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 1, 0] }}
                transition={{ duration: 1.2, repeat: 1, repeatDelay: 0.25 }}
              />
              <motion.path
                d="M 140 16 L 105 92 L 136 108 L 86 214"
                fill="none"
                stroke={meta.secondary}
                strokeWidth="4"
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ pathLength: [0, 1, 1], opacity: [0, 0.95, 0] }}
                transition={{ duration: 1.15, delay: 0.18, repeat: 1, repeatDelay: 0.25 }}
              />
              <motion.circle
                cx={fullscreen ? '200' : '315'}
                cy={fullscreen ? '120' : '70'}
                r={fullscreen ? '38' : '26'}
                fill={meta.primary}
                initial={{ scale: 0.4, opacity: 0.7 }}
                animate={{ scale: [0.4, 1.5, 2.2], opacity: [0.7, 0.35, 0] }}
                transition={{ duration: 1.4, repeat: 1 }}
              />
            </svg>
          )}

          {meta.particles === 'shadow' && (
            <>
              <motion.div
                initial={{ rotate: 0, scale: 0.72, opacity: 0 }}
                animate={{
                  rotate: [0, 180, 360],
                  scale: [0.72, 1.14, 1.24],
                  opacity: [0, 0.9, 0],
                }}
                transition={{ duration: 3.1, ease: 'easeInOut' }}
                className="absolute inset-0 flex items-center justify-center pointer-events-none"
              >
                <svg
                  viewBox="0 0 260 260"
                  className={fullscreen ? 'w-[420px] h-[420px]' : 'w-56 h-56'}
                >
                  <defs>
                    <radialGradient id="shadowVoidCore" cx="50%" cy="50%" r="50%">
                      <stop offset="0%" stopColor="#090314" stopOpacity="0.9" />
                      <stop offset="55%" stopColor="#581c87" stopOpacity="0.55" />
                      <stop offset="100%" stopColor="#9333ea" stopOpacity="0" />
                    </radialGradient>
                  </defs>
                  <circle cx="130" cy="130" r="112" fill="url(#shadowVoidCore)" />
                  <path
                    d="M130 22 C188 22 238 72 238 130 C215 92 178 68 130 68 Z"
                    fill="#7e22ce"
                    opacity="0.72"
                  />
                  <path
                    d="M238 130 C238 188 188 238 130 238 C168 215 192 178 192 130 Z"
                    fill="#3b0764"
                    opacity="0.82"
                  />
                  <path
                    d="M130 238 C72 238 22 188 22 130 C45 168 82 192 130 192 Z"
                    fill="#9333ea"
                    opacity="0.68"
                  />
                  <path
                    d="M22 130 C22 72 72 22 130 22 C92 45 68 82 68 130 Z"
                    fill="#1e0536"
                    opacity="0.85"
                  />
                </svg>
              </motion.div>

              <div className="absolute inset-0 pointer-events-none">
                {particlesList.map((dot, idx) => {
                  const tone = idx % 2 === 0 ? '#a855f7' : '#3b0764';
                  return (
                    <motion.div
                      key={idx}
                      initial={{ opacity: 0, y: 20, scale: 0.45 }}
                      animate={{
                        opacity: [0, 0.95, 0.75, 0],
                        y: [20, -28, -72],
                        x: [0, idx % 2 === 0 ? -14 : 14, 0],
                        scale: [0.45, 1.3, 0.65],
                        rotate: [0, 120, 240],
                      }}
                      transition={{ duration: 2.5, delay: dot.delay, ease: 'easeOut' }}
                      className="absolute"
                      style={{ left: dot.left, top: dot.top }}
                    >
                      <svg width={dot.size + 4} height={dot.size + 4} viewBox="0 0 24 24">
                        <path
                          d="M12 2 C17 7 21 12 16 19 C11 23 5 18 7 12 C8 8 10 5 12 2 Z"
                          fill={tone}
                        />
                        <circle cx="12" cy="12" r="2.5" fill="#e9d5ff" opacity="0.85" />
                      </svg>
                    </motion.div>
                  );
                })}
              </div>
            </>
          )}

          {(meta.particles === 'embers' ||
            meta.particles === 'sparks' ||
            meta.particles === 'petals' ||
            meta.particles === 'cyber' ||
            meta.particles === 'horror') && (
            <div className="absolute inset-0 pointer-events-none">
              {particlesList.map((dot, idx) => {
                const tone = idx % 2 === 0 ? meta.primary : meta.secondary;
                return (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 16, scale: 0.4, rotate: dot.rot }}
                    animate={{
                      opacity: [0, 1, 0.9, 0],
                      y: meta.particles === 'petals' ? [0, 48, 96] : [22, -24, -64],
                      x: meta.particles === 'petals' ? [0, -18, -36] : [0, 8, -6],
                      scale: [0.4, 1.2, 0.72],
                      rotate:
                        meta.particles === 'petals'
                          ? [dot.rot, dot.rot + 45, dot.rot + 95]
                          : [0, 15, 0],
                    }}
                    transition={{ duration: 2.45, delay: dot.delay, ease: 'easeOut' }}
                    className="absolute"
                    style={{
                      left: dot.left,
                      top: dot.top,
                      filter: `drop-shadow(0 0 10px ${tone})`,
                    }}
                  >
                    {meta.particles === 'petals' ? (
                      <svg width={dot.size} height={dot.size} viewBox="0 0 20 20">
                        <path d="M10 1 C15 5 17 13 10 19 C3 13 5 5 10 1 Z" fill={tone} />
                      </svg>
                    ) : meta.particles === 'sparks' ? (
                      <svg width={dot.size} height={dot.size} viewBox="0 0 20 20">
                        <path
                          d="M10 0 L12.5 7.5 L20 10 L12.5 12.5 L10 20 L7.5 12.5 L0 10 L7.5 7.5 Z"
                          fill={tone}
                        />
                      </svg>
                    ) : meta.particles === 'horror' ? (
                      <svg width={dot.size + 4} height={dot.size} viewBox="0 0 24 16">
                        <ellipse
                          cx="12"
                          cy="8"
                          rx="10"
                          ry="5"
                          fill="#ffffff"
                          stroke="#09090b"
                          strokeWidth="1.2"
                        />
                        <circle cx="12" cy="8" r="2.8" fill="#09090b" />
                      </svg>
                    ) : meta.particles === 'cyber' ? (
                      <span
                        className="block rounded-full"
                        style={{
                          width: fullscreen ? 3.5 : 2.5,
                          height: dot.size * 1.9,
                          background: `linear-gradient(180deg, #ffffff, ${tone}, transparent)`,
                        }}
                      />
                    ) : (
                      <svg width={dot.size} height={dot.size + 4} viewBox="0 0 16 20">
                        <path d="M8 1 Q14 9 8 19 Q2 9 8 1 Z" fill={tone} />
                        <circle cx="8" cy="12" r="2.2" fill="#ffffff" />
                      </svg>
                    )}
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Stylized Effect Title Signature */}
          <motion.div
            initial={{ opacity: 0, x: 18 }}
            animate={{ opacity: [0, 0.95, 0.9, 0], x: [18, 0, -4, -10] }}
            transition={{ duration: 2.8, times: [0, 0.16, 0.72, 1], ease: 'easeOut' }}
            className={
              fullscreen
                ? 'absolute top-12 inset-x-6 z-10 text-center'
                : 'absolute top-3.5 right-4 z-10 text-right'
            }
          >
            <span
              className={
                fullscreen
                  ? 'inline-block font-display font-black text-2xl sm:text-4xl tracking-widest uppercase drop-shadow-[0_4px_18px_rgba(0,0,0,0.95)]'
                  : 'inline-block font-display font-black text-base sm:text-xl tracking-wider uppercase drop-shadow-[0_2px_12px_rgba(0,0,0,0.95)]'
              }
              style={{
                color: '#ffffff',
                textShadow: `0 0 22px ${meta.primary}, 0 3px 10px rgba(0,0,0,0.95)`,
              }}
            >
              {meta.title}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  if (fullscreen && typeof document !== 'undefined') {
    return createPortal(overlayContent, document.body);
  }
  return overlayContent;
};

export const WumpusNitroFly: React.FC = () => (
  <svg viewBox="0 0 140 120" className="w-28 h-24 shrink-0 anim-float" aria-hidden="true">
    <path d="M12 36 Q26 24 44 34 Q58 24 70 36 Z" fill="#a855f7" opacity="0.35" />
    <path d="M62 85 Q76 74 96 84 Q108 75 120 86 Z" fill="#a855f7" opacity="0.3" />
    <path d="M84 44 L126 16 L112 44 L132 48 L96 62 Z" fill="#e2e8f0" />
    <path d="M84 48 L118 28 L108 46 Z" fill="#cbd5e1" />
    <ellipse cx="66" cy="64" rx="22" ry="26" fill="#7c93e6" />
    <path d="M46 46 Q66 26 86 46 L86 58 Q66 64 46 58 Z" fill="#ffffff" />
    <rect x="44" y="42" width="32" height="16" rx="8" fill="#1e293b" />
    <circle cx="54" cy="50" r="2.5" fill="#38bdf8" />
    <circle cx="67" cy="50" r="2.5" fill="#38bdf8" />
    <ellipse cx="52" cy="62" rx="11" ry="8" fill="#a5b4fc" />
    <circle cx="48" cy="62" r="2" fill="#4338ca" />
    <circle cx="55" cy="62" r="2" fill="#4338ca" />
    <path d="M84 68 L108 82 L88 86 Z" fill="#fb923c" />
  </svg>
);

export const WumpusScooter: React.FC = () => (
  <svg viewBox="0 0 140 120" className="w-28 h-24 shrink-0 anim-float" aria-hidden="true">
    <path d="M18 32 Q36 22 52 34 Z" fill="#1d4ed8" opacity="0.35" />
    <circle cx="48" cy="94" r="14" fill="#1e293b" stroke="#94a3b8" strokeWidth="4" />
    <circle cx="94" cy="94" r="12" fill="#1e293b" stroke="#94a3b8" strokeWidth="4" />
    <path d="M44 74 Q68 68 88 88 L46 88 Z" fill="#f97316" />
    <line x1="56" y1="42" x2="48" y2="80" stroke="#e2e8f0" strokeWidth="5" strokeLinecap="round" />
    <ellipse cx="76" cy="58" rx="18" ry="20" fill="#7c93e6" />
    <path d="M58 44 Q76 24 94 44 Z" fill="#f8fafc" />
    <ellipse cx="64" cy="52" rx="10" ry="7" fill="#a5b4fc" />
    <circle cx="60" cy="52" r="1.8" fill="#4338ca" />
    <circle cx="67" cy="52" r="1.8" fill="#4338ca" />
    <line x1="102" y1="62" x2="102" y2="88" stroke="#e2e8f0" strokeWidth="2.5" />
    <polygon points="102,62 120,68 102,74" fill="#fb923c" />
  </svg>
);
