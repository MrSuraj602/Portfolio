import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
const VideoModal = ({ open, onClose, videoId, title }) => {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    if (open) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKey);
    }
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);
  return <AnimatePresence>{open && <motion.div
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.25 }}
    onClick={onClose}
    className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-background/85 backdrop-blur-md"
  ><motion.div
    initial={{ opacity: 0, scale: 0.92, y: 20 }}
    animate={{ opacity: 1, scale: 1, y: 0 }}
    exit={{ opacity: 0, scale: 0.95, y: 10 }}
    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
    onClick={(e) => e.stopPropagation()}
    className="relative w-full max-w-5xl"
  ><div className="flex items-center justify-between mb-3"><p className="font-mono text-xs text-muted-foreground tracking-widest">
                NOW PLAYING — {title.toUpperCase()}</p><button
    onClick={onClose}
    className="p-2 border border-border hover:border-primary hover:text-primary transition-colors"
    aria-label="Close video"
  ><X size={16} /></button></div><div className="relative aspect-video bg-black border border-border overflow-hidden shadow-[0_30px_80px_-20px_rgba(0,0,0,0.6)]"><iframe
    className="absolute inset-0 w-full h-full"
    src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
    title={title}
    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
    allowFullScreen
  /></div></motion.div></motion.div>}</AnimatePresence>;
};
export {
  VideoModal
};
