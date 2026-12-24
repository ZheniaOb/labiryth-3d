import { useParams } from "react-router";
import { useEffect, useRef, useState } from "react";
import { socketUrl } from "../net/room";
import { type Orientation, phoneTilt } from "../game/phone";
import { type Tilt } from "../game/physics";

type Status = "łączenie…" | "połączono" | "rozłączono" | "Brak zgody na czujniki";

type IosOrientationEvent = typeof DeviceOrientationEvent & {
  requestPermission?: () => Promise<"granted" | "denied">;
};



export function ControllerPage() {
  const [tilt, setTilt] = useState<Tilt>({ x: 0, y: 0 });
  const { roomId } = useParams();
  const [status, setStatus] = useState<Status>("łączenie…");
  const baseRef = useRef<Orientation | null>(null);

async function onEnableSensors() {
  const ios: IosOrientationEvent = DeviceOrientationEvent;

  if(ios.requestPermission === undefined) {
    return
  }

  const answer = await ios.requestPermission();

  if(answer !== 'granted') {
    setStatus('Brak zgody na czujniki')
  }
}

  useEffect(() => {
    if (roomId === undefined) {
      return;
    }

    const socket = new WebSocket(socketUrl(roomId));
    socket.onopen = () => setStatus("połączono");
    socket.onclose = () => setStatus("rozłączono");

    function onOrientation(e: DeviceOrientationEvent) {
      if (e.beta === null || e.gamma === null) {
        return;
      }

      const now: Orientation = { beta: e.beta, gamma: e.gamma };
      baseRef.current ??= now;
      const next = phoneTilt(baseRef.current, now);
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
      <p>Status: {status}</p>
      <p>
        x: {tilt.x.toFixed(1)} y: {tilt.y.toFixed(1)}
      </p>
      <button
        onClick={() => {
          baseRef.current = null;
        }}
      >
        Kalibruj
      </button>
      <button onClick={onEnableSensors}>Włącz czujniki</button>
    </div>
  );
}
