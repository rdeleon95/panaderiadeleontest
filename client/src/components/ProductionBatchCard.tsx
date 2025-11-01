import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, CheckCircle } from "lucide-react";

interface ProductionBatchCardProps {
  id: string;
  productName: string;
  quantity: number;
  batchTime: string;
  status: "planificado" | "en_horno" | "completado";
  onMarkComplete?: (id: string) => void;
}

export function ProductionBatchCard({ 
  id, 
  productName, 
  quantity, 
  batchTime, 
  status,
  onMarkComplete 
}: ProductionBatchCardProps) {
  const statusColors = {
    planificado: "bg-gray-500",
    en_horno: "bg-orange-500",
    completado: "bg-green-600",
  };

  const statusLabels = {
    planificado: "Planificado",
    en_horno: "En Horno",
    completado: "Completado",
  };

  const handleMarkComplete = () => {
    onMarkComplete?.(id);
    console.log(`Marking batch ${id} as complete`);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid={`batch-card-${id}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg" data-testid={`text-product-${id}`}>{productName}</h3>
          <p className="text-sm text-muted-foreground">Lote #{id}</p>
        </div>
        <Badge className={statusColors[status]} data-testid={`badge-batch-status-${id}`}>
          {statusLabels[status]}
        </Badge>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <span className="text-muted-foreground">Cantidad:</span>
          <span className="font-semibold font-mono" data-testid={`text-quantity-${id}`}>{quantity} piezas</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock className="w-4 h-4 text-muted-foreground" />
          <span className="font-semibold" data-testid={`text-time-${id}`}>{batchTime}</span>
        </div>
      </div>

      {status !== "completado" && (
        <Button
          className="w-full"
          onClick={handleMarkComplete}
          data-testid={`button-complete-batch-${id}`}
        >
          <CheckCircle className="w-4 h-4 mr-2" />
          Marcar Completado
        </Button>
      )}
    </Card>
  );
}
