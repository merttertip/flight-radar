import { divIcon } from "leaflet";

// Harita üzerinde ekrana basılacak iconu oluşturun
export const getIcon = (flight, activeflightId) =>
  divIcon({
    html: `<div>
        <img src="/plane.svg" style="width:30px; transform: rotate(${flight.track - 45}deg)" />
    </div>`,
    iconSize: [30, 30],
    className: `marker ${activeflightId && "passive-marker"} ${activeflightId === flight.flightid && "active-marker"}`,
  });

export const formatDate = (unixTime) => {
  // değer yoksa null döndür
  if (!unixTime || unixTime === 0) return null;

  // saniye formatındaki veriyi milisaniye formatına çevir
  const formatted = new Date(unixTime * 100);

  // saat ve dakikayı döndür
  return formatted.toLocaleTimeString("tr", {
    hour: "2-digit",
    minute: "2-digit",
  });
};
