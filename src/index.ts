// CSS styles will be injected directly into the DOM

export interface SeasonalEffectOptions {
  type: 'snow' | 'leaves';
  density?: 'low' | 'medium' | 'high';
  size?: number;
  speed?: number;
  colors?: string[];
  wind?: number;
  autoCleanup?: boolean;
}

export interface SeasonalEffect {
  destroy: () => void;
  pause: () => void;
  resume: () => void;
  updateOptions: (options: Partial<SeasonalEffectOptions>) => void;
}

class SeasonalEffectManager implements SeasonalEffect {
  private container: HTMLElement;
  private particles: HTMLElement[] = [];
  private animationId: number | null = null;
  private isPaused = false;
  private options: Required<SeasonalEffectOptions>;
  private cleanupHandler?: () => void;
  private static stylesInjected = false;

  constructor(options: SeasonalEffectOptions) {
    this.options = {
      density: 'medium',
      size: 12,
      speed: 1,
      colors: this.getDefaultColors(options.type),
      wind: 0,
      autoCleanup: true,
      ...options
    };
    
    // Ensure colors is always an array
    if (!this.options.colors || this.options.colors.length === 0) {
      this.options.colors = this.getDefaultColors(options.type);
    }

    this.injectStyles();
    this.container = this.createContainer();
    this.setupAutoCleanup();
    this.startAnimation();
  }

  private injectStyles(): void {
    if (SeasonalEffectManager.stylesInjected) return;
    
    const style = document.createElement('style');
    style.textContent = `
      /* Snow effect styles */
      .seasonal-snow-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 9999;
        overflow: hidden;
      }

      .seasonal-snow-particle {
        position: absolute;
        will-change: transform;
        pointer-events: none;
        border-radius: 50%;
        box-shadow: 0 0 6px rgba(255, 255, 255, 0.5);
      }

      .seasonal-snow-small {
        width: 8px;
        height: 8px;
      }

      .seasonal-snow-medium {
        width: 12px;
        height: 12px;
      }

      .seasonal-snow-large {
        width: 16px;
        height: 16px;
      }

      /* Leaves effect styles */
      .seasonal-leaves-container {
        position: fixed;
        top: 0;
        left: 0;
        width: 100vw;
        height: 100vh;
        pointer-events: none;
        z-index: 9999;
        overflow: hidden;
      }

      .seasonal-leaves-particle {
        position: absolute;
        will-change: transform;
        pointer-events: none;
      }

      .seasonal-leaves-small {
        width: 12px;
        height: 12px;
      }

      .seasonal-leaves-medium {
        width: 16px;
        height: 16px;
      }

      .seasonal-leaves-large {
        width: 20px;
        height: 20px;
      }
    `;
    
    document.head.appendChild(style);
    SeasonalEffectManager.stylesInjected = true;
  }

  private getDefaultColors(type: 'snow' | 'leaves'): string[] {
    if (type === 'snow') {
      return ['#ffffff', '#f0f8ff', '#e6f3ff'];
    } else {
      return ['#ff6b35', '#f7931e', '#ffd23f', '#06ffa5', '#118ab2'];
    }
  }

  private createContainer(): HTMLElement {
    const container = document.createElement('div');
    container.className = this.options.type === 'snow' 
      ? 'seasonal-snow-container' 
      : 'seasonal-leaves-container';
    document.body.appendChild(container);
    return container;
  }

  private setupAutoCleanup(): void {
    if (!this.options.autoCleanup) return;

    // Cleanup on page unload
    this.cleanupHandler = () => this.destroy();
    window.addEventListener('beforeunload', this.cleanupHandler);

    // Cleanup on SPA navigation (for modern frameworks)
    const originalPushState = history.pushState;
    const originalReplaceState = history.replaceState;

    history.pushState = function(...args) {
      originalPushState.apply(history, args);
      window.dispatchEvent(new Event('popstate'));
    };

    history.replaceState = function(...args) {
      originalReplaceState.apply(history, args);
      window.dispatchEvent(new Event('popstate'));
    };

    window.addEventListener('popstate', this.cleanupHandler);
  }

  private getParticleCount(): number {
    const densityMap = { low: 20, medium: 50, high: 100 };
    return densityMap[this.options.density];
  }

  private createParticle(): HTMLElement {
    const particle = document.createElement('div');
    const isLeaf = this.options.type === 'leaves';
    
    // Set base class
    particle.className = isLeaf ? 'seasonal-leaves-particle' : 'seasonal-snow-particle';
    
    // Add size class
    const sizeClass = this.getSizeClass();
    particle.classList.add(sizeClass);
    
    // Set explicit size
    particle.style.width = `${this.options.size}px`;
    particle.style.height = `${this.options.size}px`;
    
    if (isLeaf) {
      particle.innerHTML = this.getLeafSVG();
      particle.style.color = this.getRandomColor();
      particle.style.transform = `rotate(${Math.random() * 360}deg)`;
    } else {
      particle.style.background = this.getRandomColor();
    }

    // Random starting position across the entire width
    const randomX = Math.random() * window.innerWidth;
    const randomY = -10 - Math.random() * 20;
    particle.style.left = `${randomX}px`;
    particle.style.top = `${randomY}px`;
    
    // Debug logging
    console.log(`Creating particle at position: x=${randomX}, y=${randomY}, type=${this.options.type}`);

    return particle;
  }

  private getSizeClass(): string {
    const size = this.options.size;
    const isLeaf = this.options.type === 'leaves';
    const prefix = isLeaf ? 'seasonal-leaves' : 'seasonal-snow';
    
    if (size <= 10) return `${prefix}-small`;
    if (size <= 15) return `${prefix}-medium`;
    return `${prefix}-large`;
  }

  private getLeafSVG(): string {
    const leafShapes = [
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C13.1 2 14 2.9 14 4C14 5.1 13.1 6 12 6C10.9 6 10 5.1 10 4C10 2.9 10.9 2 12 2ZM21 9V7L15 1H9L3 7V9H21Z"/></svg>',
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.09 8.26L22 9L13.09 9.74L12 16L10.91 9.74L2 9L10.91 8.26L12 2Z"/></svg>',
      '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2L13.5 6H18L15 9L16.5 13L12 10L7.5 13L9 9L6 6H10.5L12 2Z"/></svg>'
    ];
    return leafShapes[Math.floor(Math.random() * leafShapes.length)];
  }

  private getRandomColor(): string {
    if (!this.options.colors || this.options.colors.length === 0) {
      // Fallback to default colors if none provided
      return this.options.type === 'snow' ? '#ffffff' : '#ff6b35';
    }
    return this.options.colors[Math.floor(Math.random() * this.options.colors.length)];
  }

  private startAnimation(): void {
    let lastParticleTime = 0;
    const particleInterval = 100; // Create new particle every 100ms
    
    const animate = () => {
      if (this.isPaused) {
        this.animationId = requestAnimationFrame(animate);
        return;
      }

      const now = Date.now();
      
      // Create new particles gradually if needed
      const targetCount = this.getParticleCount();
      if (this.particles.length < targetCount && now - lastParticleTime > particleInterval) {
        const particle = this.createParticle();
        this.container.appendChild(particle);
        this.particles.push(particle);
        lastParticleTime = now;
      }

      // Animate existing particles (iterate backwards to safely remove items)
      for (let i = this.particles.length - 1; i >= 0; i--) {
        const particle = this.particles[i];
        const currentTop = parseFloat(particle.style.top) || 0;
        const currentLeft = parseFloat(particle.style.left) || 0;
        
        // Move down with variable speed
        const speedVariation = 0.3 + Math.random() * 0.7; // 0.3 to 1.0
        const newTop = currentTop + (this.options.speed * speedVariation);
        
        // Add wind effect with more natural movement
        const windStrength = this.options.wind * 0.5; // Reduce wind intensity
        const windOffset = Math.sin(Date.now() * 0.0005 + i * 0.1) * windStrength;
        const newLeft = currentLeft + windOffset;

        // Add slight rotation for leaves
        if (this.options.type === 'leaves') {
          const rotationMatch = particle.style.transform.match(/rotate\(([^)]+)\)/);
          const currentRotation = rotationMatch ? parseFloat(rotationMatch[1]) : 0;
          const rotationSpeed = 0.5 + Math.random() * 1.5; // Variable rotation speed
          const newRotation = currentRotation + rotationSpeed;
          particle.style.transform = `rotate(${newRotation}deg)`;
        }

        particle.style.top = `${newTop}px`;
        particle.style.left = `${newLeft}px`;

        // Remove particles that have fallen off screen
        if (newTop > window.innerHeight + 50) {
          particle.remove();
          this.particles.splice(i, 1);
        }
      }

      this.animationId = requestAnimationFrame(animate);
    };

    this.animationId = requestAnimationFrame(animate);
  }

  public destroy(): void {
    if (this.animationId) {
      cancelAnimationFrame(this.animationId);
      this.animationId = null;
    }

    this.particles.forEach(particle => particle.remove());
    this.particles = [];

    if (this.container.parentNode) {
      this.container.parentNode.removeChild(this.container);
    }

    if (this.cleanupHandler) {
      window.removeEventListener('beforeunload', this.cleanupHandler);
      window.removeEventListener('popstate', this.cleanupHandler);
    }
  }

  public pause(): void {
    this.isPaused = true;
  }

  public resume(): void {
    this.isPaused = false;
  }

  public updateOptions(newOptions: Partial<SeasonalEffectOptions>): void {
    this.options = { ...this.options, ...newOptions };
    
    // Update colors if changed, with fallback
    if (newOptions.colors) {
      this.options.colors = newOptions.colors;
    }
    
    // Ensure colors is always valid
    if (!this.options.colors || this.options.colors.length === 0) {
      this.options.colors = this.getDefaultColors(this.options.type);
    }
    
    console.log('Options updated:', this.options);
  }
}

export function initSeasonalEffect(options: SeasonalEffectOptions): SeasonalEffect {
  return new SeasonalEffectManager(options);
}

// Auto-initialize if script is loaded directly
if (typeof window !== 'undefined') {
  // Check for data attributes on script tag
  const script = document.currentScript as HTMLScriptElement;
  if (script && script.dataset.autoInit) {
    const type = script.dataset.type as 'snow' | 'leaves' || 'snow';
    const density = script.dataset.density as 'low' | 'medium' | 'high' || 'medium';
    
    initSeasonalEffect({ type, density });
  }
}
