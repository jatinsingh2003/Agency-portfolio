declare module 'locomotive-scroll' {
  interface LocomotiveScrollOptions {
    el?: HTMLElement | string;
    name?: string;
    offset?: number[];
    repeat?: boolean;
    smooth?: boolean | number;
    initPosition?: { x: number; y: number };
    class?: string;
    scrollbarContainer?: HTMLElement | string;
    scrollbarClass?: string;
    scrollingClass?: string;
    draggingClass?: string;
    smoothClass?: string;
    initClass?: string;
    getSpeed?: boolean;
    getDirection?: boolean;
    reloadOnContextChange?: boolean;
    resetNativeScroll?: boolean;
    lerp?: number;
    multiplier?: number;
    firefoxMultiplier?: number;
    touchMultiplier?: number;
    scrollFromAnywhere?: boolean;
    gestureDirection?: string;
    smartphone?: {
      smooth?: boolean;
      direction?: string;
      breakpoint?: number;
    };
    tablet?: {
      smooth?: boolean;
      direction?: string;
      breakpoint?: number;
    };
  }

  class LocomotiveScroll {
    constructor(options?: LocomotiveScrollOptions);
    scrollTo(target: string | number | HTMLElement, options?: { offset?: number; duration?: number; easing?: number[]; disableLerp?: boolean }): void;
    update(): void;
    start(): void;
    stop(): void;
    destroy(): void;
    on(event: string, callback: (e: any) => void): void;
    off(event: string, callback: (e: any) => void): void;
    setScroll(x: number, y: number): void;
    scroll: { x: number; y: number };
    limit: { x: number; y: number };
  }

  export default LocomotiveScroll;
}

