/**
 * WebMCP — exposes MyZoneTime's time tools to in-browser AI agents.
 * Spec: document.modelContext.registerTool({ name, description, inputSchema, execute })
 * (moved from navigator.modelContext in 2026; navigator kept as fallback for older previews).
 * Does nothing in browsers without WebMCP, so it is safe to ship everywhere.
 */
import { TOOL_DEFS, runTool } from '@/lib/timeTools.js';

const registeredToolsByContext = new WeakMap();
// Shared across bundle chunks: the early webmcp-entry chunk and the main
// app chunk each bundle this module, so dedupe registrations globally.
const globallyRegistered = globalThis.__myzonetimeWebMcpTools
  || (globalThis.__myzonetimeWebMcpTools = new Set());

export function registerWebMcpTools() {
  let mc;
  try {
    mc = (typeof document !== 'undefined' && document.modelContext)
      || (typeof navigator !== 'undefined' ? navigator.modelContext : undefined);
  } catch (error) {
    console.error('Could not access WebMCP modelContext:', error);
    return false;
  }
  if (!mc || (typeof mc !== 'object' && typeof mc !== 'function') || typeof mc.registerTool !== 'function') return false;
  let registeredTools = registeredToolsByContext.get(mc);
  if (!registeredTools) {
    registeredTools = new Set();
    registeredToolsByContext.set(mc, registeredTools);
  }

  let allRegistered = true;
  for (const def of TOOL_DEFS) {
    if (registeredTools.has(def.name) || globallyRegistered.has(def.name)) continue;
    try {
      const registration = mc.registerTool({
        name: def.name,
        description: def.description,
        inputSchema: def.inputSchema,
        annotations: def.annotations,
        execute: async (input) => runTool(def.name, input),
      });
      registeredTools.add(def.name);
      globallyRegistered.add(def.name);
      if (registration && typeof registration.then === 'function') {
        Promise.resolve(registration).catch((error) => {
          registeredTools.delete(def.name);
          globallyRegistered.delete(def.name);
          console.error(`Could not register WebMCP tool "${def.name}":`, error);
        });
      }
    } catch (error) {
      allRegistered = false;
      console.error(`Could not register WebMCP tool "${def.name}":`, error);
    }
  }
  return allRegistered && TOOL_DEFS.every((def) => registeredTools.has(def.name));
}

/**
 * Register now, and keep retrying briefly: some WebMCP implementations
 * inject modelContext after load. Safe in normal browsers
 * (no modelContext -> retries expire silently after ~10s).
 */
export function registerWebMcpToolsWithRetry() {
  if (typeof window === 'undefined' || typeof document === 'undefined') return;
  if (registerWebMcpTools()) return;
  let retries = 0;
  const retry = () => {
    retries += 1;
    if (registerWebMcpTools() || retries >= 40) {
      window.clearInterval(timer);
      document.removeEventListener('DOMContentLoaded', retry);
      window.removeEventListener('load', retry);
    }
  };
  const timer = window.setInterval(retry, 250);
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', retry);
  }
  if (document.readyState !== 'complete') {
    window.addEventListener('load', retry);
  }
}
