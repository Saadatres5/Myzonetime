/**
 * WebMCP — exposes MyZoneTime's time tools to in-browser AI agents.
 * Spec: navigator.modelContext.registerTool({ name, description, inputSchema, execute }).
 * Does nothing in browsers without WebMCP, so it is safe to ship everywhere.
 */
import { TOOL_DEFS, runTool } from '@/lib/timeTools.js';

export function registerWebMcpTools() {
  let mc;
  try {
    mc = typeof navigator !== 'undefined' ? navigator.modelContext : undefined;
  } catch (error) {
    console.error('Could not access WebMCP modelContext:', error);
    return false;
  }
  if (!mc || typeof mc.registerTool !== 'function') return false;
  for (const def of TOOL_DEFS) {
    try {
      const registration = mc.registerTool({
        name: def.name,
        description: def.description,
        inputSchema: def.inputSchema,
        annotations: def.annotations,
        execute: async (input) => runTool(def.name, input),
      });
      if (registration && typeof registration.catch === 'function') {
        registration.catch((error) => console.error(`Could not register WebMCP tool "${def.name}":`, error));
      }
    } catch (error) {
      console.error(`Could not register WebMCP tool "${def.name}":`, error);
    }
  }
  return true;
}
