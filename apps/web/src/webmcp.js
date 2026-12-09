/**
 * WebMCP — exposes MyZoneTime's time tools to in-browser AI agents.
 * Spec: navigator.modelContext.registerTool({ name, description, inputSchema, execute }).
 * Does nothing in browsers without WebMCP, so it is safe to ship everywhere.
 */
import { TOOL_DEFS, runTool } from '@/lib/timeTools.js';

const registeredTools = new WeakMap();

export function registerWebMcpTools() {
  const mc = typeof navigator !== 'undefined' ? navigator.modelContext : undefined;
  if (!mc || typeof mc.registerTool !== 'function') return;

  let registered = registeredTools.get(mc);
  if (!registered) {
    registered = new Set();
    registeredTools.set(mc, registered);
  }

  for (const def of TOOL_DEFS) {
    if (registered.has(def.name)) continue;
    try {
      const registration = mc.registerTool({
        name: def.name,
        description: def.description,
        inputSchema: def.inputSchema,
        execute: async (input) => runTool(def.name, input),
      });
      registered.add(def.name);
      if (registration && typeof registration.then === 'function') {
        Promise.resolve(registration).catch((error) => {
          registered.delete(def.name);
          console.error(`WebMCP registration failed for "${def.name}".`, error);
        });
      }
    } catch (error) {
      console.error(`WebMCP registration failed for "${def.name}".`, error);
    }
  }
}
