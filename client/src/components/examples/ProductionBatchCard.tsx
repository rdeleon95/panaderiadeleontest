import { ProductionBatchCard } from '../ProductionBatchCard';

export default function ProductionBatchCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 p-8 bg-background">
      <ProductionBatchCard
        id="001"
        productName="Bolillos"
        quantity={200}
        batchTime="06:00 AM"
        status="planificado"
      />
      <ProductionBatchCard
        id="002"
        productName="Conchas"
        quantity={100}
        batchTime="07:30 AM"
        status="en_horno"
      />
      <ProductionBatchCard
        id="003"
        productName="Cuernitos"
        quantity={80}
        batchTime="05:30 AM"
        status="completado"
      />
    </div>
  );
}
