import { useEffect, useState } from "react";
import { sources } from "./catalog";
import { areaById } from "./paths";
import { resourceById } from "./registry";

export function managedReference(entry) {
  if (!entry || typeof entry.id !== "string" || !/^[a-f0-9]{24}$/i.test(entry.id) || !Object.hasOwn(sources, entry.reference) || typeof entry.title !== "string" || !entry.title.trim()) return null;
  const source = resourceById[`docs-${entry.reference}`];
  return {
    ...source,
    id: `managed-${entry.id}`,
    title: entry.title.trim().slice(0, 120),
    description: typeof entry.description === "string" && entry.description.trim() ? entry.description.trim().slice(0, 300) : source.description,
    area: Object.hasOwn(areaById, entry.category) ? entry.category : source.area,
  };
}

export default function useManagedReferences(enabled) {
  const [items, setItems] = useState([]);
  const api = import.meta.env.VITE_API_URL;
  useEffect(() => {
    if (!enabled || !api) return;
    const controller = new AbortController();
    const timeout = window.setTimeout(() => controller.abort(), 4500);
    fetch(`${api.replace(/\/+$/, "")}/api/learning-hub/references`, { signal: controller.signal, credentials: "omit" })
      .then((reply) => reply.ok ? reply.json() : null)
      .then((result) => {
        if (!controller.signal.aborted && Array.isArray(result?.references)) setItems(result.references.slice(0, 100).map(managedReference).filter(Boolean));
      })
      .catch(() => { /* The built-in library remains available. */ })
      .finally(() => window.clearTimeout(timeout));
    return () => {
      window.clearTimeout(timeout);
      controller.abort();
    };
  }, [api, enabled]);
  return items;
}
