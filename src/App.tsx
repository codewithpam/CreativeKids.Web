import { useState, type ReactNode } from 'react';
import './App.css';

type ShapeCategory = 'basic' | 'random';
type BasicShapeType = 'oval' | 'circle' | 'triangle' | 'square' | 'rectangle';
type RandomDistribution = 'same' | 'unique';

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** Generates a random open-ended SVG path inside a 180x130 viewBox */
function generateRandomStarterPath(): string {
  const style = randomBetween(1, 3);

  // Style 1: Flowing smooth S-curve / organic loop (Cubic Bezier)
  if (style === 1) {
    const startX = randomBetween(28, 48);
    const startY = randomBetween(35, 95);
    const c1x = randomBetween(55, 85);
    const c1y = randomBetween(15, 115);
    const c2x = randomBetween(95, 125);
    const c2y = randomBetween(15, 115);
    const endX = randomBetween(132, 154);
    const endY = randomBetween(35, 95);
    return `M ${startX} ${startY} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${endX} ${endY}`;
  }

  // Style 2: Mixed sharp angles + curved bend (Jagged + Quadratic)
  if (style === 2) {
    const p1x = randomBetween(26, 40);
    const p1y = randomBetween(65, 95);
    const p2x = randomBetween(55, 72);
    const p2y = randomBetween(28, 55);
    const p3x = randomBetween(85, 102);
    const p3y = randomBetween(65, 98);
    const ctrlX = randomBetween(115, 132);
    const ctrlY = randomBetween(20, 50);
    const endX = randomBetween(140, 156);
    const endY = randomBetween(55, 90);
    return `M ${p1x} ${p1y} L ${p2x} ${p2y} L ${p3x} ${p3y} Q ${ctrlX} ${ctrlY}, ${endX} ${endY}`;
  }

  // Style 3: Open swirl / hook curve
  const cx = randomBetween(82, 98);
  const cy = randomBetween(58, 72);
  const r1 = randomBetween(18, 26);
  const r2 = randomBetween(34, 44);
  const tailX = randomBetween(130, 152);
  const tailY = randomBetween(32, 96);
  return `M ${cx} ${cy} Q ${cx + r1} ${cy - r1}, ${cx + r1} ${cy + 6} Q ${cx + r1} ${cy + r2}, ${cx - r1} ${cy + r1} Q ${cx - r2} ${cy - 10}, ${cx} ${cy - r2} Q ${cx + r2} ${cy - r2}, ${tailX} ${tailY}`;
}

function generateFourRandomPaths(): string[] {
  const uniquePaths = new Set<string>();
  let guard = 0;

  while (uniquePaths.size < 4 && guard < 40) {
    uniquePaths.add(generateRandomStarterPath());
    guard++;
  }

  while (uniquePaths.size < 4) {
    uniquePaths.add(`${generateRandomStarterPath()} `);
  }

  return Array.from(uniquePaths);
}

function renderBasicExamples(
  shape: BasicShapeType,
  fill: string,
  pen: string
): { title: string; svg: ReactNode }[] {
  if (shape === 'oval') {
    return [
      {
        title: 'Pineapple',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <path d="M126 42 L144 22 L138 48 L160 36 L144 56 L164 56 L142 66" fill="#2e7d32" stroke={pen} strokeWidth="2.5" strokeLinejoin="round" />
            <ellipse cx="82" cy="68" rx="52" ry="34" fill={fill} stroke={pen} strokeWidth="3" />
            <path d="M46 50 L118 86 M46 86 L118 50 M62 38 L108 98 M62 92 L108 38" stroke={pen} strokeWidth="1.8" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        title: 'Fried Egg',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <path d="M36 66 C34 42, 62 30, 92 34 C124 30, 150 46, 146 70 C144 92, 116 102, 86 98 C56 102, 38 88, 36 66 Z" fill="#ffffff" stroke={pen} strokeWidth="3" />
            <ellipse cx="90" cy="66" rx="30" ry="20" fill={fill} stroke={pen} strokeWidth="2.5" />
          </svg>
        ),
      },
    ];
  }

  if (shape === 'circle') {
    return [
      {
        title: 'Happy Sun',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <circle cx="90" cy="65" r="34" fill={fill} stroke={pen} strokeWidth="3" />
            <path d="M90 16 V26 M90 104 V114 M41 65 H51 M129 65 H139 M55 30 L62 37 M118 93 L125 100 M125 30 L118 37 M62 93 L55 100" stroke={pen} strokeWidth="3" strokeLinecap="round" />
            <circle cx="80" cy="60" r="3" fill={pen} />
            <circle cx="100" cy="60" r="3" fill={pen} />
            <path d="M80 73 Q90 82 100 73" fill="none" stroke={pen} strokeWidth="2.5" strokeLinecap="round" />
          </svg>
        ),
      },
      {
        title: 'Hot Air Balloon',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <circle cx="90" cy="54" r="34" fill={fill} stroke={pen} strokeWidth="3" />
            <path d="M74 84 L80 102 M106 84 L100 102" stroke={pen} strokeWidth="2.2" />
            <rect x="78" y="102" width="24" height="14" rx="2" fill="#d97706" stroke={pen} strokeWidth="2.2" />
          </svg>
        ),
      },
    ];
  }

  if (shape === 'triangle') {
    return [
      {
        title: 'Sailboat',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <polygon points="90,22 52,82 128,82" fill={fill} stroke={pen} strokeWidth="3" strokeLinejoin="round" />
            <path d="M40 88 H140 L126 108 H54 Z" fill="#94a3b8" stroke={pen} strokeWidth="2.5" />
          </svg>
        ),
      },
      {
        title: 'Ice Cream Cone',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <circle cx="90" cy="44" r="24" fill="#f9a8d4" stroke={pen} strokeWidth="2.5" />
            <polygon points="64,54 116,54 90,112" fill={fill} stroke={pen} strokeWidth="3" strokeLinejoin="round" />
          </svg>
        ),
      },
    ];
  }

  if (shape === 'square') {
    return [
      {
        title: 'Gift Box',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <rect x="56" y="42" width="68" height="68" fill={fill} stroke={pen} strokeWidth="3" />
            <path d="M90 42 V110 M56 76 H124" stroke={pen} strokeWidth="4" />
            <path d="M90 42 C74 22, 62 34, 90 42 C118 34, 106 22, 90 42" fill="none" stroke={pen} strokeWidth="3" />
          </svg>
        ),
      },
      {
        title: 'Cute Robot',
        svg: (
          <svg viewBox="0 0 180 130" className="oval-svg">
            <line x1="90" y1="22" x2="90" y2="38" stroke={pen} strokeWidth="3" />
            <circle cx="90" cy="18" r="5" fill="#ef4444" stroke={pen} strokeWidth="2" />
            <rect x="56" y="38" width="68" height="68" rx="6" fill={fill} stroke={pen} strokeWidth="3" />
            <circle cx="76" cy="64" r="6" fill="#ffffff" stroke={pen} strokeWidth="2.5" />
            <circle cx="104" cy="64" r="6" fill="#ffffff" stroke={pen} strokeWidth="2.5" />
            <rect x="74" y="84" width="32" height="8" rx="3" fill="#ffffff" stroke={pen} strokeWidth="2" />
          </svg>
        ),
      },
    ];
  }

  return [
    {
      title: 'School Bus',
      svg: (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <rect x="34" y="40" width="112" height="54" rx="6" fill={fill} stroke={pen} strokeWidth="3" />
          <rect x="46" y="50" width="22" height="18" fill="#e0f2fe" stroke={pen} strokeWidth="2" />
          <rect x="76" y="50" width="22" height="18" fill="#e0f2fe" stroke={pen} strokeWidth="2" />
          <rect x="106" y="50" width="26" height="18" fill="#e0f2fe" stroke={pen} strokeWidth="2" />
          <circle cx="60" cy="96" r="11" fill="#1e293b" stroke={pen} strokeWidth="2.5" />
          <circle cx="120" cy="96" r="11" fill="#1e293b" stroke={pen} strokeWidth="2.5" />
        </svg>
      ),
    },
    {
      title: 'Postcard Envelope',
      svg: (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <rect x="34" y="38" width="112" height="64" rx="4" fill={fill} stroke={pen} strokeWidth="3" />
          <path d="M36 40 L90 76 L144 40" fill="none" stroke={pen} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      ),
    },
  ];
}

function renderRandomExamples(pen: string): { title: string; svg: ReactNode }[] {
  return [
    {
      title: 'Garden Snail (from a swirl)',
      svg: (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <path d="M34 94 H136 C146 94, 150 82, 142 74 C136 68, 128 74, 126 84 H44 Z" fill="#bbf7d0" stroke={pen} strokeWidth="2.5" />
          <path d="M84 74 C96 74, 102 62, 92 54 C82 46, 68 54, 68 68 C68 82, 84 90, 102 86" fill="none" stroke={pen} strokeWidth="3" strokeLinecap="round" />
          <line x1="138" y1="72" x2="144" y2="58" stroke={pen} strokeWidth="2.2" />
          <line x1="145" y1="75" x2="154" y2="62" stroke={pen} strokeWidth="2.2" />
        </svg>
      ),
    },
    {
      title: 'Ocean Wave & Whale',
      svg: (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <path d="M28 84 Q56 64, 84 84 T140 84" fill="none" stroke={pen} strokeWidth="3.2" strokeLinecap="round" />
          <path d="M62 68 C62 46, 104 46, 112 68 Z" fill="#bae6fd" stroke={pen} strokeWidth="2.5" />
          <path d="M88 46 Q82 32, 74 36 M88 46 Q94 32, 102 36" fill="none" stroke={pen} strokeWidth="2.2" strokeLinecap="round" />
        </svg>
      ),
    },
  ];
}

export function App() {
  const [category, setCategory] = useState<ShapeCategory>('basic');
  const [basicShape, setBasicShape] = useState<BasicShapeType>('oval');
  const [randomDistribution, setRandomDistribution] = useState<RandomDistribution>('same');
  const [randomPaths, setRandomPaths] = useState<string[]>(() => generateFourRandomPaths());
  const [fillColor, setFillColor] = useState<string>('#fde047');
  const [penColor, setPenColor] = useState<string>('#334155');

  const isRandomMode = category === 'random';

  const handleCategoryChange = (nextCategory: ShapeCategory) => {
    setCategory(nextCategory);
    if (nextCategory === 'random') {
      setRandomPaths(generateFourRandomPaths());
    }
  };

  const handleRegenerateRandom = () => {
    setRandomPaths(generateFourRandomPaths());
  };

  const examples = isRandomMode
    ? renderRandomExamples(penColor)
    : renderBasicExamples(basicShape, fillColor, penColor);

  const renderStarterShape = (slotIndex: number) => {
    if (isRandomMode) {
      const pathData =
        randomDistribution === 'unique' ? randomPaths[slotIndex] : randomPaths[0];

      return (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <path
            d={pathData}
            fill="none"
            stroke={penColor}
            strokeWidth="3.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    }

    if (basicShape === 'circle') {
      return (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <circle cx="90" cy="65" r="36" fill={fillColor} stroke={penColor} strokeWidth="3" />
        </svg>
      );
    }

    if (basicShape === 'triangle') {
      return (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <polygon points="90,24 44,102 136,102" fill={fillColor} stroke={penColor} strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    }

    if (basicShape === 'square') {
      return (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <rect x="54" y="29" width="72" height="72" fill={fillColor} stroke={penColor} strokeWidth="3" />
        </svg>
      );
    }

    if (basicShape === 'rectangle') {
      return (
        <svg viewBox="0 0 180 130" className="oval-svg">
          <rect x="34" y="37" width="112" height="56" fill={fillColor} stroke={penColor} strokeWidth="3" />
        </svg>
      );
    }

    return (
      <svg viewBox="0 0 180 130" className="oval-svg">
        <ellipse cx="90" cy="65" rx="54" ry="35" fill={fillColor} stroke={penColor} strokeWidth="3" />
      </svg>
    );
  };

  return (
    <div className="page-wrapper">
      <header className="toolbar no-print" style={{ flexDirection: 'column', alignItems: 'stretch' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: '12px' }}>
          <div>
            <h1>Creative Kids Shape Studio</h1>
            <p>Pick a shape style and colors — 2 ideas done for you, 4 open spaces to imagine.</p>
          </div>
          <button type="button" className="print-btn" onClick={() => window.print()}>
            Print A4 Sheet
          </button>
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '18px', paddingTop: '10px', borderTop: '1px solid #e2e8f0', alignItems: 'flex-end' }}>
          {/* 1. Shape Mode */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>
              1. Shape Mode
            </label>
            <select
              value={category}
              onChange={(e) => handleCategoryChange(e.target.value as ShapeCategory)}
              style={{ padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
            >
              <option value="basic">Basic Closed Shapes</option>
              <option value="random">Random Open Shape</option>
            </select>
          </div>

          {/* 2. Starter Shape */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>
              2. Starter Shape
            </label>
            {isRandomMode ? (
              <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '8px' }}>
                <button
                  type="button"
                  onClick={handleRegenerateRandom}
                  style={{
                    padding: '7px 14px',
                    borderRadius: '6px',
                    border: '1px solid #2563eb',
                    background: '#2563eb',
                    color: '#ffffff',
                    fontWeight: 600,
                    cursor: 'pointer',
                  }}
                >
                  New Random Shape
                </button>

                <div
                  role="group"
                  aria-label="Random shape distribution mode"
                  style={{
                    display: 'inline-flex',
                    border: '1px solid #cbd5e1',
                    borderRadius: '6px',
                    overflow: 'hidden',
                    background: '#ffffff',
                  }}
                >
                  <button
                    type="button"
                    onClick={() => setRandomDistribution('same')}
                    style={{
                      padding: '7px 11px',
                      border: 'none',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: randomDistribution === 'same' ? '#0f172a' : '#ffffff',
                      color: randomDistribution === 'same' ? '#ffffff' : '#0f172a',
                    }}
                  >
                    Same Shape x4
                  </button>
                  <button
                    type="button"
                    onClick={() => setRandomDistribution('unique')}
                    style={{
                      padding: '7px 11px',
                      border: 'none',
                      borderLeft: '1px solid #cbd5e1',
                      fontSize: '0.8rem',
                      fontWeight: 600,
                      cursor: 'pointer',
                      background: randomDistribution === 'unique' ? '#0f172a' : '#ffffff',
                      color: randomDistribution === 'unique' ? '#ffffff' : '#0f172a',
                    }}
                  >
                    4 Unique Shapes
                  </button>
                </div>
              </div>
            ) : (
              <select
                value={basicShape}
                onChange={(e) => setBasicShape(e.target.value as BasicShapeType)}
                style={{ padding: '7px 10px', borderRadius: '6px', border: '1px solid #cbd5e1' }}
              >
                <option value="oval">Oval</option>
                <option value="circle">Circle</option>
                <option value="triangle">Triangle</option>
                <option value="square">Square</option>
                <option value="rectangle">Rectangle</option>
              </select>
            )}
          </div>

          {/* 3. Fill Color Picker (Disabled when Random Open Shape is selected) */}
          <div style={{ opacity: isRandomMode ? 0.5 : 1 }}>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>
              3. Fill Color {isRandomMode && '(Disabled for open lines)'}
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="color"
                value={fillColor}
                disabled={isRandomMode}
                onChange={(e) => setFillColor(e.target.value)}
                aria-label="Fill Color"
                style={{
                  width: '42px',
                  height: '34px',
                  padding: '2px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: isRandomMode ? 'not-allowed' : 'pointer',
                }}
              />
              <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#475569' }}>
                {isRandomMode ? 'None' : fillColor.toUpperCase()}
              </span>
            </div>
          </div>

          {/* 4. Pen Color Picker */}
          <div>
            <label style={{ display: 'block', fontSize: '0.78rem', fontWeight: 700, marginBottom: '4px' }}>
              4. Pen Color
            </label>
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <input
                type="color"
                value={penColor}
                onChange={(e) => setPenColor(e.target.value)}
                aria-label="Pen Color"
                style={{
                  width: '42px',
                  height: '34px',
                  padding: '2px',
                  borderRadius: '6px',
                  border: '1px solid #cbd5e1',
                  background: '#ffffff',
                  cursor: 'pointer',
                }}
              />
              <span style={{ fontSize: '0.8rem', fontFamily: 'monospace', color: '#475569' }}>
                {penColor.toUpperCase()}
              </span>
            </div>
          </div>
        </div>
      </header>

      <main className="a4-sheet">
        <div className="sheet-header">
          <h2>What Can This Shape Become?</h2>
          <span>2 ideas done • 4 for your imagination</span>
        </div>

        <section className="oval-grid">
          {examples.map((ex, idx) => (
            <article key={ex.title} className="oval-card is-example">
              <div className="card-badge">Example {idx + 1}</div>
              <div className="artwork-box">{ex.svg}</div>
              <p className="card-caption">{ex.title}</p>
            </article>
          ))}

          {[0, 1, 2, 3].map((slotIndex) => (
            <article key={slotIndex} className="oval-card is-blank">
              <div className="card-badge">Your Turn {slotIndex + 1}</div>
              <div className="artwork-box">{renderStarterShape(slotIndex)}</div>
              <p className="card-caption">Draw what you see!</p>
            </article>
          ))}
        </section>
      </main>
    </div>
  );
}

export default App;