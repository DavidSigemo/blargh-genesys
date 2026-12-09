let debugEnabled = false;

declare global {
  interface Window {
    enableDebug: () => void;
    disableDebug: () => void;
  }
}

window.enableDebug = (): void => {
  debugEnabled = true;
  console.log("Debug mode on");
};

window.disableDebug = (): void => {
  debugEnabled = false;
  console.log("Debug mode off");
};

export function debugLog(...args: unknown[]): void {
  if (debugEnabled) {
    console.log(...args);
  }
}
