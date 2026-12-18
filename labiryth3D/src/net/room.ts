import type { Tilt } from "../game/physics";
import { MAX_TILT } from "../game/config";

export const ROOM_ID = crypto.randomUUID().slice(0, 4).toUpperCase();

export function socketUrl(room: string): string {
  const protocol = location.protocol === "http:" ? "ws" : "wss";

  return `${protocol}://${location.host}/ws?room=${room}`;
}

export function parseTilt(text: string): Tilt | null {
  const [x, y] = text.split(",").map(Number);

  if (Math.abs(x) <= MAX_TILT && Math.abs(y) <= MAX_TILT) {
    return { x, y };
  }

  return null;
}
