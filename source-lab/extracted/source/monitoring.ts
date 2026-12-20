/**
 * Claude Code Monitoring & Observability
 * Reconstructed from Claude Code v2.1.337 JIT binary analysis
 *
 * Source: Rounds 9 (Monitoring), CLAUDE-CODE-FEATURE-MAP.md (Category 21)
 * Evidence: Logging (4351 refs), Profiling (1132 refs), Metrics (418 refs), Tracing (362 refs)
 *
 * Original: minified JavaScript monitoring system
 * Reconstructed: TypeScript with inferred type annotations
 */

// ============================================================================
// Monitoring Types
// ============================================================================

export type LogLevel = 'debug' | 'info' | 'warn' | 'error' | 'critical';

export type LogEntry = {
  level: LogLevel;
  message: string;
  timestamp: string;
  context?: Record<string, unknown>;
  traceId?: string;
  spanId?: string;
};

export type Metric = {
  name: string;
  value: number;
  unit: string;
  timestamp: string;
  labels?: Record<string, string>;
};

export type TraceSpan = {
  traceId: string;
  spanId: string;
  parentSpanId?: string;
  name: string;
  startTime: number;
  endTime?: number;
  status: 'ok' | 'error';
  attributes?: Record<string, unknown>;
};

export type Alert = {
  id: string;
  name: string;
  condition: string;
  severity: 'info' | 'warning' | 'critical';
  triggeredAt?: string;
  resolvedAt?: string;
};

// ============================================================================
// Logger
// ============================================================================

/**
 * Logging system with multiple levels.
 * Discovered: 4351 logging references in binary.
 */
export class Logger {
  private minLevel: LogLevel;
  private logs: LogEntry[] = [];
  private maxLogs: number;

  constructor(minLevel: LogLevel = 'info', maxLogs: number = 10000) {
    this.minLevel = minLevel;
    this.maxLogs = maxLogs;
  }

  private shouldLog(level: LogLevel): boolean {
    const levels: LogLevel[] = ['debug', 'info', 'warn', 'error', 'critical'];
    return levels.indexOf(level) >= levels.indexOf(this.minLevel);
  }

  private log(level: LogLevel, message: string, context?: Record<string, unknown>): void {
    if (!this.shouldLog(level)) return;

    const entry: LogEntry = {
      level,
      message,
      timestamp: new Date().toISOString(),
      context,
    };

    this.logs.push(entry);
    if (this.logs.length > this.maxLogs) {
      this.logs.shift();
    }

    // In production, this would also output to console/stderr
    const prefix = `[${entry.timestamp}] [${level.toUpperCase()}]`;
    console.log(`${prefix} ${message}`, context ?? '');
  }

  debug(message: string, context?: Record<string, unknown>): void {
    this.log('debug', message, context);
  }

  info(message: string, context?: Record<string, unknown>): void {
    this.log('info', message, context);
  }

  warn(message: string, context?: Record<string, unknown>): void {
    this.log('warn', message, context);
  }

  error(message: string, context?: Record<string, unknown>): void {
    this.log('error', message, context);
  }

  critical(message: string, context?: Record<string, unknown>): void {
    this.log('critical', message, context);
  }

  getLogs(level?: LogLevel): LogEntry[] {
    if (level) {
      return this.logs.filter((l) => l.level === level);
    }
    return [...this.logs];
  }

  clear(): void {
    this.logs = [];
  }

  setMinLevel(level: LogLevel): void {
    this.minLevel = level;
  }
}

// ============================================================================
// Metrics Collector
// ============================================================================

/**
 * Metrics collection system.
 * Discovered: 418 metrics references in binary.
 */
export class MetricsCollector {
  private metrics: Map<string, Metric[]> = new Map();

  /**
   * Records a metric value.
   */
  record(name: string, value: number, unit: string, labels?: Record<string, string>): void {
    const metric: Metric = {
      name,
      value,
      unit,
      timestamp: new Date().toISOString(),
      labels,
    };

    if (!this.metrics.has(name)) {
      this.metrics.set(name, []);
    }
    this.metrics.get(name)!.push(metric);
  }

  /**
   * Increments a counter metric.
   */
  increment(name: string, labels?: Record<string, string>): void {
    this.record(name, 1, 'count', labels);
  }

  /**
   * Records a gauge metric.
   */
  gauge(name: string, value: number, unit: string, labels?: Record<string, string>): void {
    this.record(name, value, unit, labels);
  }

  /**
   * Records a histogram metric.
   */
  histogram(name: string, value: number, unit: string, labels?: Record<string, string>): void {
    this.record(name, value, unit, labels);
  }

  /**
   * Gets all values for a metric.
   */
  getMetric(name: string): Metric[] {
    return this.metrics.get(name) ?? [];
  }

  /**
   * Gets the latest value for a metric.
   */
  getLatest(name: string): Metric | undefined {
    const values = this.metrics.get(name);
    return values?.[values.length - 1];
  }

  /**
   * Gets all metric names.
   */
  getMetricNames(): string[] {
    return Array.from(this.metrics.keys());
  }

  /**
   * Clears all metrics.
   */
  clear(): void {
    this.metrics.clear();
  }
}

// ============================================================================
// Profiler
// ============================================================================

/**
 * Performance profiler.
 * Discovered: 1132 profiler references in binary.
 */
export class Profiler {
  private spans: Map<string, TraceSpan> = new Map();
  private activeSpans: Map<string, TraceSpan> = new Map();

  /**
   * Starts a new trace span.
   */
  startSpan(name: string, parentSpanId?: string): TraceSpan {
    const traceId = parentSpanId
      ? this.spans.get(parentSpanId)?.traceId ?? crypto.randomUUID()
      : crypto.randomUUID();

    const span: TraceSpan = {
      traceId,
      spanId: crypto.randomUUID(),
      parentSpanId,
      name,
      startTime: Date.now(),
      status: 'ok',
    };

    this.spans.set(span.spanId, span);
    this.activeSpans.set(span.spanId, span);
    return span;
  }

  /**
   * Ends an active span.
   */
  endSpan(spanId: string, status: 'ok' | 'error' = 'ok'): TraceSpan | undefined {
    const span = this.activeSpans.get(spanId);
    if (!span) return undefined;

    span.endTime = Date.now();
    span.status = status;
    this.activeSpans.delete(spanId);
    return span;
  }

  /**
   * Adds attributes to a span.
   */
  setAttribute(spanId: string, key: string, value: unknown): void {
    const span = this.spans.get(spanId);
    if (!span) return;
    if (!span.attributes) span.attributes = {};
    span.attributes[key] = value;
  }

  /**
   * Gets all spans for a trace.
   */
  getTraceSpans(traceId: string): TraceSpan[] {
    return Array.from(this.spans.values()).filter((s) => s.traceId === traceId);
  }

  /**
   * Gets all completed spans.
   */
  getCompletedSpans(): TraceSpan[] {
    return Array.from(this.spans.values()).filter((s) => s.endTime !== undefined);
  }

  /**
   * Gets span duration in milliseconds.
   */
  getDuration(spanId: string): number | undefined {
    const span = this.spans.get(spanId);
    if (!span?.endTime) return undefined;
    return span.endTime - span.startTime;
  }

  /**
   * Clears all spans.
   */
  clear(): void {
    this.spans.clear();
    this.activeSpans.clear();
  }
}

// ============================================================================
// Alert Manager
// ============================================================================

/**
 * Alert and notification system.
 * Discovered: 135 alert references in binary.
 */
export class AlertManager {
  private alerts: Map<string, Alert> = new Map();
  private rules: Map<string, (metrics: MetricsCollector) => boolean> = new Map();

  /**
   * Registers an alert rule.
   */
  registerRule(
    name: string,
    condition: string,
    severity: Alert['severity'],
    check: (metrics: MetricsCollector) => boolean,
  ): void {
    this.alerts.set(name, {
      id: crypto.randomUUID(),
      name,
      condition,
      severity,
    });
    this.rules.set(name, check);
  }

  /**
   * Checks all alert rules against metrics.
   */
  checkAlerts(metrics: MetricsCollector): Alert[] {
    const triggered: Alert[] = [];

    for (const [name, check] of this.rules) {
      const alert = this.alerts.get(name)!;
      if (check(metrics) && !alert.triggeredAt) {
        alert.triggeredAt = new Date().toISOString();
        triggered.push(alert);
      } else if (!check(metrics) && alert.triggeredAt && !alert.resolvedAt) {
        alert.resolvedAt = new Date().toISOString();
      }
    }

    return triggered;
  }

  /**
   * Gets all alerts.
   */
  getAlerts(): Alert[] {
    return Array.from(this.alerts.values());
  }

  /**
   * Gets active (triggered but not resolved) alerts.
   */
  getActiveAlerts(): Alert[] {
    return Array.from(this.alerts.values()).filter(
      (a) => a.triggeredAt && !a.resolvedAt,
    );
  }

  /**
   * Clears all alerts.
   */
  clear(): void {
    this.alerts.clear();
    this.rules.clear();
  }
}

// ============================================================================
// Observability Manager
// ============================================================================

/**
 * Central manager for all observability components.
 */
export class ObservabilityManager {
  public logger: Logger;
  public metrics: MetricsCollector;
  public profiler: Profiler;
  public alerts: AlertManager;

  constructor() {
    this.logger = new Logger();
    this.metrics = new MetricsCollector();
    this.profiler = new Profiler();
    this.alerts = new AlertManager();
  }

  /**
   * Starts a traced operation.
   */
  async trace<T>(
    name: string,
    fn: () => Promise<T>,
    attributes?: Record<string, unknown>,
  ): Promise<T> {
    const span = this.profiler.startSpan(name);
    if (attributes) {
      for (const [key, value] of Object.entries(attributes)) {
        this.profiler.setAttribute(span.spanId, key, value);
      }
    }

    this.logger.debug(`Starting span: ${name}`, { spanId: span.spanId, traceId: span.traceId });
    this.metrics.increment('spans.started');

    try {
      const result = await fn();
      this.profiler.endSpan(span.spanId, 'ok');
      this.metrics.increment('spans.completed');
      this.logger.debug(`Completed span: ${name}`, { spanId: span.spanId });
      return result;
    } catch (error) {
      this.profiler.endSpan(span.spanId, 'error');
      this.metrics.increment('spans.failed');
      this.logger.error(`Failed span: ${name}`, { spanId: span.spanId, error: String(error) });
      throw error;
    }
  }

  /**
   * Gets observability summary.
   */
  getSummary(): {
    logCount: number;
    metricCount: number;
    spanCount: number;
    activeAlertCount: number;
  } {
    return {
      logCount: this.logger.getLogs().length,
      metricCount: this.metrics.getMetricNames().length,
      spanCount: this.profiler.getCompletedSpans().length,
      activeAlertCount: this.alerts.getActiveAlerts().length,
    };
  }
}

// ============================================================================
// Monitoring Environment Variables
// ============================================================================

export const MONITORING_ENV_VARS = {
  LOG_LEVEL: 'CLAUDE_CODE_LOG_LEVEL',
  METRICS_ENABLED: 'CLAUDE_CODE_METRICS_ENABLED',
  TRACING_ENABLED: 'CLAUDE_CODE_TRACING_ENABLED',
  PROFILING_ENABLED: 'CLAUDE_CODE_PROFILING_ENABLED',
  ALERTS_ENABLED: 'CLAUDE_CODE_ALERTS_ENABLED',
} as const;

// ============================================================================
// Monitoring Statistics
// ============================================================================

/**
 * Monitoring statistics from binary analysis.
 */
export const MONITORING_STATS = {
  loggingRefs: 4351,
  profilerRefs: 1132,
  metricsRefs: 418,
  tracingRefs: 362,
  alertRefs: 135,
} as const;
