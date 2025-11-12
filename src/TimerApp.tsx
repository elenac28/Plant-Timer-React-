import React, { useEffect, useRef, useState } from 'react';
import { startSeedlingAnimation, stopAnimation } from './PlantTimerApp';


// --- Constants ---
const frameWidth = 480;
const frameHeight = 480;
const numFrames = 2;

// --- Main Component ---
const TimerApp: React.FC = () => {
  // --- Timer State ---
  const [isRunning, setIsRunning] = useState(false);
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);
  const [remaining, setRemaining] = useState(0);
  const [hasStarted, setHasStarted] = useState(false);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // --- Sprite Animation State ---
  const spriteRef = useRef<HTMLDivElement>(null);

  // Seedling
  const [seedlingFrame,setSeedlingFrame] = useState(0);
  const seedlingIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Seedling Growth
  const [growthFrame, setGrowthFrame] = useState(0);
  const [showGrowth, setShowGrowth] = useState(false);
  const [hasPlayedGrowth, setHasPlayedGrowth] = useState(false);
  const growthIntervalRef = useRef<NodeJS.Timeout | null>(null);


  // Small Plant
  const [plantFrame, setPlantFrame] = useState(0);
  const plantIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Small Plant Growth
  const [smallGrowthFrame, setSmallGrowthFrame] = useState(0);
  const [showSmallGrowth, setShowSmallGrowth] = useState(false);
  const [hasPlayedSmallGrowth, setHasPlayedSmallGrowth] = useState(false);
  const smallGrowthIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Medium Plant
  const [mediumPlantFrame, setMediumPlantFrame] = useState(0);
  const mediumPlantIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Medium Plant Growth
  const [mediumGrowthFrame, setMediumGrowthFrame] = useState(0);
  const [showMediumGrowth, setShowMediumGrowth] = useState(false);
  const [hasPlayedMediumGrowth, setHasPlayedMediumGrowth] = useState(false);
  const mediumGrowthIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Large Plant
  const [largePlantFrame, setLargePlantFrame] = useState(0);
  const largePlantIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Flower Blossom
  const [flowerFrame, setFlowerFrame] = useState(0);
  const flowerIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // --- Derived Values ---
  const duration = hours * 3600 + minutes * 60;
  const percentElapsed = duration > 0 ? 1 - remaining / duration : 0;

  // --- Background Animation (runs always) ---
  useEffect(() => {
    if (spriteRef.current) {
      const sprite = spriteRef.current;
      sprite.style.backgroundImage = "url('Background sprite.png')";
      sprite.style.backgroundSize = '960px 480px';
      sprite.style.backgroundPosition = '0 0';
      sprite.style.imageRendering = 'pixelated';

      const interval = startSeedlingAnimation(sprite, frameWidth);
      return () => stopAnimation(interval);
    }
  }, []);

  // --- Seedling Growth Animation at 25% ---
  // Seedling Growth: trigger when we hit 25–50%
  useEffect(() => {
    if (
        percentElapsed >= 0.25 &&
        percentElapsed < 0.5 &&
        !hasPlayedGrowth
    ) {
      setShowGrowth(true);
      setGrowthFrame(0);
      setHasPlayedGrowth(true);
    }

    // Optional: reset if timer is reset or rewound
    if (percentElapsed < 0.25 && hasPlayedGrowth) {
      setHasPlayedGrowth(false);
    }
  }, [percentElapsed, hasPlayedGrowth]);

  // Seedling Growth: animate frames while showGrowth is true
  useEffect(() => {
    if (!showGrowth) return;

    growthIntervalRef.current = setInterval(() => {
      setGrowthFrame(f => {
        if (f < 5) {
          return f + 1;
        } else {
          // Stop at last frame, then hide growth after a short delay
          clearInterval(growthIntervalRef.current!);
          setTimeout(() => {
            setShowGrowth(false);
          }, 500);
          return 5;
        }
      });
    }, 500);

    return () => {
      if (growthIntervalRef.current) {
        clearInterval(growthIntervalRef.current);
      }
    };
  }, [showGrowth]);



  // --- Small Plant Idle Animation ---
  useEffect(() => {
    if (
      percentElapsed >= 0.25 &&
      percentElapsed < 0.5 &&
      !showGrowth
    ) {
      plantIntervalRef.current = setInterval(() => {
        setPlantFrame(f => (f + 1) % 4);
      }, 500);
    } else if (plantIntervalRef.current) {
      clearInterval(plantIntervalRef.current);
      setPlantFrame(0);
    }
    return () => {
      if (plantIntervalRef.current) clearInterval(plantIntervalRef.current);
    };
  }, [percentElapsed, showGrowth]);

  // --- Seedling Idle Animation ---
  useEffect(() => {
    if (isRunning || remaining > 0) {
      seedlingIntervalRef.current = setInterval(() => {
        setSeedlingFrame(f => (f + 1) % 2);
      }, 500);
    } else if (seedlingIntervalRef.current) {
      clearInterval(seedlingIntervalRef.current);
      setSeedlingFrame(0);
    }
    return () => {
      if (seedlingIntervalRef.current) clearInterval(seedlingIntervalRef.current);
    };
  }, [isRunning, remaining]);

  // --- Small Plant Growth Animation (7 frames) at 50% ---
  useEffect(() => {
    if (
      percentElapsed >= 0.5 &&
      percentElapsed < 0.75 &&
      !hasPlayedSmallGrowth
    ) {
      setShowSmallGrowth(true);
      setHasPlayedSmallGrowth(true);
    }
    if (percentElapsed < 0.5 || percentElapsed >= 0.75) {
      setShowSmallGrowth(false);
      setSmallGrowthFrame(0);
      setHasPlayedSmallGrowth(false);
      if (smallGrowthIntervalRef.current) clearInterval(smallGrowthIntervalRef.current);
    }
  }, [percentElapsed, hasPlayedSmallGrowth]);

  // --- Animate Small Plant Growth Frames ---
  useEffect(() => {
    if (showSmallGrowth) {
      smallGrowthIntervalRef.current = setInterval(() => {
        setSmallGrowthFrame(prev => {
          const next = prev + 1;
          if (next >= 6) {
            clearInterval(smallGrowthIntervalRef.current!);
            setTimeout(() => {
              setShowSmallGrowth(false);
              setSmallGrowthFrame(0);
            }, 500);
          }
          return next;
        });
      }, 500);
    }
    return () => {
      if (smallGrowthIntervalRef.current) clearInterval(smallGrowthIntervalRef.current);
    };
  }, [showSmallGrowth]);

  // --- Medium Plant Idle Animation (loop) between 50% and 75% ---
  useEffect(() => {
    if (
      percentElapsed >= 0.5 &&
      percentElapsed < 0.75 &&
      !showSmallGrowth
    ) {
      mediumPlantIntervalRef.current = setInterval(() => {
        setMediumPlantFrame(f => (f + 1) % 4);
      }, 500);
    } else if (mediumPlantIntervalRef.current) {
      clearInterval(mediumPlantIntervalRef.current);
      setMediumPlantFrame(0);
    }
    return () => {
      if (mediumPlantIntervalRef.current) clearInterval(mediumPlantIntervalRef.current);
    };
  }, [percentElapsed, showSmallGrowth]);

  // --- Medium Plant Growth Animation (3 frames) at 75% ---
  useEffect(() => {
    if (
      percentElapsed >= 0.75 &&
      percentElapsed < 1 &&
      !hasPlayedMediumGrowth
    ) {
      setShowMediumGrowth(true);
      setHasPlayedMediumGrowth(true);
    }
    if (percentElapsed < 0.75 || percentElapsed >= 1) {
      setShowMediumGrowth(false);
      setMediumGrowthFrame(0);
      setHasPlayedMediumGrowth(false);
      if (mediumGrowthIntervalRef.current) clearInterval(mediumGrowthIntervalRef.current);
    }
  }, [percentElapsed, hasPlayedMediumGrowth]);

  // --- Animate Medium Plant Growth Frames ---
  useEffect(() => {
    if (showMediumGrowth) {
      mediumGrowthIntervalRef.current = setInterval(() => {
        setMediumGrowthFrame(prev => {
          const next = prev + 1;
          if (next >= 2) {
            clearInterval(mediumGrowthIntervalRef.current!);
            setTimeout(() => {
              setShowMediumGrowth(false);
              setMediumGrowthFrame(0);
            }, 500);
          }
          return next;
        });
      }, 500);
    }
    return () => {
      if (mediumGrowthIntervalRef.current) clearInterval(mediumGrowthIntervalRef.current);
    };
  }, [showMediumGrowth]);

  // --- Large Plant Idle Animation (loop) between 75% and 100% ---
  useEffect(() => {
    if (
      percentElapsed >= 0.75 &&
      percentElapsed < 1 &&
      !showMediumGrowth
    ) {
      largePlantIntervalRef.current = setInterval(() => {
        setLargePlantFrame(f => (f + 1) % 2);
      }, 500);
    } else if (largePlantIntervalRef.current) {
      clearInterval(largePlantIntervalRef.current);
      setLargePlantFrame(0);
    }
    return () => {
      if (largePlantIntervalRef.current) clearInterval(largePlantIntervalRef.current);
    };
  }, [percentElapsed, showMediumGrowth]);

  // --- Flower Blossom Animation: Play all frames once, then loop last 3 frames ---
  useEffect(() => {
    if (remaining === 0 && hasStarted) {
      setFlowerFrame(0);
      let frame = 0;
      flowerIntervalRef.current = setInterval(() => {
        frame++;
        if (frame < 9) {
          setFlowerFrame(frame);
        } else {
          clearInterval(flowerIntervalRef.current!);
          let loopFrame = 6;
          setFlowerFrame(loopFrame);
          flowerIntervalRef.current = setInterval(() => {
            loopFrame = loopFrame === 8 ? 6 : loopFrame + 1;
            setFlowerFrame(loopFrame);
          }, 500);
        }
      }, 500);
    } else {
      if (flowerIntervalRef.current) clearInterval(flowerIntervalRef.current);
      setFlowerFrame(0);
    }
    return () => {
      if (flowerIntervalRef.current) clearInterval(flowerIntervalRef.current);
    };
  }, [remaining, hasStarted]);

  // --- Timer Countdown Logic ---
  useEffect(() => {
    if (isRunning && remaining > 0) {
      intervalRef.current = setInterval(() => {
        setRemaining(prev => {
          if (prev <= 1) {
            setIsRunning(false);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    } else if (!isRunning && intervalRef.current) {
      clearInterval(intervalRef.current);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, remaining]);

  // --- Helper: Format Time as HH:MM:SS ---
  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return [h, m, s].map(v => v.toString().padStart(2, '0')).join(':');
  };

  // --- Start/Pause Button Handler ---
  const handleStartPause = () => {
    if (!isRunning) {
      if (remaining === 0) {
        setRemaining(hours * 3600 + minutes * 60);
        setHasStarted(true);
      }
      setIsRunning(true);
    } else {
      setIsRunning(false);
    }
  };

  // --- Render ---
  return (
    <div
      style={{
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
        backgroundColor: '#cff5c5',
      }}
      className="timer-app-container"
    >
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <div style={{ position: 'relative', width: `480px`, height: `480px` }}>
          {/* --- Background Sprite --- */}
          <div
            ref={spriteRef}
            style={{
              width: '100%',
              height: '100%',
              backgroundImage: "url('Background sprite.png')",
              backgroundSize: `${frameWidth * numFrames}px ${frameHeight}px`,
              backgroundPosition: '0 0',
              imageRendering: 'pixelated',
            }}>
              {/* --- Seedling Sprite (0-25%) --- */}
              {(isRunning || remaining > 0) &&
                percentElapsed < 0.25 && (
                  <div
                    style={{
                      position: 'absolute',
                      left: '50%',
                      bottom: '5px',
                      transform: 'translateX(-50%)',
                      width: '128px',
                      height: '128px',
                      backgroundImage: "url('Seedling sprite.png')",
                      backgroundSize: '256px 128px',
                      backgroundPosition: `-${seedlingFrame * 128}px 0`,
                      imageRendering: 'pixelated',
                      zIndex: 4,
                      pointerEvents: 'none',
                    }}
                  />
              )}
          </div>

          {/* --- Timer Input Fields (when not running) --- */}
          {!isRunning && remaining === 0 && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '20%',
                transform: 'translate(-50%, -50%)',
                zIndex: 2,
                display: 'flex',
                gap: '8px',
                alignItems: 'center',
              }}
            >
              <input
                type="number"
                min={0}
                value={hours}
                onChange={e => setHours(Number(e.target.value))}
                style={{ width: '50px' }}
                placeholder="Hours"
                disabled={isRunning}
              />
              <span>:</span>
              <input
                type="number"
                min={0}
                max={59}
                value={minutes}
                onChange={e => setMinutes(Number(e.target.value))}
                style={{ width: '50px' }}
                placeholder="Minutes"
                disabled={isRunning}
              />
            </div>
          )}

          {/* --- Timer Display or Break Message --- */}
          {isRunning || remaining > 0 ? (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                top: '10%',
                transform: 'translate(-50%, -50%)',
                zIndex: 3,
                fontSize: '35px',
                fontWeight: 'bold',
                color: '#12b01e',
                WebkitTextStroke: '.5px #ffffff',
                background: 'rgba(207,245,197,0.27)',
                borderRadius: '8px',
                padding: '4px 16px',
              }}
            >
              {formatTime(remaining)}
            </div>
          ) : (
            !isRunning && remaining === 0 && hasStarted && (
              <div
                style={{
                  position: 'absolute',
                  left: '50%',
                  top: '10%',
                  transform: 'translate(-50%, -50%)',
                  zIndex: 3,
                  fontSize: '35px',
                  fontWeight: 'bold',
                  color: '#12b01e',
                  background: 'rgba(207,245,197,0.48)',
                  borderRadius: '8px',
                  padding: '4px 16px',
                  WebkitTextStroke: '.5px #ffffff',
                  whiteSpace: 'nowrap',
                }}
              >
                Time to take a break!
              </div>
            )
          )}

          {/* --- Seedling Growth Animation (25-50%) --- */}
          {percentElapsed >= 0.25 && percentElapsed < 0.5 && showGrowth && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '5px',
                transform: 'translateX(-50%)',
                width: '128px',
                height: '128px',
                backgroundImage: "url('seedling growth.png')",
                backgroundSize: '768px 128px',
                backgroundPosition: `-${growthFrame * 128}px 0`,
                imageRendering: 'pixelated',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* --- Small Plant Idle Animation (25-50%) --- */}
          {percentElapsed >= 0.25 && percentElapsed < 0.5 && !showGrowth && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '5px',
                transform: 'translateX(-50%)',
                width: '128px',
                height: '128px',
                backgroundImage: "url('small plant sprite.png')",
                backgroundSize: '512px 128px',
                backgroundPosition: `-${plantFrame * 128}px 0`,
                imageRendering: 'pixelated',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* --- Small Plant Growth Animation (50-75%) --- */}
          {percentElapsed >= 0.5 && percentElapsed < 0.75 && showSmallGrowth && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '5px',
                transform: 'translateX(-50%)',
                width: '256px',
                height: '256px',
                backgroundImage: "url('small plant growth sprite.png')",
                backgroundSize: '1792px 256px',
                backgroundPosition: `-${smallGrowthFrame * 256}px 0`,
                imageRendering: 'pixelated',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* --- Medium Plant Idle Animation (50-75%) --- */}
          {percentElapsed >= 0.5 && percentElapsed < 0.75 && !showSmallGrowth && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '5px',
                transform: 'translateX(-50%)',
                width: '256px',
                height: '256px',
                backgroundImage: "url('medium plant sprite.png')",
                backgroundSize: '512px 256px',
                backgroundPosition: `-${mediumPlantFrame * 256}px 0`,
                imageRendering: 'pixelated',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* --- Medium Plant Growth Animation (75-100%) --- */}
          {percentElapsed >= 0.75 && percentElapsed < 1 && showMediumGrowth && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '5px',
                transform: 'translateX(-50%)',
                width: '256px',
                height: '256px',
                backgroundImage: "url('medium plant growth.png')",
                backgroundSize: '768px 256px',
                backgroundPosition: `-${mediumGrowthFrame * 256}px 0`,
                imageRendering: 'pixelated',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* --- Large Plant Idle Animation (75-100%) --- */}
          {percentElapsed >= 0.75 && percentElapsed < 1 && !showMediumGrowth && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '5px',
                transform: 'translateX(-50%)',
                width: '256px',
                height: '256px',
                backgroundImage: "url('large plant sprite.png')",
                backgroundSize: '512px 256px',
                backgroundPosition: `-${largePlantFrame * 256}px 0`,
                imageRendering: 'pixelated',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* --- Flower Blossom Animation (after timer finishes) --- */}
          {remaining === 0 && hasStarted && (
            <div
              style={{
                position: 'absolute',
                left: '50%',
                bottom: '5px',
                transform: 'translateX(-50%)',
                width: '256px',
                height: '256px',
                backgroundImage: "url('flower blossom.png')",
                backgroundSize: '2304px 256px',
                backgroundPosition: `-${flowerFrame * 256}px 0`,
                imageRendering: 'pixelated',
                zIndex: 4,
                pointerEvents: 'none',
              }}
            />
          )}

          {/* --- Start/Pause Button --- */}
          <button
            className={'timer-button'}
            onClick={handleStartPause}
            style={{
              position: 'absolute',
              left: '50%',
              top: '35%',
              transform: 'translate(-50%, -50%)',
              zIndex: 1,
              padding: '2px 4px',
              fontSize: '1rem',
              cursor: 'pointer',
              borderRadius: '4px',
              border: '.5px outset #ffffff',
              backgroundColor: '#12b01e',
              color: 'white',
              fontFamily: 'Cursive, sans-serif',
            }}
          >
            {isRunning ? 'Pause' : 'Start'}
          </button>
        </div>
      </div>
    </div>
  );
};

export default TimerApp;