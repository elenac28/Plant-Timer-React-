export function startSeedlingAnimation(sprite: HTMLElement, frameWidth: number): number {
  let spriteFrameIndex = 0;
  return window.setInterval(() => {
    spriteFrameIndex = 1 - spriteFrameIndex;
    sprite.style.backgroundPosition = `-${spriteFrameIndex * frameWidth}px 0`;
  }, 1000);
}

export function stopAnimation(animationInterval: number | null): void {
  if (animationInterval !== null) clearInterval(animationInterval);
}

export function animateGrowthSprite(
  sprite: HTMLElement,
  frameWidth: number,
  onComplete: () => void
): void {
  let growthFrameIndex = 0;
  const growthAnimationInterval = window.setInterval(() => {
    sprite.style.backgroundPosition = `-${growthFrameIndex * frameWidth}px 0`;
    growthFrameIndex++;
    if (growthFrameIndex >= 6) {
      clearInterval(growthAnimationInterval);
      onComplete();
    }
  }, 500);
}