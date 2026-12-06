"use client";

import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useSyncExternalStore,
} from "react";

import { MotionConfig } from "framer-motion";

/* ========================================
   CONFIGURATION
======================================== */

const STORAGE_KEY = "vins-accessibility";
const CHANGE_EVENT = "vins-accessibility-change";

export const TEXT_SIZES = [
  100,
  112.5,
  125,
  150,
  175,
  200,
];

const DEFAULT_SETTINGS = {
  textSize: 100,
  highContrast: false,
  highlightLinks: false,
  reduceMotion: false,
  textSpacing: false,
  enhancedFocus: false,
};

const DEFAULT_SNAPSHOT = JSON.stringify(DEFAULT_SETTINGS);

const AccessibilityContext = createContext(null);

let fallbackSnapshot = null;


/* ========================================
   VALIDATE SETTINGS
======================================== */

function normalizeSettings(value) {
  const data = value || {};

  return {
    textSize: TEXT_SIZES.includes(data.textSize)
      ? data.textSize
      : DEFAULT_SETTINGS.textSize,

    highContrast: data.highContrast === true,
    highlightLinks: data.highlightLinks === true,
    reduceMotion: data.reduceMotion === true,
    textSpacing: data.textSpacing === true,
    enhancedFocus: data.enhancedFocus === true,
  };
}

function parseSettings(snapshot) {
  try {
    return normalizeSettings(JSON.parse(snapshot));
  } catch {
    return { ...DEFAULT_SETTINGS };
  }
}


/* ========================================
   LOCAL STORAGE
======================================== */

function getSnapshot() {
  if (typeof window === "undefined") {
    return DEFAULT_SNAPSHOT;
  }

  if (fallbackSnapshot !== null) {
    return fallbackSnapshot;
  }

  try {
    return (
      localStorage.getItem(STORAGE_KEY) ||
      DEFAULT_SNAPSHOT
    );
  } catch {
    return DEFAULT_SNAPSHOT;
  }
}

function getServerSnapshot() {
  return DEFAULT_SNAPSHOT;
}

function subscribe(callback) {
  function handleStorage(event) {
    if (
      event.key === STORAGE_KEY ||
      event.key === null
    ) {
      callback();
    }
  }

  window.addEventListener(
    "storage",
    handleStorage
  );

  window.addEventListener(
    CHANGE_EVENT,
    callback
  );

  return () => {
    window.removeEventListener(
      "storage",
      handleStorage
    );

    window.removeEventListener(
      CHANGE_EVENT,
      callback
    );
  };
}

function saveSettings(settings) {
  const snapshot = JSON.stringify(
    normalizeSettings(settings)
  );

  try {
    localStorage.setItem(
      STORAGE_KEY,
      snapshot
    );

    fallbackSnapshot = null;
  } catch {
    fallbackSnapshot = snapshot;
  }

  window.dispatchEvent(
    new Event(CHANGE_EVENT)
  );
}


/* ========================================
   ACCESSIBILITY ACTIONS
======================================== */

function setTextSize(size) {
  if (!TEXT_SIZES.includes(size)) return;

  const settings = parseSettings(
    getSnapshot()
  );

  saveSettings({
    ...settings,
    textSize: size,
  });
}

function toggleSetting(key) {
  if (typeof DEFAULT_SETTINGS[key] !== "boolean") {
    return;
  }

  const settings = parseSettings(
    getSnapshot()
  );

  saveSettings({
    ...settings,
    [key]: !settings[key],
  });
}

function resetSettings() {
  saveSettings({
    ...DEFAULT_SETTINGS,
  });
}


/* ========================================
   ACCESSIBILITY PROVIDER
======================================== */

export function AccessibilityProvider({
  children,
}) {
  const snapshot = useSyncExternalStore(
    subscribe,
    getSnapshot,
    getServerSnapshot
  );

  const settings = useMemo(
    () => parseSettings(snapshot),
    [snapshot]
  );


  /* Apply settings to HTML */

  useEffect(() => {
    const root = document.documentElement;

    root.toggleAttribute(
      "data-a11y-text-size",
      settings.textSize !== 100
    );

    root.style.setProperty(
      "--a11y-text-scale",
      `${settings.textSize}%`
    );

    root.toggleAttribute(
      "data-a11y-contrast",
      settings.highContrast
    );

    root.toggleAttribute(
      "data-a11y-links",
      settings.highlightLinks
    );

    root.toggleAttribute(
      "data-a11y-motion",
      settings.reduceMotion
    );

    root.toggleAttribute(
      "data-a11y-spacing",
      settings.textSpacing
    );

    root.toggleAttribute(
      "data-a11y-focus",
      settings.enhancedFocus
    );
  }, [settings]);


  /* Context value */

  const value = useMemo(
    () => ({
      settings,
      setTextSize,
      toggleSetting,
      resetSettings,
    }),
    [settings]
  );


  return (
    <AccessibilityContext.Provider
      value={value}
    >
      <MotionConfig
        reducedMotion={
          settings.reduceMotion
            ? "always"
            : "user"
        }
      >
        {children}
      </MotionConfig>
    </AccessibilityContext.Provider>
  );
}


/* ========================================
   ACCESSIBILITY HOOK
======================================== */

export function useAccessibility() {
  const context = useContext(
    AccessibilityContext
  );

  if (!context) {
    throw new Error(
      "useAccessibility must be used within AccessibilityProvider."
    );
  }

  return context;
}