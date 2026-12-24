export class RequestHelper {
  static sleep(seconds: number) {
    return new Promise((resolve) => {
      setTimeout(resolve, seconds * 1000);
    });
  }

  static getBackoffSleep(attempt: number, maxSeconds = 30) {
    const base = Math.min(maxSeconds, 2 ** (Math.max(1, attempt) - 1));
    const seconds = base / 2 + (Math.random() * base) / 2;

    return {
      attemptDelay: parseFloat(seconds.toFixed(2)),
      attemptSleep: () => this.sleep(seconds),
    };
  }

  static getBackoffWindow(windowSeconds: number, stepSeconds: number) {
    const window = Math.max(1, windowSeconds);
    const offsets: number[] = [];

    for (let offset = Math.max(1, stepSeconds); offset < window; offset *= 2) {
      offsets.push(offset);
    }

    offsets.push(window);

    return {
      attemptLimit: offsets.length,
      getAttemptOffset: (attempt: number) => {
        const index = Math.min(offsets.length, Math.max(1, attempt)) - 1;
        const maxSeconds = offsets[index];
        const minSeconds = index > 0 ? offsets[index - 1] : maxSeconds / 2;
        const seconds = minSeconds + Math.random() * (maxSeconds - minSeconds);

        return parseFloat(seconds.toFixed(2));
      },
    };
  }

  static startLoopSleep(minSeconds = 1) {
    const startMs = Date.now();

    return () => {
      const durationSec = (Date.now() - startMs) / 1000;
      const seconds = Math.max(0, minSeconds - durationSec);

      return {
        loopDuration: parseFloat(durationSec.toFixed(2)),
        loopDelay: parseFloat(seconds.toFixed(2)),
        loopSleep: () => this.sleep(seconds),
      };
    };
  }

  static startExecution() {
    const startMs = Date.now();

    return () => {
      const durationSec = (Date.now() - startMs) / 1000;

      return {
        executionDuration: parseFloat(durationSec.toFixed(2)),
      };
    };
  }
}
