/** Where the API reports problems it handles without failing the request. */
export interface Logger {
  info(message: string, details?: Record<string, unknown>): void;
  warn(message: string, details?: Record<string, unknown>): void;
  error(message: string, details?: Record<string, unknown>): void;
}

export const consoleLogger: Logger = {
  info: (message, details) => {
    console.info(`[api] ${message}`, details ?? "");
  },
  warn: (message, details) => {
    console.warn(`[api] ${message}`, details ?? "");
  },
  error: (message, details) => {
    console.error(`[api] ${message}`, details ?? "");
  },
};

export const silentLogger: Logger = {
  info: () => undefined,
  warn: () => undefined,
  error: () => undefined,
};
