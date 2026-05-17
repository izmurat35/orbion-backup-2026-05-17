"use client";

import type React from "react";

export interface ShaderFeature {
  title: string;
  description: string;
  icon: React.ReactNode;
  image: string;
  flipImage?: boolean;
}

interface FeaturesCardsProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  features: ShaderFeature[];
}

export default function FeaturesCards({
  eyebrow,
  title,
  subtitle,
  features,
}: FeaturesCardsProps) {
  return (
    <section className="py-14 bg-white">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-3xl mx-auto text-center mb-8 md:mb-10">
          {eyebrow && (
            <p className="text-primary text-sm font-semibold tracking-[0.2em] uppercase mb-4">
              {eyebrow}
            </p>
          )}
          <h2 className="text-primary font-display text-4xl md:text-6xl font-bold leading-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-6 text-base md:text-lg text-slate-700 leading-relaxed">
              {subtitle}
            </p>
          )}
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:-translate-y-1"
            >
              {/* Image header */}
              <div className="relative h-44 w-full overflow-hidden bg-slate-900">
                <img
                  src={feature.image}
                  alt={feature.title}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  style={feature.flipImage ? { transform: 'scaleY(-1)' } : undefined}
                />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10" />
              </div>

              {/* Content */}
              <div className="p-6 pt-5">
                <h3 className="font-semibold text-primary text-lg mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
