import { ref, watchEffect } from 'vue';
import { accessibility } from '../accessibility';

let enabled = true;

export const motionReduced = ref(false);

export const animationsEnabled = () => enabled;

export const setAnimationEnabled = (value) => {
  enabled = Boolean(value);
  motionReduced.value = !enabled;
  document.documentElement.dataset.animation = enabled ? 'on' : 'off';
};

const noAnimation = { finished: Promise.resolve() };

export const animateElement = (element, keyframes, { force = false, ...options } = {}) =>
  enabled || force ? element.animate(keyframes, options) : noAnimation;

export const runViewTransition = async (update, className) => {
  if (!enabled || !document.startViewTransition) {
    await update();
    return;
  }

  const root = document.documentElement;
  if (className) root.classList.add(className);

  try {
    await document.startViewTransition(update).finished;
  } finally {
    if (className) root.classList.remove(className);
  }
};

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

const systemReduced = ref(reducedMotion.matches);

reducedMotion.addEventListener('change', (event) => {
  systemReduced.value = event.matches;
});

watchEffect(() =>
  setAnimationEnabled(!systemReduced.value && !accessibility.value['reduce-motion'])
);
