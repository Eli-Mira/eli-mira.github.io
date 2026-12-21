import { useSyncExternalStore } from 'react';
import { sectionTargets } from '../data/sections.js';

/**
 * The active section, kept in one external store.
 *
 * The motion runtime publishes the section as it scrolls. When motion is off
 * or unavailable, an IntersectionObserver fills in. The header readout and
 * the destination strip both subscribe here, so the page runs one observer
 * instead of one per component.
 */
let section = sectionTargets[0];
const listeners = new Set();
let observer = null;

function setSection(id) {
  if (!id || id === section) return;
  section = id;
  for (const listener of listeners) listener();
}

function onSection(event) {
  setSection(event.detail);
}

function start() {
  window.addEventListener('redline:section', onSection);

  const elements = sectionTargets
    .map(id => document.getElementById(id))
    .filter(Boolean);
  if (!elements.length) return;

  const visible = new Map();
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) visible.set(entry.target.id, entry.intersectionRatio);
      else visible.delete(entry.target.id);
    }
    // The section covering the most of the viewport wins.
    let best = null;
    let bestRatio = 0;
    for (const [id, ratio] of visible) {
      if (ratio > bestRatio) { best = id; bestRatio = ratio; }
    }
    if (best) setSection(best);
  }, { threshold: [0, 0.25, 0.5, 0.75, 1] });

  for (const element of elements) observer.observe(element);
}

function stop() {
  window.removeEventListener('redline:section', onSection);
  observer?.disconnect();
  observer = null;
}

function subscribe(listener) {
  listeners.add(listener);
  if (listeners.size === 1) start();
  return () => {
    listeners.delete(listener);
    if (!listeners.size) stop();
  };
}

function getSnapshot() {
  return section;
}

export default function useActiveSection() {
  return useSyncExternalStore(subscribe, getSnapshot);
}
