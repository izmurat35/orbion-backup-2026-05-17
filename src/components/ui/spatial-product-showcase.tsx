'use client';

import { motion, AnimatePresence, Variants } from 'framer-motion';
import {
  Battery,
  ChevronRight,
  Radio,
  Network,
  LucideIcon,
} from 'lucide-react';

export type ProductId = 'c2';

export interface FeatureMetric {
  label: string;
  value: number;
  icon: LucideIcon;
}

export interface ProductData {
  id: ProductId;
  label: string;
  title: string;
  description: string;
  image: string;
  colors: {
    gradient: string;
    glow: string;
    ring: string;
  };
  stats: {
    connectionStatus: string;
    batteryLevel: number;
  };
  features: FeatureMetric[];
}

const PRODUCT_DATA: Record<ProductId, ProductData> = {
  c2: {
    id: 'c2',
    label: 'C2 Link',
    title: 'Command & Control',
    description:
      'Sensor fusion and targeting integration via industry-standard protocols. Multiple rich-data output options with comprehensive support.',
    image: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=400&fit=crop',
    colors: {
      gradient: 'from-accent to-accent/60',
      glow: 'bg-accent',
      ring: 'border-r-accent/50',
    },
    stats: { connectionStatus: 'Linked', batteryLevel: 100 },
    features: [
      { label: 'Throughput', value: 94, icon: Network },
      { label: 'Signal', value: 99, icon: Radio },
    ],
  },
};

const ANIMATIONS = {
  container: {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
    exit: {
      opacity: 0,
      transition: { duration: 0.2 },
    },
  },
  item: {
    hidden: { opacity: 0, y: 20, filter: 'blur(10px)' },
    visible: {
      opacity: 1,
      y: 0,
      filter: 'blur(0px)',
      transition: { type: 'spring' as const, stiffness: 100, damping: 20 },
    },
    exit: { opacity: 0, y: -10, filter: 'blur(5px)' },
  },
  image: (isLeft: boolean): Variants => ({
    initial: {
      opacity: 0,
      scale: 1.5,
      filter: 'blur(15px)',
      rotate: isLeft ? -30 : 30,
      x: isLeft ? -80 : 80,
    },
    animate: {
      opacity: 1,
      scale: 1,
      filter: 'blur(0px)',
      rotate: 0,
      x: 0,
      transition: { type: 'spring' as const, stiffness: 260, damping: 20 },
    },
    exit: {
      opacity: 0,
      scale: 0.6,
      filter: 'blur(20px)',
      transition: { duration: 0.25 },
    },
  }),
};

const BackgroundGradient = ({ isLeft }: { isLeft: boolean }) => (
  <div className="absolute inset-0 overflow-hidden rounded-2xl">
    <motion.div
      className={`absolute inset-0 bg-gradient-to-br ${isLeft ? PRODUCT_DATA.radar.colors.gradient : PRODUCT_DATA.c2.colors.gradient} opacity-10`}
      animate={{ opacity: [0.05, 0.15, 0.05] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
    />
  </div>
);

const ProductVisual = ({ data, isLeft }: { data: ProductData; isLeft: boolean }) => (
  <div className="relative flex items-center justify-center py-8">
    {/* Animated Rings */}
    <motion.div
      className={`absolute w-56 h-56 rounded-full border ${data.colors.ring} opacity-30`}
      animate={{ scale: [1, 1.1, 1], opacity: [0.2, 0.4, 0.2] }}
      transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
    />
    <motion.div
      className={`absolute w-72 h-72 rounded-full border ${data.colors.ring} opacity-15`}
      animate={{ scale: [1, 1.05, 1], opacity: [0.1, 0.2, 0.1] }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
    />

    {/* Image Container */}
    <AnimatePresence mode="wait">
      <motion.div
        key={data.id}
        variants={ANIMATIONS.image(isLeft)}
        initial="initial"
        animate="animate"
        exit="exit"
        className="relative z-10"
      >
        <div className="relative w-48 h-48 md:w-56 md:h-56">
          <img
            src={data.image}
            alt={data.title}
            className="w-full h-full object-cover rounded-full"
          />
        </div>
      </motion.div>
    </AnimatePresence>

    {/* Status Label */}
    <motion.div
      className="absolute bottom-2 z-20"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5 }}
    >
      <div className="flex items-center gap-2 bg-card/80 backdrop-blur-md rounded-full px-4 py-1.5 border border-border">
        <div className={`w-2 h-2 rounded-full ${data.colors.glow} animate-pulse`} />
        <span className="text-xs font-medium text-foreground">{data.stats.connectionStatus}</span>
      </div>
    </motion.div>
  </div>
);

const ProductDetails = ({ data, isLeft }: { data: ProductData; isLeft: boolean }) => {
  const alignClass = isLeft ? 'items-start text-left' : 'items-end text-right';
  const flexDirClass = isLeft ? 'flex-row' : 'flex-row-reverse';
  const barColorClass = isLeft ? 'left-0 bg-primary' : 'right-0 bg-accent';

  return (
    <motion.div
      variants={ANIMATIONS.container}
      initial="hidden"
      animate="visible"
      exit="exit"
      className={`flex flex-col gap-4 ${alignClass}`}
    >
      <motion.p variants={ANIMATIONS.item} className="text-xs font-bold uppercase tracking-widest text-primary">
        {data.label} Module
      </motion.p>
      <motion.h3 variants={ANIMATIONS.item} className="text-2xl md:text-3xl font-bold text-foreground">
        {data.title}
      </motion.h3>
      <motion.p variants={ANIMATIONS.item} className="text-sm text-muted-foreground max-w-xs leading-relaxed">
        {data.description}
      </motion.p>

      {/* Feature Grid */}
      <motion.div variants={ANIMATIONS.item} className="flex flex-col gap-3 w-full max-w-xs mt-2">
        {data.features.map((feature, idx) => (
          <div key={idx} className={`flex ${flexDirClass} items-center gap-3`}>
            <div className="flex items-center gap-2 w-28">
              <feature.icon size={14} className="text-muted-foreground" />
              <span className={`text-xs ${feature.value > 50 ? 'text-foreground' : 'text-muted-foreground'}`}>
                {feature.label}
              </span>
            </div>
            <span className="text-sm font-semibold text-foreground tabular-nums">{feature.value}%</span>
            <div className="flex-1 h-1.5 bg-muted rounded-full overflow-hidden relative">
              <motion.div
                className={`absolute top-0 h-full rounded-full ${barColorClass}`}
                initial={{ width: 0 }}
                animate={{ width: `${feature.value}%` }}
                transition={{ duration: 1, delay: 0.3 + idx * 0.2 }}
              />
            </div>
          </div>
        ))}

        <div className="mt-2">
          <button className="flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
            View Specs
            <ChevronRight size={14} />
          </button>
        </div>
      </motion.div>

      {/* Battery */}
      <motion.div variants={ANIMATIONS.item} className="flex items-center gap-2 text-xs text-muted-foreground mt-2">
        <Battery size={14} />
        <span>{data.stats.batteryLevel}% Uptime</span>
      </motion.div>
    </motion.div>
  );
};

export default function SpatialProductShowcase() {
  const data = PRODUCT_DATA['c2'];

  return (
    <div className="relative w-full max-w-2xl mx-auto rounded-2xl bg-card/50 backdrop-blur-sm border border-border p-6 md:p-8 overflow-hidden">
      <BackgroundGradient isLeft={false} />

      <div className="relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <ProductVisual data={data} isLeft={false} />
          <ProductDetails data={data} isLeft={false} />
        </div>
      </div>
    </div>
  );
}
