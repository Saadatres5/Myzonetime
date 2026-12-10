/**
 * WebMCP — exposes MyZoneTime's time tools to in-browser AI agents.
 * Spec: navigator.modelContext.registerTool({ name, description, inputSchema, execute }).
 * Does nothing in browsers without WebMCP, so it is safe to ship everywhere.
 */
import { TOOL_DEFS, runTool } from '@/lib/timeTools.js';

const registeredToolsByContext = new WeakMap();

export function registerWebMcpTools() {
  let mc;
  try {
    mc = typeof navigator !== 'undefined' ? navigator.modelContext : undefined;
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
    if (registeredTools.has(def.name)) continue;
    try {
      const registration = mc.registerTool({
        name: def.name,
        description: def.description,
        inputSchema: def.inputSchema,
        annotations: def.annotations,
        execute: async (input) => runTool(def.name, input),
      });
      registeredTools.add(def.name);
      if (registration && typeof registration.then === 'function') {
        Promise.resolve(registration).catch((error) => {
          registeredTools.delete(def.name);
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
