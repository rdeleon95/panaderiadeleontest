import { SalesChart } from '../SalesChart';

export default function SalesChartExample() {
  const mockData = [
    { day: "Lun", sales: 2400 },
    { day: "Mar", sales: 1800 },
    { day: "Mié", sales: 3200 },
    { day: "Jue", sales: 2800 },
    { day: "Vie", sales: 3500 },
    { day: "Sáb", sales: 4200 },
    { day: "Dom", sales: 3800 },
  ];

  return (
    <div className="p-8 bg-background max-w-4xl">
      <SalesChart data={mockData} />
    </div>
  );
}
