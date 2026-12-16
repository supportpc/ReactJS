'use client';

/**
 * ChristmasEffects — drop-in Christmas animation for any Next.js / React page.
 *
 * Use:  import ChristmasEffects from '../components/christmas/ChristmasEffects';
 *       <ChristmasEffects />            ← put it on the page where you want it (e.g. home page only)
 *
 * What it shows (over the whole page, never blocks clicks):
 *   - a string of coloured lights under your header (scrolls with the page; set lightsTop = header height)
 *   - falling snow in 3 depths: tiny soft dots far away, real six-arm snowflakes close up (visible on white pages too)
 *   - a thin line of snow along the bottom of the screen
 *   - a decorated Christmas tree (bottom-left): lights, baubles, candy canes, glowing star, bouncing gifts
 *   - Santa standing next to the tree, waving, and a small snowman in a Santa cap
 *   - a few golden stars and Santa caps falling with the snow (each on its own, like the caps)
 *   - Santa's sleigh with a sparkle trail, flying across every ~30 seconds
 *   - a small × on the tree to hide it all (the choice is remembered in this browser)
 *
 * Props (all optional):
 *   flakes       number of snowflakes (default 35, phones get half) — kept light so the page stays easy to use
 *   showTree     true/false (default true)
 *   showSanta    true/false (default true)
 *   showSnowman  true/false (default true)
 *   showSleigh   true/false (default true)
 *   showGround   true/false (default true)  snow line at the bottom
 *   showLights   true/false (default true)  string of lights across the top
 *   lightsTop        px from the top of the page for the lights (default 0; e.g. 70 = just under a 70px header)
 *   lightsTopMobile  same for phones under 640px wide (default = lightsTop)
 *   stars        number of falling golden stars (default 4, phones get half; 0 = none)
 *   caps         number of falling Santa caps (default 2, phones get half; 0 = none)
 *
 * Only needs this file + ChristmasEffects.module.css. No other CSS, no packages.
 * It is drawn straight into <body> (React portal), so no parent box can hide or clip it.
 * Hidden with the ×? Open the page with ?xmas=1 in the address to show it again.
 * "Reduce motion" setting is respected: no snow or sleigh, tree stays still.
 */
import { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import styles from './ChristmasEffects.module.css';

const HIDE_KEY = 'xmas-effects-hidden-v2';
const LIGHT_COLORS = ['#ffd54a', '#ff5a5a', '#5ab0ff', '#7dff8a', '#ff9de6'];
const BULB_COLORS = ['#ff3b3b', '#ffc41f', '#2f8cff', '#28c76f', '#ff5fc8', '#ff8a1f'];

// 3 depths: far = tiny, soft, slow · mid = small dots · near = drawn snowflakes, faster
const DEPTHS = [
    { share: 0.50, size: [2, 4], fall: [18, 26], drift: [8, 18], opacity: [0.3, 0.5], blur: 1, star: false },
    { share: 0.38, size: [4, 7], fall: [12, 18], drift: [15, 30], opacity: [0.5, 0.75], blur: 0, star: false },
    { share: 0.15, size: [14, 22], fall: [10, 15], drift: [20, 40], opacity: [0.75, 1], blur: 0, star: true },
];
const rand = ([a, b]) => a + Math.random() * (b - a);

function makeFlakes(count) {
    const out = [];
    DEPTHS.forEach((d, depth) => {
        const n = Math.round(count * d.share);
        for (let i = 0; i < n; i++) {
            const fall = rand(d.fall);
            out.push({
                id: `${depth}-${i}`,
                depth,
                left: Math.random() * 100,                     // vw
                size: rand(d.size),                            // px
                fall,                                          // seconds to fall
                delay: -Math.random() * fall,                  // negative = already falling on load
                sway: 2.5 + Math.random() * 3,                 // seconds per side-to-side
                drift: rand(d.drift),                          // px side movement
                opacity: rand(d.opacity),
                blur: d.blur,
                star: d.star,
            });
        }
    });
    return out;
}

// golden stars fall on their own, slowly, like the Santa caps
function makeStars(count) {
    return Array.from({ length: count }, (_, i) => {
        const fall = 14 + Math.random() * 8;
        return {
            id: `star-${i}`,
            left: 4 + Math.random() * 92,                      // vw
            size: 18 + Math.random() * 10,                     // px
            fall,
            delay: -Math.random() * fall,
            sway: 2.6 + Math.random() * 2,
            drift: 25 + Math.random() * 35,
        };
    });
}

function makeCaps(count) {
    return Array.from({ length: count }, (_, i) => {
        const fall = 16 + Math.random() * 8;
        return {
            id: `cap-${i}`,
            left: 5 + Math.random() * 90,
            size: 30 + Math.random() * 12,
            fall,
            delay: -Math.random() * fall,
            sway: 3 + Math.random() * 2,
            drift: 30 + Math.random() * 40,
        };
    });
}

function SantaCap({ size }) {
    return (
        <svg width={size} height={size} viewBox="0 0 48 48" aria-hidden="true">
            {/* red cap: wide at the band, tip flops over to the right */}
            <path d="M8 34 C9 20 16 9 27 8 C35 7 41 12 42 22 L38 24 C37 17 33 15 29 16 C33 20 35 27 36 34 Z" fill="#e0262b" />
            {/* shade so it looks round */}
            <path d="M29 16 C33 20 35 27 36 34 L30 34 C30 27 29 21 26 17 Z" fill="#b81d22" />
            {/* white fur band */}
            <rect x="5" y="32" width="34" height="9" rx="4.5" fill="#ffffff" />
            <path d="M8 36.5 h28" stroke="#e6ecf3" strokeWidth="1.5" strokeLinecap="round" strokeDasharray="0.1 3.4" />
            {/* pom-pom */}
            <circle cx="40" cy="24" r="5" fill="#ffffff" />
            <circle cx="38.6" cy="22.6" r="1.6" fill="#eef3f8" />
        </svg>
    );
}

// a real snowflake: 6 arms, each with 2 pairs of small branches, drawn twice
// (pale-blue outline under white) so it shows on white pages and on photos
function Snowflake({ size }) {
    const arm = 'M0 0 V-17 M0 -7 L-5 -11 M0 -7 L5 -11 M0 -12 L-3.5 -15 M0 -12 L3.5 -15';
    const arms = [0, 60, 120, 180, 240, 300].map((r) => <path key={r} d={arm} transform={`rotate(${r})`} />);
    return (
        <svg width={size} height={size} viewBox="-20 -20 40 40" aria-hidden="true">
            <g fill="none" strokeLinecap="round" strokeLinejoin="round">
                <g stroke="#8fb4e3" strokeWidth="4.2">{arms}</g>
                <g stroke="#ffffff" strokeWidth="2.2">{arms}</g>
            </g>
            <circle r="3" fill="#ffffff" stroke="#8fb4e3" strokeWidth="1.2" />
        </svg>
    );
}

function StarShape({ size }) {
    return (
        <svg width={size} height={size} viewBox="0 0 20 20" aria-hidden="true">
            <path d="M10 1 L12.6 7.2 L19.3 7.7 L14.2 12 L15.8 18.6 L10 15 L4.2 18.6 L5.8 12 L0.7 7.7 L7.4 7.2 Z" />
        </svg>
    );
}

function Tree({ onClose }) {
    // ornament positions on the tree (x, y in the 200 × 260 drawing)
    const lights = [
        [100, 62], [86, 80], [114, 84],
        [74, 110], [100, 116], [128, 106],
        [62, 146], [88, 152], [116, 150], [140, 142],
        [52, 184], [78, 192], [104, 188], [130, 194], [152, 182],
    ];
    return (
        <div className={styles.treeWrap}>
            <button type="button" className={styles.close} onClick={onClose} aria-label="Hide Christmas decorations">×</button>
            <svg className={styles.tree} viewBox="0 0 200 260" aria-hidden="true">
                <defs>
                    <linearGradient id="xmLeaf" x1="0" y1="0" x2="1" y2="1">
                        <stop offset="0" stopColor="#2f9e57" />
                        <stop offset="1" stopColor="#13643a" />
                    </linearGradient>
                    <radialGradient id="xmStarGlow">
                        <stop offset="0" stopColor="#fff6b0" stopOpacity="0.9" />
                        <stop offset="1" stopColor="#ffd54a" stopOpacity="0" />
                    </radialGradient>
                </defs>

                {/* snow mound */}
                <ellipse cx="100" cy="248" rx="96" ry="12" fill="#ffffff" />
                <ellipse cx="100" cy="246" rx="96" ry="10" fill="#eef4fb" />

                {/* trunk */}
                <rect x="88" y="214" width="24" height="30" rx="3" fill="#7a4a2a" />

                {/* three layers of branches, with snow on the tips */}
                <g className={styles.branches}>
                    <path d="M100 150 L172 222 Q100 232 28 222 Z" fill="url(#xmLeaf)" />
                    <path d="M28 222 Q100 232 172 222 L166 216 Q100 226 34 216 Z" fill="#ffffff" opacity="0.9" />
                    <path d="M100 98 L156 168 Q100 178 44 168 Z" fill="url(#xmLeaf)" />
                    <path d="M44 168 Q100 178 156 168 L150 162 Q100 172 50 162 Z" fill="#ffffff" opacity="0.9" />
                    <path d="M100 40 L138 112 Q100 120 62 112 Z" fill="url(#xmLeaf)" />
                    <path d="M62 112 Q100 120 138 112 L133 106 Q100 114 67 106 Z" fill="#ffffff" opacity="0.9" />

                    {/* garland */}
                    <path d="M70 96 Q100 108 128 90" className={styles.garland} />
                    <path d="M56 140 Q100 158 146 134" className={styles.garland} />
                    <path d="M42 182 Q100 204 160 176" className={styles.garland} />

                    {/* baubles */}
                    {[[92, 94, '#d93025'], [118, 130, '#2f6fd6'], [70, 128, '#ffc41f'], [134, 172, '#ff5fc8'], [66, 170, '#28c76f'], [100, 168, '#d93025'], [112, 206, '#ffc41f'], [84, 210, '#2f6fd6']].map(([x, y, c]) => (
                        <g key={`b${x}-${y}`}>
                            <circle cx={x} cy={y} r="6.5" fill={c} />
                            <circle cx={x - 2} cy={y - 2.5} r="1.8" fill="#ffffff" opacity="0.7" />
                        </g>
                    ))}
                    {/* small gold stars */}
                    {[[80, 70], [124, 116], [58, 196], [142, 152]].map(([x, y]) => (
                        <path key={`s${x}`} className={styles.treeStar} style={{ transformOrigin: `${x}px ${y}px` }}
                            d={`M${x} ${y - 6} L${x + 1.7} ${y - 1.7} L${x + 6} ${y} L${x + 1.7} ${y + 1.7} L${x} ${y + 6} L${x - 1.7} ${y + 1.7} L${x - 6} ${y} L${x - 1.7} ${y - 1.7} Z`} />
                    ))}
                    {/* candy canes */}
                    {[[146, 200], [56, 150]].map(([x, y]) => (
                        <path key={`c${x}`} d={`M${x} ${y + 14} V${y + 3} q0 -5 5 -5 q5 0 5 5`} fill="none" stroke="#ffffff" strokeWidth="3.4" strokeLinecap="round" />
                    ))}
                    {[[146, 200], [56, 150]].map(([x, y]) => (
                        <path key={`cs${x}`} d={`M${x} ${y + 14} V${y + 3} q0 -5 5 -5 q5 0 5 5`} fill="none" stroke="#e0262b" strokeWidth="3.4" strokeLinecap="round" strokeDasharray="2.5 2.5" />
                    ))}

                    {/* twinkling lights */}
                    {lights.map(([x, y], i) => (
                        <circle key={i} cx={x} cy={y} r="5" className={styles.light}
                            style={{ '--c': LIGHT_COLORS[i % LIGHT_COLORS.length], animationDelay: `${(i * 0.29) % 1.8}s` }} />
                    ))}
                </g>

                {/* star */}
                <circle cx="100" cy="34" r="22" fill="url(#xmStarGlow)" className={styles.starGlow} />
                <path className={styles.star}
                    d="M100 18 L105 30 L118 30 L108 38 L112 51 L100 43 L88 51 L92 38 L82 30 L95 30 Z" />
                {/* little sparkles around the star */}
                {[[76, 22, 0], [124, 20, 0.6], [70, 46, 1.2], [130, 48, 1.8]].map(([x, y, d]) => (
                    <path key={`${x}-${y}`} className={styles.sparkle} style={{ animationDelay: `${d}s`, transformOrigin: `${x}px ${y}px` }}
                        d={`M${x} ${y - 5} L${x + 1.2} ${y - 1.2} L${x + 5} ${y} L${x + 1.2} ${y + 1.2} L${x} ${y + 5} L${x - 1.2} ${y + 1.2} L${x - 5} ${y} L${x - 1.2} ${y - 1.2} Z`} />
                ))}

                {/* gifts (they bounce one after another) */}
                <g className={styles.gift}>
                    <rect x="14" y="222" width="34" height="24" rx="2" fill="#d93025" />
                    <rect x="28" y="222" width="6" height="24" fill="#ffd54a" />
                    <rect x="14" y="230" width="34" height="5" fill="#ffd54a" />
                    <path d="M31 222 q-10 -10 -12 -2 q2 5 12 2 q10 3 12 -2 q-2 -8 -12 2" fill="#ffd54a" />
                </g>
                <g className={styles.gift} style={{ animationDelay: '0.5s' }}>
                    <rect x="150" y="226" width="30" height="20" rx="2" fill="#2f6fd6" />
                    <rect x="162" y="226" width="6" height="20" fill="#ffffff" />
                    <rect x="150" y="233" width="30" height="4" fill="#ffffff" />
                    <path d="M165 226 q-9 -9 -11 -2 q2 4 11 2 q9 2 11 -2 q-2 -7 -11 2" fill="#ffffff" />
                </g>
                <g className={styles.gift} style={{ animationDelay: '1s' }}>
                    <rect x="50" y="232" width="20" height="14" rx="2" fill="#28c76f" />
                    <rect x="58" y="232" width="4" height="14" fill="#ff3b3b" />
                    <path d="M60 232 q-6 -6 -8 -1 q2 3 8 1 q6 1 8 -1 q-2 -5 -8 1" fill="#ff3b3b" />
                </g>
            </svg>
        </div>
    );
}

function Snowman() {
    return (
        <svg className={styles.snowman} viewBox="0 0 90 120" aria-hidden="true">
            {/* body */}
            <circle cx="45" cy="92" r="24" fill="#ffffff" stroke="#d6e2f0" strokeWidth="2" />
            <circle cx="45" cy="56" r="17" fill="#ffffff" stroke="#d6e2f0" strokeWidth="2" />
            <circle cx="45" cy="28" r="13" fill="#ffffff" stroke="#d6e2f0" strokeWidth="2" />
            {/* buttons */}
            <circle cx="45" cy="50" r="2" fill="#2b2b2b" />
            <circle cx="45" cy="58" r="2" fill="#2b2b2b" />
            <circle cx="45" cy="86" r="2.2" fill="#2b2b2b" />
            <circle cx="45" cy="96" r="2.2" fill="#2b2b2b" />
            {/* face */}
            <circle cx="40" cy="25" r="1.8" fill="#2b2b2b" />
            <circle cx="50" cy="25" r="1.8" fill="#2b2b2b" />
            <path d="M45 29 L56 31 L45 32 Z" fill="#ff8a1f" />
            <path d="M39 34 Q45 38 51 34" stroke="#2b2b2b" strokeWidth="1.4" fill="none" strokeLinecap="round" />
            {/* scarf */}
            <path d="M31 40 Q45 46 59 40 L59 45 Q45 51 31 45 Z" fill="#d93025" />
            <path d="M52 44 L56 60 L50 60 L48 45 Z" fill="#b8241c" />
            {/* Santa cap */}
            <path d="M33 17 C34 8 39 2 47 2 C54 2 58 6 59 12 L56 14 C55 9 52 8 49 9 C52 11 53 14 54 17 Z" fill="#e0262b" />
            <path d="M49 9 C52 11 53 14 54 17 L50 17 C50 14 49 11 47 10 Z" fill="#b81d22" />
            <rect x="31" y="15" width="28" height="6" rx="3" fill="#ffffff" />
            <circle cx="58" cy="14" r="3.6" fill="#ffffff" />
            {/* arms: right one waves */}
            <path d="M29 56 L10 46 M16 49 L12 42" stroke="#6b4325" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            <g className={styles.wave}>
                <path d="M61 54 L80 40 M74 44 L80 48" stroke="#6b4325" strokeWidth="2.4" strokeLinecap="round" fill="none" />
            </g>
        </svg>
    );
}

function Santa() {
    return (
        <svg className={styles.santa} viewBox="0 0 100 150" aria-hidden="true">
            {/* boots */}
            <rect x="26" y="132" width="20" height="12" rx="5" fill="#2b2b2b" />
            <rect x="54" y="132" width="20" height="12" rx="5" fill="#2b2b2b" />
            {/* legs */}
            <rect x="30" y="112" width="15" height="24" fill="#d92b2b" />
            <rect x="55" y="112" width="15" height="24" fill="#d92b2b" />
            {/* body */}
            <path d="M22 116 C20 86 30 66 50 66 C70 66 80 86 78 116 Z" fill="#e0262b" />
            <path d="M47 66 h6 v50 h-6 z" fill="#ffffff" />
            <rect x="20" y="110" width="60" height="8" rx="4" fill="#ffffff" />
            {/* belt */}
            <rect x="22" y="94" width="56" height="9" fill="#2b2b2b" />
            <rect x="43" y="92" width="14" height="13" rx="2" fill="none" stroke="#ffc41f" strokeWidth="3" />
            {/* left arm down, holding a little gift */}
            <path d="M26 78 C16 86 14 98 18 104" stroke="#e0262b" strokeWidth="11" strokeLinecap="round" fill="none" />
            <circle cx="18" cy="106" r="5.5" fill="#ffffff" />
            <rect x="6" y="104" width="16" height="13" rx="2" fill="#2f8cff" />
            <rect x="12.5" y="104" width="3" height="13" fill="#ffc41f" />
            {/* right arm waving */}
            <g className={styles.santaWave}>
                <path d="M74 78 C84 72 88 62 86 50" stroke="#e0262b" strokeWidth="11" strokeLinecap="round" fill="none" />
                <circle cx="86" cy="46" r="6" fill="#ffffff" />
            </g>
            {/* head */}
            <circle cx="50" cy="44" r="16" fill="#f6c9a5" />
            {/* beard + moustache */}
            <path d="M33 44 C33 66 42 76 50 76 C58 76 67 66 67 44 C62 52 56 54 50 54 C44 54 38 52 33 44 Z" fill="#ffffff" />
            <path d="M40 52 C44 48 48 49 50 51 C52 49 56 48 60 52 C56 55 52 54 50 52 C48 54 44 55 40 52 Z" fill="#f2f4f7" />
            {/* face */}
            <circle cx="44" cy="41" r="2" fill="#2b2b2b" />
            <circle cx="56" cy="41" r="2" fill="#2b2b2b" />
            <circle cx="50" cy="47" r="3" fill="#e8907a" />
            <circle cx="40" cy="47" r="2.6" fill="#f3a3a3" opacity="0.6" />
            <circle cx="60" cy="47" r="2.6" fill="#f3a3a3" opacity="0.6" />
            {/* cap */}
            <path d="M33 34 C34 18 42 10 52 10 C62 10 69 16 72 26 L68 29 C66 22 62 20 58 21 C61 25 63 30 64 34 Z" fill="#e0262b" />
            <path d="M58 21 C61 25 63 30 64 34 L59 34 C59 30 58 25 55 22 Z" fill="#b81d22" />
            <rect x="31" y="31" width="38" height="8" rx="4" fill="#ffffff" />
            <circle cx="71" cy="28" r="5" fill="#ffffff" />
        </svg>
    );
}

function Ground() {
    return (
        <svg className={styles.ground} viewBox="0 0 1200 24" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 14 Q60 4 120 12 T240 10 T360 13 T480 9 T600 12 T720 10 T840 13 T960 9 T1080 12 T1200 10 V24 H0 Z" fill="#ffffff" />
            <path d="M0 14 Q60 4 120 12 T240 10 T360 13 T480 9 T600 12 T720 10 T840 13 T960 9 T1080 12 T1200 10"
                fill="none" stroke="rgba(60, 100, 170, 0.25)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
        </svg>
    );
}

function Lights({ top, topMobile }) {
    const count = 24;
    return (
        <div className={styles.lights} style={{ '--top': `${top}px`, '--top-m': `${topMobile}px` }} aria-hidden="true">
            <svg className={styles.wire} viewBox="0 0 240 20" preserveAspectRatio="none">
                <path d={Array.from({ length: count }, (_, i) => `${i === 0 ? 'M0 3' : ''} Q${i * 10 + 5} 16 ${i * 10 + 10} 3`).join(' ')} />
            </svg>
            <ul className={styles.bulbs}>
                {Array.from({ length: count }, (_, i) => (
                    <li key={i} style={{ '--c': BULB_COLORS[i % BULB_COLORS.length], animationDelay: `${(i * 0.23) % 1.6}s` }}>
                        <i />
                    </li>
                ))}
            </ul>
        </div>
    );
}

function Sleigh() {
    return (
        <div className={styles.sleighTrack} aria-hidden="true">
            <svg className={styles.sleigh} viewBox="-120 0 440 80">
                {/* sparkle trail behind the sleigh */}
                {[[-110, 40, 1.6, 0], [-86, 52, 2.2, 0.3], [-62, 36, 1.8, 0.6], [-40, 48, 2.6, 0.15], [-20, 30, 2, 0.45], [-4, 44, 1.6, 0.75]].map(([x, y, r, d]) => (
                    <circle key={x} cx={x} cy={y} r={r} className={styles.dust} style={{ animationDelay: `${d}s` }} />
                ))}
                {/* drawing is mirrored so the reindeer lead (flying left → right) */}
                <g transform="translate(320 0) scale(-1 1)">
                    {/* reindeer */}
                    {[0, 62, 124].map((x) => (
                        <g key={x} transform={`translate(${x} 18)`} fill="#5a3a22">
                            <ellipse cx="26" cy="24" rx="18" ry="8" />
                            <circle cx="46" cy="14" r="6" />
                            <path d="M44 8 l-4 -10 M48 8 l4 -10 M42 0 l-5 -2 M50 0 l5 -2" stroke="#5a3a22" strokeWidth="2" fill="none" />
                            <path d="M14 30 l-4 12 M22 31 l2 12 M32 31 l-2 12 M38 30 l4 12" stroke="#5a3a22" strokeWidth="3" />
                        </g>
                    ))}
                    <circle cx="52" cy="31" r="3" fill="#ff3b3b" className={styles.nose} />
                    {/* reins */}
                    <path d="M200 40 Q120 56 52 34" stroke="#c9a227" strokeWidth="1.5" fill="none" />
                    {/* sleigh */}
                    <path d="M200 30 h70 q14 0 14 14 v10 h-80 q-10 0 -10 -10 z" fill="#d93025" />
                    <path d="M196 64 h96 q10 0 14 -8" stroke="#c9a227" strokeWidth="3" fill="none" />
                    {/* sack + Santa */}
                    <circle cx="262" cy="24" r="14" fill="#8a5a2b" />
                    <circle cx="232" cy="18" r="8" fill="#f4c7a1" />
                    <path d="M224 16 q8 -16 18 0 z" fill="#d93025" />
                    <circle cx="243" cy="9" r="3" fill="#ffffff" />
                    <path d="M226 22 q6 10 12 0" fill="#ffffff" />
                    <rect x="222" y="26" width="20" height="10" rx="3" fill="#d93025" />
                </g>
            </svg>
        </div>
    );
}

export default function ChristmasEffects({
    flakes = 35, showTree = true, showSanta = true, showSnowman = true, showSleigh = true, showGround = true,
    showLights = true, lightsTop = 0, lightsTopMobile, stars = 4, caps = 2,
}) {
    const [mounted, setMounted] = useState(false);
    const [hidden, setHidden] = useState(false);
    const [reduce, setReduce] = useState(false);
    const [count, setCount] = useState(flakes);
    const [phone, setPhone] = useState(false);

    useEffect(() => {
        try {
            // ?xmas=1 in the address shows the decorations again after the × was clicked
            if (new URLSearchParams(window.location.search).get('xmas') === '1') window.localStorage.removeItem(HIDE_KEY);
            setHidden(window.localStorage.getItem(HIDE_KEY) === '1');
        } catch { /* storage blocked: just show it */ }
        setReduce(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
        const small = window.innerWidth < 640;
        setPhone(small);
        setCount(small ? Math.round(flakes / 2) : flakes);
        setMounted(true);
    }, [flakes]);

    // random positions are made on the client only (no hydration mismatch)
    const snow = useMemo(() => (mounted ? makeFlakes(count) : []), [mounted, count]);
    const starList = useMemo(() => (mounted ? makeStars(phone ? Math.round(stars / 2) : stars) : []), [mounted, phone, stars]);
    const capList = useMemo(() => (mounted ? makeCaps(phone ? Math.round(caps / 2) : caps) : []), [mounted, phone, caps]);

    if (!mounted || hidden) return null;

    const hide = () => {
        try { window.localStorage.setItem(HIDE_KEY, '1'); } catch { /* ignore */ }
        setHidden(true);
    };

    return createPortal(
        <>

            {/* <ChristmasEffects lightsTop={70} lightsTopMobile={60} flakes={10} caps={2} stars={1} /> */}
            {/* lights belong to the page (scroll away with the header) */}
            {showLights && (
                <div className={reduce ? styles.still : undefined}>
                    <Lights top={lightsTop} topMobile={lightsTopMobile ?? lightsTop} />
                </div>
            )}
            {/* everything else floats over the screen */}
            <div className={`${styles.layer} ${reduce ? styles.still : ''}`}>
                {!reduce && (
                    <div className={styles.snow} aria-hidden="true">
                        {snow.map((f) => (
                            <span key={f.id} className={styles.flake}
                                style={{
                                    left: `${f.left}vw`,
                                    animationDuration: `${f.fall}s`,
                                    animationDelay: `${f.delay}s`,
                                }}>
                                <span className={f.star ? styles.flakeStar : styles.flakeDot}
                                    style={{
                                        width: f.star ? undefined : `${f.size}px`,
                                        height: f.star ? undefined : `${f.size}px`,
                                        opacity: f.opacity,
                                        filter: f.blur ? `blur(${f.blur}px)` : undefined,
                                        animationDuration: `${f.sway}s`,
                                        '--drift': `${f.drift}px`,
                                    }}>
                                    {f.star ? <Snowflake size={f.size} /> : null}
                                </span>
                            </span>
                        ))}
                        {starList.map((st) => (
                            <span key={st.id} className={styles.flake}
                                style={{ left: `${st.left}vw`, animationDuration: `${st.fall}s`, animationDelay: `${st.delay}s` }}>
                                <span className={styles.fallStar} style={{ animationDuration: `${st.sway}s`, '--drift': `${st.drift}px` }}>
                                    <StarShape size={st.size} />
                                </span>
                            </span>
                        ))}
                        {capList.map((c) => (
                            <span key={c.id} className={styles.flake}
                                style={{ left: `${c.left}vw`, animationDuration: `${c.fall}s`, animationDelay: `${c.delay}s` }}>
                                <span className={styles.cap} style={{ animationDuration: `${c.sway}s`, '--drift': `${c.drift}px` }}>
                                    <SantaCap size={c.size} />
                                </span>
                            </span>
                        ))}
                    </div>
                )}
                {/* {showSleigh && !reduce && <Sleigh />} */}
                {showGround && <Ground />}
                {showSanta && <Santa />}
                {showSnowman && <Snowman />}
                {showTree && <Tree onClose={hide} />}
                {!showTree && (
                    <button type="button" className={`${styles.close} ${styles.closeAlone}`} onClick={hide} aria-label="Hide Christmas decorations">×</button>
                )}
            </div>
        </>,
        document.body,
    );
}