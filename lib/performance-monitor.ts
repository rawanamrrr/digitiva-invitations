/**
 * Performance monitoring utilities for tracking processing times
 */

export class PerformanceTimer {
  private startTime: number
  private checkpoints: Map<string, number> = new Map()

  constructor(private label: string) {
    this.startTime = performance.now()
    console.log(`⏱️ [${this.label}] Started`)
  }

  checkpoint(name: string): void {
    const now = performance.now()
    const elapsed = now - this.startTime
    this.checkpoints.set(name, elapsed)
    console.log(`⏱️ [${this.label}] ${name}: ${elapsed.toFixed(2)}ms`)
  }

  end(): number {
    const totalTime = performance.now() - this.startTime
    console.log(`⏱️ [${this.label}] Completed in ${totalTime.toFixed(2)}ms`)
    
    // Log checkpoint summary
    if (this.checkpoints.size > 0) {
      console.log(`⏱️ [${this.label}] Checkpoints:`)
      for (const [name, time] of this.checkpoints) {
        console.log(`  - ${name}: ${time.toFixed(2)}ms`)
      }
    }
    
    return totalTime
  }
}

export function measureAsync<T>(
  label: string,
  fn: () => Promise<T>
): Promise<T> {
  return new Promise(async (resolve, reject) => {
    const timer = new PerformanceTimer(label)
    try {
      const result = await fn()
      timer.end()
      resolve(result)
    } catch (error) {
      timer.end()
      reject(error)
    }
  })
}

export function measureSync<T>(
  label: string,
  fn: () => T
): T {
  const timer = new PerformanceTimer(label)
  try {
    const result = fn()
    timer.end()
    return result
  } catch (error) {
    timer.end()
    throw error
  }
}