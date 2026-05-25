import "server-only";

import { promises as fs } from "node:fs";
import path from "node:path";
import type { Content } from "./types";
import seedContent from "../../../data/content.json";

const BLOB_PATHNAME = "content/site.json";
const LOCAL_FILE = path.join(process.cwd(), "data", "content.json");

let cache: { data: Content; ts: number } | null = null;
const CACHE_TTL_MS = 5_000;

function hasBlob(): boolean {
  return Boolean(process.env.BLOB_READ_WRITE_TOKEN);
}

async function readFromFile(): Promise<Content> {
  try {
    const raw = await fs.readFile(LOCAL_FILE, "utf8");
    return JSON.parse(raw) as Content;
  } catch {
    return seedContent as Content;
  }
}

async function writeToFile(data: Content): Promise<void> {
  await fs.mkdir(path.dirname(LOCAL_FILE), { recursive: true });
  await fs.writeFile(LOCAL_FILE, JSON.stringify(data, null, 2), "utf8");
}

async function readFromBlob(): Promise<Content | null> {
  try {
    const { list } = await import("@vercel/blob");
    const result = await list({ prefix: BLOB_PATHNAME, limit: 1 });
    const match = result.blobs.find((b) => b.pathname === BLOB_PATHNAME);
    if (!match) return null;
    const res = await fetch(match.url, { cache: "no-store" });
    if (!res.ok) return null;
    return (await res.json()) as Content;
  } catch (err) {
    console.error("[storage] readFromBlob failed", err);
    return null;
  }
}

async function writeToBlob(data: Content): Promise<void> {
  const { put } = await import("@vercel/blob");
  await put(BLOB_PATHNAME, JSON.stringify(data, null, 2), {
    access: "public",
    contentType: "application/json",
    addRandomSuffix: false,
    allowOverwrite: true,
  });
}

export async function getContent(): Promise<Content> {
  const now = Date.now();
  if (cache && now - cache.ts < CACHE_TTL_MS) {
    return cache.data;
  }
  let data: Content;
  if (hasBlob()) {
    const remote = await readFromBlob();
    data = remote ?? (await readFromFile());
  } else {
    data = await readFromFile();
  }
  cache = { data, ts: now };
  return data;
}

export async function saveContent(data: Content): Promise<void> {
  if (hasBlob()) {
    await writeToBlob(data);
  } else {
    await writeToFile(data);
  }
  cache = { data, ts: Date.now() };
}

export function invalidateContentCache(): void {
  cache = null;
}
