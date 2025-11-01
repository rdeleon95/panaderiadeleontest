import { OrderCard } from '../OrderCard';

export default function OrderCardExample() {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8 bg-background">
      <OrderCard
        id="001"
        customerName="María González"
        items={["50 Conchas", "30 Bolillos", "20 Cuernitos"]}
        total={450.00}
        status="pendiente"
        deliveryDate={tomorrow}
      />
      <OrderCard
        id="002"
        customerName="Juan Pérez"
        items={["1 Pastel de Chocolate", "24 Galletas"]}
        total={650.00}
        status="completado"
        deliveryDate={nextWeek}
      />
      <OrderCard
        id="003"
        customerName="Rosa Martínez"
        items={["100 Bolillos"]}
        total={300.00}
        status="entregado"
        deliveryDate={new Date()}
      />
    </div>
  );
}
