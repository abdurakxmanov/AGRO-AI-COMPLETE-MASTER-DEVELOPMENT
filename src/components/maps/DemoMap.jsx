import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';

delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const points = [
  { name: 'Samarqand Farm', pos: [39.6542, 66.9597], type: 'Farm' },
  { name: 'Toshkent Greenhouse', pos: [41.2995, 69.2401], type: 'Greenhouse' },
  { name: 'Fargona Field', pos: [40.3864, 71.7864], type: 'Field' },
  { name: 'Andijon Apiary', pos: [40.7821, 72.3442], type: 'Apiary' },
  { name: 'Buxoro Livestock', pos: [39.7681, 64.4556], type: 'Livestock' },
];

export default function DemoMap({ height = 320 }) {
  return (
    <div className="card overflow-hidden">
      <div className="p-4 border-b border-gray-200 dark:border-gray-800 flex items-center justify-between">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 dark:text-white">GIS Map (Demo)</h3>
          <p className="text-xs text-gray-500">Demo coordinates - do not treat as exact boundaries.</p>
        </div>
      </div>
      <div style={{ height }}>
        <MapContainer center={[41.2, 64.5]} zoom={6} style={{ height: '100%', width: '100%' }} scrollWheelZoom={false}>
          <TileLayer attribution='&copy; OpenStreetMap' url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
          {points.map((p) => (
            <Marker key={p.name} position={p.pos}>
              <Popup><strong>{p.name}</strong><br />{p.type} · Demo</Popup>
            </Marker>
          ))}
        </MapContainer>
      </div>
    </div>
  );
}
