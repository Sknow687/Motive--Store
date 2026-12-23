import React from 'react';
import { ColorSwatch, SilhouetteType } from '../types';

interface ProductSilhouetteProps {
  silhouette: SilhouetteType;
  color: ColorSwatch;
  className?: string;
  isHovered?: boolean;
}

export const ProductSilhouette: React.FC<ProductSilhouetteProps> = ({
  silhouette,
  color,
  className = '',
  isHovered = false,
}) => {
  const p = color.primary;
  const s = color.secondary;
  const a = color.accent;
  const h = color.highlight;

  // Render individual SVG based on silhouette type
  switch (silhouette) {
    case 'jacket':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ambient ground shadow */}
          <ellipse cx="160" cy="295" rx="90" ry="12" fill="#000000" fillOpacity="0.08" className="transition-all duration-300" />
          
          {/* Storm Hood */}
          <path
            d="M130 52 C135 32, 185 32, 190 52 C204 62, 212 80, 208 98 C204 104, 116 104, 112 98 C108 80, 116 62, 130 52 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.5"
          />
          <path d="M142 58 C152 48, 168 48, 178 58 C184 72, 176 85, 160 86 C144 85, 136 72, 142 58 Z" fill="#18181b" fillOpacity="0.18" />

          {/* Torso Base Body */}
          <path
            d="M112 96 L82 128 L64 212 L96 220 L108 174 L108 268 L212 268 L212 174 L224 220 L256 212 L238 128 L208 96 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Ergonomic Shoulder & Chest Panels */}
          <path
            d="M112 96 L160 114 L208 96 L202 144 L160 156 L118 144 Z"
            fill={s}
            fillOpacity="0.85"
            stroke={a}
            strokeWidth="1"
          />

          {/* Articulated Sleeves */}
          {/* Left sleeve (viewer left) */}
          <path
            d="M112 96 L82 128 L64 212 L96 220 L110 162 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.2"
          />
          {/* Right sleeve (viewer right) */}
          <path
            d="M208 96 L238 128 L256 212 L224 220 L210 162 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.2"
          />

          {/* Sleeve articulated elbow darts */}
          <line x1="72" y1="168" x2="98" y2="176" stroke={h} strokeWidth="1.5" strokeOpacity="0.6" />
          <line x1="248" y1="168" x2="222" y2="176" stroke={h} strokeWidth="1.5" strokeOpacity="0.6" />

          {/* Center Sealed Waterproof Zipper with storm garage */}
          <path d="M160 86 L160 268" stroke={a} strokeWidth="2.5" strokeLinecap="round" />
          <path d="M158 86 L158 268" stroke="#ffffff" strokeWidth="0.8" strokeOpacity="0.3" strokeDasharray="3 3" />

          {/* Laser-cut Bonded Chest Pocket */}
          <path d="M128 142 L148 146 L146 182 L126 178 Z" fill="#18181b" fillOpacity="0.12" stroke={a} strokeWidth="1.2" />
          <line x1="130" y1="148" x2="130" y2="176" stroke={h} strokeWidth="2" strokeLinecap="round" />

          {/* Motive Minimal Chest Monogram [M] */}
          <rect x="182" y="146" width="16" height="12" rx="2" fill={a} fillOpacity="0.2" />
          <path d="M185 155 L185 149 L190 153 L195 149 L195 155" stroke={h} strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />

          {/* Hem cord cinch accents */}
          <circle cx="112" cy="268" r="3" fill={a} />
          <circle cx="208" cy="268" r="3" fill={a} />
          <line x1="108" y1="264" x2="212" y2="264" stroke={s} strokeWidth="1" strokeDasharray="2 2" />

          {/* Subtle lighting sheen */}
          <path d="M116 102 C132 108, 148 110, 160 110" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.3" strokeLinecap="round" />
        </svg>
      );

    case 'runner':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="272" rx="105" ry="10" fill="#000000" fillOpacity="0.12" />

          {/* High-Performance Sculpted Rocker Midsole */}
          <path
            d="M52 248 C56 226, 76 220, 105 224 C140 228, 185 234, 235 215 C260 205, 276 218, 272 242 C270 252, 252 258, 230 258 C180 258, 110 262, 58 256 C53 255, 50 252, 52 248 Z"
            fill="#ffffff"
            stroke="#e4e4e7"
            strokeWidth="1.5"
          />

          {/* Midsole Sculpted Cushion Pods */}
          <path d="M90 236 C105 236, 115 248, 95 252" stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />
          <path d="M130 238 C145 238, 155 250, 135 254" stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />
          <path d="M170 238 C185 236, 195 248, 175 252" stroke="#d4d4d8" strokeWidth="2" strokeLinecap="round" />

          {/* Carbon Fiber Stability Plate line */}
          <path d="M78 244 C130 248, 200 244, 256 228" stroke={a} strokeWidth="3" strokeLinecap="round" />

          {/* Rubber Outsole Traction Lugs */}
          <path
            d="M56 256 L64 262 L82 262 L90 257 L110 262 L130 262 L150 261 L180 261 L210 260 L234 259 L254 252 L268 245"
            stroke={s}
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Main Upper Knit Body */}
          <path
            d="M62 222 C64 195, 80 180, 102 178 C116 177, 128 162, 142 148 C158 132, 178 128, 195 142 C210 154, 238 178, 260 196 C274 207, 268 225, 252 228 C215 234, 150 232, 62 222 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Heel Collar and Achilles Tab */}
          <path
            d="M92 178 C98 152, 115 145, 126 160 C120 174, 105 180, 92 178 Z"
            fill={s}
          />
          {/* Reflective Pull Loop */}
          <path d="M96 156 L90 140 L98 140 L102 154" fill={a} stroke={h} strokeWidth="1" />

          {/* Engineered Knit Texture / Perforations */}
          <g stroke={s} strokeWidth="1" strokeOpacity="0.4" strokeDasharray="2 3">
            <path d="M200 182 C220 192, 240 206, 252 216" />
            <path d="M185 186 C205 198, 225 212, 238 222" />
            <path d="M170 192 C190 204, 210 218, 222 226" />
          </g>

          {/* Integrated Dynamic Lacing System */}
          <path d="M148 154 L175 168" stroke={h} strokeWidth="2" strokeLinecap="round" />
          <path d="M162 164 L190 178" stroke={h} strokeWidth="2" strokeLinecap="round" />
          <path d="M178 176 L206 190" stroke={h} strokeWidth="2" strokeLinecap="round" />
          <path d="M195 188 L220 202" stroke={h} strokeWidth="2" strokeLinecap="round" />

          {/* Motive Aerodynamic Kinetic Slash Logo */}
          <path
            d="M152 195 L190 192 L172 214 L142 216 Z"
            fill={a}
            fillOpacity="0.85"
            stroke={h}
            strokeWidth="0.8"
          />
          <path
            d="M172 188 L212 185 L198 205 L164 207 Z"
            fill={h}
            fillOpacity="0.5"
          />

          {/* Reinforced TPU Toe Cap */}
          <path
            d="M246 200 C264 212, 268 224, 256 230 C242 232, 235 225, 246 200 Z"
            fill={s}
            fillOpacity="0.6"
            stroke={a}
            strokeWidth="1"
          />
        </svg>
      );

    case 'pant':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="298" rx="80" ry="10" fill="#000000" fillOpacity="0.08" />

          {/* Waistband */}
          <path
            d="M106 58 L214 58 L210 74 L110 74 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.5"
          />
          {/* Drawstring loop */}
          <path d="M156 68 L152 86 M164 68 L168 86" stroke={h} strokeWidth="1.5" strokeLinecap="round" />

          {/* Main Trouser Legs */}
          <path
            d="M108 74 L98 140 L102 210 L112 284 L142 284 L154 186 L160 170 L166 186 L178 284 L208 284 L218 210 L222 140 L212 74 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Articulated Ergonomic Knee Darts */}
          <path d="M100 188 L124 192 L148 186" stroke={a} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M102 200 L124 204 L146 198" stroke={s} strokeWidth="1.2" strokeLinecap="round" />

          <path d="M220 188 L196 192 L172 186" stroke={a} strokeWidth="1.5" strokeLinecap="round" strokeOpacity="0.8" />
          <path d="M218 200 L196 204 L174 198" stroke={s} strokeWidth="1.2" strokeLinecap="round" />

          {/* Low-profile Technical Cargo Pockets */}
          <path
            d="M96 135 L120 138 L118 172 L94 168 Z"
            fill={s}
            fillOpacity="0.7"
            stroke={a}
            strokeWidth="1"
          />
          <line x1="97" y1="144" x2="119" y2="147" stroke={h} strokeWidth="2" strokeLinecap="round" />

          <path
            d="M224 135 L200 138 L202 172 L226 168 Z"
            fill={s}
            fillOpacity="0.7"
            stroke={a}
            strokeWidth="1"
          />
          <line x1="223" y1="144" x2="201" y2="147" stroke={h} strokeWidth="2" strokeLinecap="round" />

          {/* Ankle Cinch Cuffs */}
          <rect x="112" y="278" width="30" height="6" fill={s} stroke={a} strokeWidth="1" />
          <rect x="178" y="278" width="30" height="6" fill={s} stroke={a} strokeWidth="1" />
          <line x1="140" y1="265" x2="140" y2="280" stroke={h} strokeWidth="1.5" />
          <line x1="180" y1="265" x2="180" y2="280" stroke={h} strokeWidth="1.5" />

          {/* Minimalist Motive Calf Bar */}
          <rect x="122" y="235" width="12" height="3" rx="1" fill={a} />
        </svg>
      );

    case 'tee':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="285" rx="75" ry="10" fill="#000000" fillOpacity="0.08" />

          {/* Ergonomic Raglan Sleeves & Body */}
          <path
            d="M128 62 C140 76, 180 76, 192 62 L248 94 L228 152 L198 142 L198 265 L122 265 L122 142 L92 152 L72 94 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Crew Neck Bonded Collar */}
          <path
            d="M128 62 C138 78, 182 78, 192 62 C184 84, 136 84, 128 62 Z"
            fill={s}
            stroke={a}
            strokeWidth="1"
          />

          {/* Raglan Seams with flatlock stitch */}
          <path d="M136 74 L92 142" stroke={s} strokeWidth="1.5" strokeDasharray="3 2" />
          <path d="M184 74 L228 142" stroke={s} strokeWidth="1.5" strokeDasharray="3 2" />

          {/* Engineered Micro-Perforation Breathability Zone */}
          <g fill={a} fillOpacity="0.35">
            <circle cx="152" cy="115" r="1.5" />
            <circle cx="160" cy="115" r="1.5" />
            <circle cx="168" cy="115" r="1.5" />
            <circle cx="148" cy="125" r="1.5" />
            <circle cx="156" cy="125" r="1.5" />
            <circle cx="164" cy="125" r="1.5" />
            <circle cx="172" cy="125" r="1.5" />
            <circle cx="152" cy="135" r="1.5" />
            <circle cx="160" cy="135" r="1.5" />
            <circle cx="168" cy="135" r="1.5" />
            <circle cx="156" cy="145" r="1.5" />
            <circle cx="164" cy="145" r="1.5" />
            <circle cx="160" cy="155" r="1.5" />
          </g>

          {/* Clean Chest Coordinate / Monogram Badge */}
          <rect x="136" y="104" width="14" height="14" rx="2" fill={s} fillOpacity="0.9" />
          <path d="M138 115 L143 107 L148 115" stroke={h} strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" />

          {/* Sonic-Welded Split Hem */}
          <line x1="122" y1="258" x2="198" y2="258" stroke={s} strokeWidth="1" />
          <path d="M122 255 L122 265 L126 265" stroke={a} strokeWidth="1.5" />
          <path d="M198 255 L198 265 L194 265" stroke={a} strokeWidth="1.5" />
        </svg>
      );

    case 'pack':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="285" rx="85" ry="12" fill="#000000" fillOpacity="0.1" />

          {/* Roll-Top Folded Collar */}
          <path
            d="M106 58 L214 58 L218 84 L102 84 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.5"
          />
          {/* Top grab handle */}
          <path d="M138 58 C138 42, 182 42, 182 58" stroke={a} strokeWidth="3" strokeLinecap="round" />

          {/* Main Pack Body */}
          <path
            d="M104 84 L96 238 C96 260, 114 268, 136 268 L184 268 C206 268, 224 260, 224 238 L216 84 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Cordura Base Abrasion Shield */}
          <path
            d="M97 218 C97 248, 112 268, 136 268 L184 268 C208 268, 223 248, 223 218 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.2"
          />

          {/* Center Webbing with Aluminum Anodized Fidlock G-Hook */}
          <line x1="160" y1="58" x2="160" y2="175" stroke={s} strokeWidth="6" strokeLinecap="round" />
          <line x1="160" y1="58" x2="160" y2="175" stroke={a} strokeWidth="2" strokeDasharray="6 3" />

          {/* Metallic Buckle */}
          <rect x="150" y="105" width="20" height="14" rx="3" fill="#3f3f46" stroke={h} strokeWidth="1" />
          <circle cx="160" cy="112" r="3" fill={a} />

          {/* Laser-Cut MOLLE Daisy Chain Loops */}
          <g stroke={h} strokeWidth="1.5" strokeLinecap="round">
            <line x1="130" y1="120" x2="142" y2="120" />
            <line x1="130" y1="140" x2="142" y2="140" />
            <line x1="130" y1="160" x2="142" y2="160" />
            <line x1="130" y1="180" x2="142" y2="180" />

            <line x1="178" y1="120" x2="190" y2="120" />
            <line x1="178" y1="140" x2="190" y2="140" />
            <line x1="178" y1="160" x2="190" y2="160" />
            <line x1="178" y1="180" x2="190" y2="180" />
          </g>

          {/* Side Elastic Water Bottle Holsters */}
          <path d="M96 160 L86 170 L88 226 L98 222 Z" fill={s} stroke={a} strokeWidth="1" />
          <path d="M224 160 L234 170 L232 226 L222 222 Z" fill={s} stroke={a} strokeWidth="1" />

          {/* Waterproof Front Quick-Access Zipper */}
          <line x1="160" y1="195" x2="160" y2="242" stroke={h} strokeWidth="2" strokeLinecap="round" />
          <circle cx="160" cy="195" r="3" fill={a} />

          {/* Motive Logo Tag */}
          <rect x="175" y="246" width="24" height="8" rx="1.5" fill="#18181b" />
          <text x="178" y="252" fontSize="5" fontWeight="bold" fill="#ffffff" letterSpacing="0.1em">MOTIVE</text>
        </svg>
      );

    case 'vest':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="285" rx="75" ry="10" fill="#000000" fillOpacity="0.08" />

          {/* High Thermal Collar */}
          <path
            d="M128 56 C140 68, 180 68, 192 56 L194 80 C182 92, 138 92, 126 80 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.5"
          />

          {/* Body with Baffled Quilting */}
          <path
            d="M126 80 L96 112 L106 165 L112 268 L208 268 L214 165 L224 112 L194 80 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Stretch Woven Side Gussets */}
          <path d="M96 112 L106 165 L112 268 L124 268 L118 165 L110 118 Z" fill={s} fillOpacity="0.9" />
          <path d="M224 112 L214 165 L208 268 L196 268 L202 165 L210 118 Z" fill={s} fillOpacity="0.9" />

          {/* Horizontal Precision Down Baffles */}
          <g stroke={s} strokeWidth="1.5">
            <line x1="110" y1="120" x2="210" y2="120" />
            <line x1="114" y1="152" x2="206" y2="152" />
            <line x1="116" y1="184" x2="204" y2="184" />
            <line x1="114" y1="216" x2="206" y2="216" />
            <line x1="112" y1="246" x2="208" y2="246" />
          </g>

          {/* Center Two-Way Vislon Zipper */}
          <line x1="160" y1="68" x2="160" y2="268" stroke={a} strokeWidth="2.5" strokeLinecap="round" />
          <circle cx="160" cy="74" r="3" fill={h} />
          <circle cx="160" cy="262" r="3" fill={h} />

          {/* Chest Monogram */}
          <circle cx="184" cy="106" r="6" fill={a} fillOpacity="0.3" />
          <path d="M182 108 L184 104 L186 108" stroke={h} strokeWidth="1.2" strokeLinecap="round" />
        </svg>
      );

    case 'short':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="285" rx="75" ry="10" fill="#000000" fillOpacity="0.08" />

          {/* Elastic Waistband with cord */}
          <path
            d="M104 88 L216 88 L212 110 L108 110 Z"
            fill={s}
            stroke={a}
            strokeWidth="1.5"
          />
          <line x1="156" y1="99" x2="164" y2="99" stroke={h} strokeWidth="2" strokeLinecap="round" />

          {/* Short Legs */}
          <path
            d="M108 110 L94 220 L138 226 L154 168 L160 156 L166 168 L182 226 L226 220 L212 110 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
            strokeLinejoin="round"
          />

          {/* Side Split Vent with Bonded Bar Tack */}
          <path d="M94 220 L102 185" stroke={a} strokeWidth="2" strokeLinecap="round" />
          <circle cx="102" cy="185" r="2" fill={h} />

          <path d="M226 220 L218 185" stroke={a} strokeWidth="2" strokeLinecap="round" />
          <circle cx="218" cy="185" r="2" fill={h} />

          {/* Laser-Cut Perforation Vent Zone */}
          <g fill={a} fillOpacity="0.4">
            <circle cx="112" cy="195" r="1.5" />
            <circle cx="118" cy="195" r="1.5" />
            <circle cx="115" cy="202" r="1.5" />
            <circle cx="121" cy="202" r="1.5" />

            <circle cx="208" cy="195" r="1.5" />
            <circle cx="202" cy="195" r="1.5" />
            <circle cx="205" cy="202" r="1.5" />
            <circle cx="199" cy="202" r="1.5" />
          </g>

          {/* Minimalist Reflective Hem Trim */}
          <line x1="108" y1="222" x2="134" y2="225" stroke={h} strokeWidth="1.5" />
          <line x1="212" y1="222" x2="186" y2="225" stroke={h} strokeWidth="1.5" />
        </svg>
      );

    case 'trail-shoe':
      return (
        <svg
          viewBox="0 0 320 320"
          className={`w-full h-full object-contain filter drop-shadow-md transition-all duration-500 ${className}`}
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          {/* Ground shadow */}
          <ellipse cx="160" cy="275" rx="108" ry="10" fill="#000000" fillOpacity="0.12" />

          {/* Heavy Lug Outsole with Multi-Surface Teeth */}
          <path
            d="M48 245 C54 224, 76 222, 105 224 C140 226, 185 230, 235 212 C262 202, 278 214, 274 238 C272 248, 252 258, 230 258 C180 258, 110 262, 58 256 C50 255, 46 250, 48 245 Z"
            fill="#27272a"
            stroke="#18181b"
            strokeWidth="1.5"
          />

          {/* Deep Cleat Lugs */}
          <g fill={s}>
            <polygon points="56,256 64,266 74,256" />
            <polygon points="82,258 92,267 102,258" />
            <polygon points="112,260 122,268 132,260" />
            <polygon points="142,260 152,268 162,260" />
            <polygon points="172,259 182,267 192,259" />
            <polygon points="202,258 212,265 222,258" />
            <polygon points="232,256 242,262 252,254" />
          </g>

          {/* Protective Mudguard Overlay Wrap */}
          <path
            d="M54 234 C70 216, 100 214, 130 215 C175 216, 220 208, 248 194 C268 206, 268 228, 248 234 C205 240, 120 240, 54 234 Z"
            fill={s}
            stroke={a}
            strokeWidth="1"
          />

          {/* Main Ripstop Upper */}
          <path
            d="M62 216 C64 190, 80 174, 102 172 C116 170, 128 155, 142 142 C158 128, 178 124, 195 138 C210 150, 238 174, 258 190 C268 198, 262 216, 248 220 C210 225, 140 224, 62 216 Z"
            fill={p}
            stroke={s}
            strokeWidth="1.5"
          />

          {/* Kevlar Matrix Overlay Lines */}
          <g stroke={a} strokeWidth="1" strokeOpacity="0.5">
            <line x1="120" y1="172" x2="160" y2="216" />
            <line x1="145" y1="160" x2="185" y2="214" />
            <line x1="170" y1="152" x2="210" y2="210" />
            <line x1="195" y1="158" x2="235" y2="204" />
          </g>

          {/* Speed-Lace Toggle System */}
          <path d="M148 148 L170 162 M160 158 L184 172 M174 168 L198 182" stroke={h} strokeWidth="2" strokeLinecap="round" />
          <circle cx="146" cy="144" r="4" fill="#3f3f46" stroke={h} strokeWidth="1" />

          {/* Reinforced Vibram-Style Toe Bumper */}
          <path
            d="M246 194 C262 205, 266 218, 254 224 C242 226, 236 218, 246 194 Z"
            fill="#18181b"
            stroke={a}
            strokeWidth="1"
          />

          {/* High-Visibility Reflective Motive Chevron */}
          <polygon points="165,188 185,185 178,198 158,201" fill={a} stroke={h} strokeWidth="1" />
        </svg>
      );

    default:
      return null;
  }
};
