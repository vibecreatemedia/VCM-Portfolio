const PARTICLES = [
  { top: "24%", left: "34%", size: 2.5, anim: "animate-particle-a", delay: "0s" },
  { top: "30%", left: "66%", size: 3, anim: "animate-particle-b", delay: "1.8s" },
  { top: "42%", left: "22%", size: 2, anim: "animate-particle-c", delay: "0.7s" },
  { top: "38%", left: "77%", size: 2.5, anim: "animate-particle-a", delay: "3.1s" },
  { top: "58%", left: "25%", size: 3, anim: "animate-particle-b", delay: "2.4s" },
  { top: "63%", left: "74%", size: 2, anim: "animate-particle-c", delay: "1.2s" },
  { top: "71%", left: "38%", size: 2, anim: "animate-particle-a", delay: "4.0s" },
  { top: "74%", left: "61%", size: 2.5, anim: "animate-particle-b", delay: "0.9s" },
  { top: "19%", left: "51%", size: 2, anim: "animate-particle-c", delay: "3.6s" },
  { top: "52%", left: "16%", size: 1.8, anim: "animate-particle-a", delay: "2.8s" },
  { top: "48%", left: "84%", size: 1.8, anim: "animate-particle-b", delay: "4.5s" },
  { top: "67%", left: "48%", size: 2, anim: "animate-particle-c", delay: "1.6s" },
  { top: "28%", left: "44%", size: 1.6, anim: "animate-particle-a", delay: "5.2s" },
  { top: "56%", left: "69%", size: 1.8, anim: "animate-particle-b", delay: "3.9s" },
] as const;

export function HeroOrbitalBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* 1. Deep burgundy atmospheric depth fading to pure void at outer edges */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 64% 52% at 50% 44%, rgba(37,9,9,0.9) 0%, rgba(20,5,5,0.46) 44%, rgba(5,5,5,0) 78%)",
        }}
      />

      {/* 2. Soft diffused warm-gold central illumination with gentle breathing */}
      <div
        className="animate-ambient absolute left-1/2 top-[48%] h-[560px] w-[560px] rounded-full sm:h-[760px] sm:w-[760px] lg:h-[880px] lg:w-[880px]"
        style={{
          background:
            "radial-gradient(circle, rgba(198,163,106,0.16) 0%, rgba(157,126,74,0.08) 28%, rgba(37,9,9,0.09) 52%, rgba(5,5,5,0) 72%)",
        }}
      />

      {/* 3. Concentric rotating golden energy sphere & orbital rings */}
      <div className="absolute left-1/2 top-[48%] -translate-x-1/2 -translate-y-1/2">
        <div className="relative h-[340px] w-[340px] sm:h-[520px] sm:w-[520px] lg:h-[700px] lg:w-[700px]">
          {/* Outer concentric orbital ring (58s clockwise) */}
          <div className="animate-orbit-outer absolute inset-0 rounded-full">
            <svg viewBox="0 0 700 700" fill="none" className="h-full w-full">
              <defs>
                <linearGradient id="orbOuterArc" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#C6A36A" stopOpacity="0" />
                  <stop offset="30%" stopColor="#C6A36A" stopOpacity="0.28" />
                  <stop offset="52%" stopColor="#E0C392" stopOpacity="0.42" />
                  <stop offset="72%" stopColor="#9D7E4A" stopOpacity="0.16" />
                  <stop offset="100%" stopColor="#C6A36A" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="350"
                cy="350"
                r="344"
                stroke="rgba(198,163,106,0.11)"
                strokeWidth="0.85"
              />
              <circle
                cx="350"
                cy="350"
                r="344"
                stroke="url(#orbOuterArc)"
                strokeWidth="1.2"
                strokeDasharray="190 420 120 380"
                strokeLinecap="round"
              />
              {/* Subtle orbital anchor dot */}
              <circle cx="350" cy="6" r="2.6" fill="#E0C392" fillOpacity="0.82" />
              <circle cx="350" cy="6" r="7" fill="#C6A36A" fillOpacity="0.18" />
            </svg>
          </div>

          {/* Middle concentric orbital ring (44s counter-clockwise) */}
          <div className="animate-orbit-mid absolute inset-[9.5%] rounded-full">
            <svg viewBox="0 0 600 600" fill="none" className="h-full w-full">
              <defs>
                <linearGradient id="orbMidArc" x1="100%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#C6A36A" stopOpacity="0" />
                  <stop offset="35%" stopColor="#B88F52" stopOpacity="0.3" />
                  <stop offset="58%" stopColor="#E0C392" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#C6A36A" stopOpacity="0" />
                </linearGradient>
              </defs>
              <circle
                cx="300"
                cy="300"
                r="294"
                stroke="rgba(198,163,106,0.14)"
                strokeWidth="0.75"
                strokeDasharray="3 9"
              />
              <circle
                cx="300"
                cy="300"
                r="294"
                stroke="url(#orbMidArc)"
                strokeWidth="1.15"
                strokeDasharray="160 390"
                strokeLinecap="round"
              />
              {/* Two faint opposing nodes */}
              <circle cx="594" cy="300" r="2.4" fill="#DFC394" fillOpacity="0.78" />
              <circle cx="6" cy="300" r="1.8" fill="#C6A36A" fillOpacity="0.55" />
            </svg>
          </div>

          {/* Inner sphere eclipse structure (36s clockwise rim sheen) */}
          <div
            className="absolute inset-[18%] rounded-full border border-[rgba(198,163,106,0.24)]"
            style={{
              background:
                "radial-gradient(circle at 50% 24%, rgba(198,163,106,0.12) 0%, rgba(157,126,74,0.06) 24%, rgba(37,9,9,0.26) 46%, rgba(8,6,6,0.88) 76%, rgba(5,5,5,0.96) 100%)",
              boxShadow:
                "inset 0 1px 48px rgba(198,163,106,0.14), 0 0 110px rgba(37,9,9,0.52)",
            }}
          >
            {/* Slowly rotating inner rim shimmer */}
            <div
              className="animate-orbit-inner absolute -inset-[1px] rounded-full"
              style={{
                background:
                  "conic-gradient(from 180deg at 50% 50%, rgba(198,163,106,0) 0deg, rgba(224,195,146,0.44) 44deg, rgba(198,163,106,0) 98deg, rgba(198,163,106,0) 240deg, rgba(184,143,82,0.26) 292deg, rgba(198,163,106,0) 360deg)",
                WebkitMask:
                  "radial-gradient(farthest-side, transparent calc(100% - 1.3px), #000 calc(100% - 0.7px))",
                mask: "radial-gradient(farthest-side, transparent calc(100% - 1.3px), #000 calc(100% - 0.7px))",
              }}
            />
            {/* Delicate inner hairline ring for spherical depth */}
            <div className="absolute inset-[13%] rounded-full border border-[rgba(198,163,106,0.08)]" />
          </div>
        </div>
      </div>

      {/* 4. Flowing curved golden light trails following the orbital plane */}
      <svg
        viewBox="0 0 1600 520"
        fill="none"
        preserveAspectRatio="none"
        className="animate-wave-a absolute left-1/2 top-[48%] h-[420px] w-[112vw] max-w-[1920px] -translate-x-1/2 -translate-y-1/2 opacity-85"
      >
        <defs>
          <linearGradient id="orbTrailGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#9D7E4A" stopOpacity="0" />
            <stop offset="22%" stopColor="#C6A36A" stopOpacity="0.24" />
            <stop offset="50%" stopColor="#E0C392" stopOpacity="0.08" />
            <stop offset="78%" stopColor="#C6A36A" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#9D7E4A" stopOpacity="0" />
          </linearGradient>
          <linearGradient id="orbPulseGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#C6A36A" stopOpacity="0" />
            <stop offset="35%" stopColor="#E0C392" stopOpacity="0.65" />
            <stop offset="65%" stopColor="#C6A36A" stopOpacity="0.45" />
            <stop offset="100%" stopColor="#9D7E4A" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Base fine orbital paths */}
        <path
          d="M-40 264 C 320 198, 560 330, 800 260 C 1040 190, 1280 322, 1640 256"
          stroke="url(#orbTrailGrad)"
          strokeWidth="0.9"
        />
        <path
          d="M-40 208 C 360 154, 560 286, 800 236 C 1040 186, 1240 318, 1640 218"
          stroke="url(#orbTrailGrad)"
          strokeWidth="0.65"
          strokeOpacity="0.72"
        />
        <path
          d="M-40 320 C 340 356, 560 242, 800 284 C 1040 326, 1260 210, 1640 304"
          stroke="url(#orbTrailGrad)"
          strokeWidth="0.65"
          strokeOpacity="0.68"
        />

        {/* Subtle animated light pulses flowing along the orbital curves */}
        <path
          d="M-40 264 C 320 198, 560 330, 800 260 C 1040 190, 1280 322, 1640 256"
          stroke="url(#orbPulseGrad)"
          strokeWidth="1.2"
          strokeDasharray="160 1640"
          strokeLinecap="round"
          className="animate-trail-a animate-trail-pulse"
        />
        <path
          d="M-40 208 C 360 154, 560 286, 800 236 C 1040 186, 1240 318, 1640 218"
          stroke="url(#orbPulseGrad)"
          strokeWidth="1"
          strokeDasharray="120 1280"
          strokeLinecap="round"
          className="animate-trail-b"
          style={{ opacity: 0.55 }}
        />
      </svg>

      {/* Tilted fine orbital ellipse with travelling light segment */}
      <svg
        viewBox="0 0 1600 420"
        fill="none"
        preserveAspectRatio="none"
        className="animate-wave-b absolute left-1/2 top-[48%] h-[340px] w-[108vw] max-w-[1800px] -translate-x-1/2 -translate-y-1/2 opacity-60"
      >
        <defs>
          <linearGradient id="orbEllipseGrad" x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#C6A36A" stopOpacity="0" />
            <stop offset="28%" stopColor="#C6A36A" stopOpacity="0.2" />
            <stop offset="50%" stopColor="#C6A36A" stopOpacity="0.05" />
            <stop offset="72%" stopColor="#C6A36A" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#C6A36A" stopOpacity="0" />
          </linearGradient>
        </defs>
        <ellipse
          cx="800"
          cy="210"
          rx="740"
          ry="124"
          transform="rotate(-4 800 210)"
          stroke="url(#orbEllipseGrad)"
          strokeWidth="0.85"
        />
        <ellipse
          cx="800"
          cy="210"
          rx="740"
          ry="124"
          transform="rotate(-4 800 210)"
          stroke="rgba(224,195,146,0.48)"
          strokeWidth="1.15"
          strokeDasharray="140 1660"
          strokeLinecap="round"
          className="animate-trail-a"
        />
      </svg>

      {/* 5. Sparse warm-gold drifting energy particles around the central sphere */}
      <div className="absolute inset-0">
        {PARTICLES.map((p, i) => (
          <span
            key={i}
            className={`${p.anim} absolute rounded-full`}
            style={{
              top: p.top,
              left: p.left,
              width: `${p.size}px`,
              height: `${p.size}px`,
              animationDelay: p.delay,
              backgroundColor: "#E0C392",
              boxShadow: "0 0 10px 2px rgba(198,163,106,0.45)",
            }}
          />
        ))}
      </div>

      {/* 6. Soft cinematic outer vignette keeping edges nearly pure black */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 78% 74% at 50% 48%, rgba(5,5,5,0) 46%, rgba(5,5,5,0.72) 86%, rgba(5,5,5,0.96) 100%)",
        }}
      />

      {/* Smooth vertical fade into next section */}
      <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-void via-void/75 to-transparent" />
    </div>
  );
}
