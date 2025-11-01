import { ProductionBatchCard } from "@/components/ProductionBatchCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Production() {
  //todo: remove mock functionality
  const batches = [
    { id: "001", productName: "Bolillos", quantity: 200, batchTime: "06:00 AM", status: "completado" as const },
    { id: "002", productName: "Conchas", quantity: 100, batchTime: "07:30 AM", status: "en_horno" as const },
    { id: "003", productName: "Cuernitos", quantity: 80, batchTime: "08:00 AM", status: "planificado" as const },
    { id: "004", productName: "Orejas", quantity: 60, batchTime: "09:00 AM", status: "planificado" as const },
    { id: "005", productName: "Polvorones", quantity: 120, batchTime: "10:00 AM", status: "planificado" as const },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Planificador de Producción</h1>
          <p className="text-muted-foreground mt-1">Gestiona los lotes de producción diaria</p>
        </div>
        <Button size="lg" data-testid="button-new-batch">
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Lote
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {batches.map((batch) => (
          <ProductionBatchCard key={batch.id} {...batch} />
        ))}
      </div>
    </div>
  );
}
