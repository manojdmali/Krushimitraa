import React from 'react';
import { motion } from 'motion/react';

export interface FlyToCartItem {
  id: number;
  image: string;
  startX: number;
  startY: number;
  endX: number;
  endY: number;
}

interface FlyToCartOverlayProps {
  items: FlyToCartItem[];
  onDone: (id: number) => void;
}

export const FlyToCartOverlay: React.FC<FlyToCartOverlayProps> = ({ items, onDone }) => {
  if (items.length === 0) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-[80] overflow-hidden"
      aria-hidden="true"
    >
      {items.map((item) => {
        const halfSize = 26;
        const fromX = item.startX - halfSize;
        const fromY = item.startY - halfSize;
        const toX = item.endX - halfSize;
        const toY = item.endY - halfSize;
        const midX = fromX + (toX - fromX) * 0.45;
        const peakY = Math.min(fromY, toY) - 68;

        return (
          <motion.div
            key={item.id}
            initial={{ x: fromX, y: fromY, scale: 0.9, opacity: 1 }}
            animate={{
              x: [fromX, midX, toX],
              y: [fromY, peakY, toY],
              scale: [0.95, 1.12, 0.3],
              opacity: [1, 1, 0.55],
            }}
            transition={{
              duration: 0.62,
              times: [0, 0.45, 1],
              ease: [0.22, 1, 0.36, 1],
            }}
            onAnimationComplete={() => onDone(item.id)}
            className="fixed top-0 left-0 w-[52px] h-[52px] rounded-2xl overflow-hidden bg-white border-2 border-[#1B3B2B] ring-2 ring-[#E5B769] shadow-xl"
          >
            <img
              src={item.image}
              alt=""
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </motion.div>
        );
      })}
    </div>
  );
};
