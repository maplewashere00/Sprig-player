import { cleanup } from "@testing-library/react";
import { afterEach, beforeEach, vi } from "vitest";

let pausedState = new WeakMap<HTMLMediaElement, boolean>();

Object.defineProperty(HTMLMediaElement.prototype, "paused", {
  configurable: true,
  get() {
    return pausedState.get(this) ?? true;
  },
});

Object.defineProperty(HTMLMediaElement.prototype, "play", {
  configurable: true,
  value: vi.fn(function play(this: HTMLMediaElement) {
    pausedState.set(this, false);
    this.dispatchEvent(new Event("play"));
    return Promise.resolve();
  }),
});

Object.defineProperty(HTMLMediaElement.prototype, "pause", {
  configurable: true,
  value: vi.fn(function pause(this: HTMLMediaElement) {
    pausedState.set(this, true);
    this.dispatchEvent(new Event("pause"));
  }),
});

Object.defineProperty(HTMLMediaElement.prototype, "load", {
  configurable: true,
  value: vi.fn(),
});

beforeEach(() => {
  pausedState = new WeakMap<HTMLMediaElement, boolean>();
  window.localStorage.clear();
  window.sessionStorage.clear();
});

afterEach(() => {
  cleanup();
  vi.clearAllMocks();
});
