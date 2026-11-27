export const stats = {
  farms: 1284, land: 48250, fields: 3420, greenhouses: 286, livestockFarms: 412,
  apiaries: 164, silkBatches: 38, products: 956, foodOrders: 1240, jobs: 327, tradeVolume: '$4.8M',
};

export const productionData = [
  { month: 'Jan', crops: 420, livestock: 240, greenhouse: 180 },
  { month: 'Feb', crops: 460, livestock: 260, greenhouse: 200 },
  { month: 'Mar', crops: 520, livestock: 280, greenhouse: 260 },
  { month: 'Apr', crops: 610, livestock: 300, greenhouse: 320 },
  { month: 'May', crops: 720, livestock: 340, greenhouse: 380 },
  { month: 'Jun', crops: 680, livestock: 360, greenhouse: 350 },
];

export const yieldTrend = [
  { year: '2022', wheat: 3.2, cotton: 2.8, tomato: 42 },
  { year: '2023', wheat: 3.5, cotton: 3.0, tomato: 45 },
  { year: '2024', wheat: 3.8, cotton: 3.2, tomato: 48 },
  { year: '2025', wheat: 4.1, cotton: 3.4, tomato: 52 },
  { year: '2026', wheat: 4.3, cotton: 3.5, tomato: 55 },
];

export const recentActivity = [
  { id: 1, text: 'Field "Samarqand-12" irrigation completed', time: '10 min ago', type: 'field' },
  { id: 2, text: 'New order #ORD-1042 from Green Market', time: '25 min ago', type: 'order' },
  { id: 3, text: 'Bee safety alert near Buloqboshi apiary', time: '1 hour ago', type: 'alert' },
  { id: 4, text: 'Greenhouse GH-08 temperature normalized', time: '2 hours ago', type: 'greenhouse' },
  { id: 5, text: 'Silk batch S-12 moved to cocoon stage', time: '3 hours ago', type: 'silk' },
];

export const alerts = [
  { id: 1, level: 'High', title: 'Pesticide treatment near apiary', detail: 'Field F-21, Fargona - verify before entry', tone: 'red' },
  { id: 2, level: 'Medium', title: 'Low feed inventory', detail: 'Mulberry leaves below threshold for S-12', tone: 'yellow' },
  { id: 3, level: 'Low', title: 'Rain expected', detail: 'Samarqand region, tomorrow 14:00', tone: 'blue' },
];

export const fields = [
  { id: 'F-01', name: 'Samarqand-12', owner: 'Dilshod Ergashev', region: 'Samarqand', area: 24, crop: 'Wheat', stage: 'Vegetative', irrigation: 'Drip', status: 'Active' },
  { id: 'F-02', name: 'Fargona-07', owner: 'Aziza T.', region: 'Fargona', area: 18, crop: 'Cotton', stage: 'Flowering', irrigation: 'Furrow', status: 'Active' },
  { id: 'F-03', name: 'Buxoro-03', owner: 'Karim B.', region: 'Buxoro', area: 32, crop: 'Tomato', stage: 'Harvest', irrigation: 'Drip', status: 'Harvesting' },
  { id: 'F-04', name: 'Xorazm-11', owner: 'Nodira S.', region: 'Xorazm', area: 15, crop: 'Melon', stage: 'Planting', irrigation: 'Sprinkler', status: 'Planned' },
];

export const greenhouses = [
  { id: 'GH-01', name: 'Green Valley 1', region: 'Toshkent', area: 1.2, crop: 'Tomato', temp: 24, humidity: 68, status: 'Normal' },
  { id: 'GH-02', name: 'Green Valley 2', region: 'Toshkent', area: 0.8, crop: 'Cucumber', temp: 26, humidity: 72, status: 'Warning' },
  { id: 'GH-03', name: 'Samarqand Glass', region: 'Samarqand', area: 2.0, crop: 'Pepper', temp: 23, humidity: 65, status: 'Normal' },
];

export const livestock = [
  { id: 'L-01', farm: 'Chorvoq Livestock', region: 'Toshkent', type: 'Cattle', count: 240, milk: '3200 L/day', status: 'Active' },
  { id: 'L-02', farm: 'Nurobod Farm', region: 'Samarqand', type: 'Sheep', count: 560, milk: '-', status: 'Active' },
  { id: 'L-03', farm: 'Qashqadaryo Poultry', region: 'Qashqadaryo', type: 'Poultry', count: 12000, milk: '-', status: 'Active' },
];

export const products = [
  { id: 'P-01', name: 'Tomato', category: 'Vegetables', seller: 'Green Valley', region: 'Toshkent', qty: '1200 kg', price: 9000, unit: 'kg', grade: 'A', status: 'Available' },
  { id: 'P-02', name: 'Wheat', category: 'Grains', seller: 'Samarqand Agro', region: 'Samarqand', qty: '40 t', price: 3200000, unit: 't', grade: 'A', status: 'Available' },
  { id: 'P-03', name: 'Fresh Milk', category: 'Dairy', seller: 'Chorvoq Livestock', region: 'Toshkent', qty: '500 L/day', price: 8500, unit: 'L', grade: 'Premium', status: 'Available' },
  { id: 'P-04', name: 'Cotton', category: 'Industrial', seller: 'Fargona Fields', region: 'Fargona', qty: '25 t', price: 9500000, unit: 't', grade: 'A', status: 'Available' },
  { id: 'P-05', name: 'Honey', category: 'Bee Products', seller: 'Buloqboshi Apiary', region: 'Andijon', qty: '300 kg', price: 85000, unit: 'kg', grade: 'Premium', status: 'Limited' },
];

export const jobs = [
  { id: 'J-01', title: 'Greenhouse Worker', employer: 'Green Valley', region: 'Toshkent', type: 'Seasonal', salary: '4,000,000 UZS/mo', status: 'Open' },
  { id: 'J-02', title: 'Agronomist', employer: 'Samarqand Agro', region: 'Samarqand', type: 'Full-time', salary: '8,000,000 UZS/mo', status: 'Open' },
  { id: 'J-03', title: 'Delivery Driver', employer: 'Agro Logistics', region: 'Buxoro', type: 'Full-time', salary: '5,500,000 UZS/mo', status: 'Open' },
];

export const shipments = [
  { id: 'SH-01', order: 'ORD-1042', origin: 'Toshkent', destination: 'Samarqand', vehicle: 'Refrigerated Truck', status: 'SHIPPED', eta: '2026-11-28' },
  { id: 'SH-02', order: 'ORD-1043', origin: 'Fargona', destination: 'Toshkent', vehicle: 'Truck', status: 'PREPARING', eta: '2026-11-29' },
  { id: 'SH-03', order: 'ORD-1039', origin: 'Buxoro', destination: 'Xorazm', vehicle: 'Truck', status: 'DELIVERED', eta: '2026-11-25' },
];
