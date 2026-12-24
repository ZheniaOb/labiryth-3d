import { useState, useEffect} from "react";
import { ROOM_ID } from "../net/room";
import  QRCode  from "qrcode";

export function RoomQr() {
const url = `${location.origin}/controller/${ROOM_ID}`;
const [src,setSrc] = useState("");

useEffect(() => {
    QRCode.toDataURL(url).then(setSrc);
},[url])


return (
    <div>
      {src !== "" && <img src={src} alt="Kod QR dla telefonu" />}
      <p>{url}</p>
    </div>
)
}