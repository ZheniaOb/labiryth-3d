import { useParams } from "react-router";
import { useEffect, useState } from "react";
import { socketUrl } from "../net/room";
import { type Orientation, phoneTilt } from "../game/phone";
import { type Tilt } from "../game/physics";

export function ControllerPage() {
  const [tilt, setTilt] = useState<Tilt>({ x: 0, y: 0 });
  const { roomId } = useParams();

  useEffect(() => {
    if (roomId === undefined) {
      return;
    }
    const socket = new WebSocket(socketUrl(roomId));
    let base: Orientation | null = null;
    function onOrientation(e: DeviceOrientationEvent) {
      if (e.beta === null || e.gamma === null) {
        return;
      }
      const now: Orientation = { beta: e.beta, gamma: e.gamma };
      base ??= now;
      const next = phoneTilt(base, now);
      setTilt(next);
      if (socket.readyState === WebSocket.OPEN) {
        socket.send(`${next.x},${next.y}`);
      }
    }

    window.addEventListener("deviceorientation", onOrientation);
    return () => {
      window.removeEventListener("deviceorientation", onOrientation);
      socket.close();
    };
  }, [roomId]);
  return (
    <div>
      <h1>Pokój {roomId}</h1>
      <p>x: {tilt.x.toFixed(1)} y: {tilt.y.toFixed(1)}</p>
    </div>
  );
}
