import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  BellRing,
  Film,
  Palette,
  Sliders,
  Sparkles,
  Sticker,
  X,
} from 'lucide-react';

interface AppUpdatesModalProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenShop?: () => void;
  onOpenSettings?: () => void;
}

const UPDATE_ITEMS = [
  {
    title: '7 Accesorios Animados de Perfil',
    desc: 'Se renovó toda la tienda con 7 accesorios animados exclusivos que brillan alrededor de tu avatar.',
    icon: Sparkles,
    accent: 'from-purple-500/25 to-fuchsia-500/15 border-purple-400/35 text-purple-200',
  },
  {
    title: '165 Stickers Animados + GIFs Virales',
    desc: 'Cada sticker tiene su propia animación independiente y punto indicador Nitro; GIFs organizados por categoría.',
    icon: Sticker,
    accent: 'from-pink-500/25 to-purple-500/15 border-pink-400/35 text-pink-200',
  },
  {
    title: 'Vídeos Reales con Duración Real',
    desc: 'Reproducción real en misiones y chats con duración automática del archivo MP4 y progreso en vivo.',
    icon: Film,
    accent: 'from-indigo-500/25 to-violet-500/15 border-indigo-400/35 text-indigo-200',
  },
  {
    title: 'Notificaciones por Canal y DM',
    desc: 'Configura Todas, Solo menciones o Nada por canal y recibe alertas instantáneas al recibir mensajes directos.',
    icon: BellRing,
    accent: 'from-violet-500/25 to-purple-600/15 border-violet-400/35 text-violet-200',
  },
  {
    title: 'Interfaz Simple & Tema Morado',
    desc: 'Activa el modo Interfaz simple en Ajustes para una vista más limpia y disfruta el nuevo tema morado principal.',
    icon: Sliders,
    accent: 'from-fuchsia-500/25 to-indigo-500/15 border-fuchsia-400/35 text-fuchsia-200',
  },
  {
    title: 'Insignias Personalizables',
    desc: 'Nuevos colores de fondo (Amarillo, Rojo, Azul, Morado con Rosa) e insignia de Bot renovada.',
    icon: Palette,
    accent: 'from-amber-500/20 to-rose-500/15 border-amber-400/35 text-amber-200',
  },
];

export const AppUpdatesModal: React.FC<AppUpdatesModalProps> = ({
  isOpen,
  onClose,
  onOpenShop,
  onOpenSettings,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[85] bg-black/80 backdrop-blur-sm flex items-end sm:items-center justify-center p-0 sm:p-4"
        >
          <motion.div
            initial={{ y: 40, opacity: 0, scale: 0.96 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: 30, opacity: 0, scale: 0.96 }}
            transition={{ type: 'spring', damping: 26, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#110b22] rounded-t-3xl sm:rounded-3xl border border-purple-400/35 shadow-[0_28px_72px_-12px_rgba(139,92,246,0.55)] overflow-hidden flex flex-col max-h-[92vh]"
          >
            {/* Hero Cover with Official Artwork & Floating Mascot */}
            <div className="relative h-48 sm:h-56 overflow-hidden shrink-0 bg-[#1a0f36]">
              <img
                src="/assets/aistudio/image_530e1a97_b1db7cfb.jpg"
                alt="Actualizaciones de la app"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#110b22] via-[#110b22]/55 to-black/30" />

              <button
                type="button"
                onClick={onClose}
                aria-label="Cerrar actualizaciones"
                className="absolute top-3.5 right-3.5 w-10 h-10 rounded-full bg-black/55 hover:bg-black/80 border border-white/20 flex items-center justify-center text-white cursor-pointer z-20"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between gap-3 z-10">
                <div className="space-y-1 min-w-0">
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-[0.18em] text-purple-200">
                    <Sparkles className="w-3.5 h-3.5 text-fuchsia-300" />
                    <span>Actualizaciones de la app</span>
                  </div>
                  <h2 className="spooky-update-title text-3xl sm:text-4xl leading-none">
                    Update!
                  </h2>
                  <p className="text-xs text-purple-100/85 font-medium">
                    Novedades, mascota oficial y mejoras visuales moradas
                  </p>
                </div>

                <img
                  src="/assets/mascot-cutout.png"
                  alt="Mascota oficial"
                  referrerPolicy="no-referrer"
                  className="w-24 h-24 sm:w-28 sm:h-28 object-contain shrink-0 drop-shadow-[0_12px_24px_rgba(168,85,247,0.75)] anim-astro-float select-none"
                />
              </div>
            </div>

            {/* Updates List */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {UPDATE_ITEMS.map((item) => {
                  const Icon = item.icon;
                  return (
                    <div
                      key={item.title}
                      className={`rounded-2xl bg-gradient-to-br ${item.accent} border p-3.5 space-y-1.5 shadow-md`}
                    >
                      <div className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-xl bg-black/35 border border-white/15 flex items-center justify-center shrink-0">
                          <Icon className="w-4 h-4" />
                        </div>
                        <h3 className="font-display font-bold text-sm text-white leading-tight">
                          {item.title}
                        </h3>
                      </div>
                      <p className="text-xs text-purple-100/80 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Footer Shortcuts */}
            <div className="p-4 border-t border-purple-400/15 bg-[#0d081a] flex items-center gap-2.5 shrink-0">
              {onOpenShop && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenShop();
                  }}
                  className="flex-1 h-11 rounded-full dc-btn-primary text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Ver los 7 Accesorios
                </button>
              )}
              {onOpenSettings && (
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenSettings();
                  }}
                  className="flex-1 h-11 rounded-full dc-btn-secondary text-xs sm:text-sm font-bold cursor-pointer"
                >
                  Abrir Ajustes
                </button>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
