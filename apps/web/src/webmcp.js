/**
 * WebMCP — exposes MyZoneTime's time tools to in-browser AI agents.
 * Spec: navigator.modelContext.registerTool({ name, description, inputSchema, execute }).
 * Does nothing in browsers without WebMCP, so it is safe to ship everywhere.
 */
import { TOOL_DEFS, runTool } from '@/lib/timeTools.js';

export function registerWebMcpTools() {
  try {
    const mc = typeof navigator !== 'undefined' ? navigator.modelContext : undefined;
    if (!mc || typeof mc.registerTool !== 'function') return;
    for (const def of TOOL_DEFS) {
      try {
        mc.registerTool({
          name: def.name,
          description: def.description,
          inputSchema: def.inputSchema,
          annotations: def.annotations,
          execute: async (input) => runTool(def.name, input),
        });
      } catch { /* already registered or rejected — ignore */ }
    }
  } catch { /* never break the page for an agent feature */ }
}
