import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CheckCircle, Eye } from "lucide-react";
import { format } from "date-fns";
import { es } from "date-fns/locale";

interface OrderCardProps {
  id: string;
  customerName: string;
  items: string[];
  total: number;
  status: "pendiente" | "completado" | "entregado";
  deliveryDate: Date;
  onViewDetails?: (id: string) => void;
  onMarkComplete?: (id: string) => void;
}

export function OrderCard({ 
  id, 
  customerName, 
  items, 
  total, 
  status, 
  deliveryDate,
  onViewDetails,
  onMarkComplete 
}: OrderCardProps) {
  const statusColors = {
    pendiente: "bg-yellow-500",
    completado: "bg-blue-500",
    entregado: "bg-green-600",
  };

  const statusLabels = {
    pendiente: "Pendiente",
    completado: "Completado",
    entregado: "Entregado",
  };

  const handleViewDetails = () => {
    onViewDetails?.(id);
    console.log(`Viewing details for order: ${id}`);
  };

  const handleMarkComplete = () => {
    onMarkComplete?.(id);
    console.log(`Marking order ${id} as complete`);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid={`order-card-${id}`}>
      <div className="flex items-start justify-between mb-4">
        <div>
          <h3 className="font-semibold text-lg" data-testid={`text-customer-${id}`}>{customerName}</h3>
          <p className="text-sm text-muted-foreground" data-testid={`text-order-id-${id}`}>
            Pedido #{id}
          </p>
        </div>
        <Badge className={statusColors[status]} data-testid={`badge-status-${id}`}>
          {statusLabels[status]}
        </Badge>
      </div>
      
      <div className="space-y-2 mb-4">
        <p className="text-sm text-muted-foreground">Productos:</p>
        <ul className="text-sm space-y-1">
          {items.map((item, index) => (
            <li key={index} className="text-foreground">• {item}</li>
          ))}
        </ul>
      </div>

      <div className="flex items-center justify-between mb-4">
        <div>
          <p className="text-sm text-muted-foreground">Entrega:</p>
          <p className="text-sm font-semibold" data-testid={`text-delivery-date-${id}`}>
            {format(deliveryDate, "PPP", { locale: es })}
          </p>
        </div>
        <div className="text-right">
          <p className="text-sm text-muted-foreground">Total:</p>
          <p className="text-2xl font-bold font-mono text-primary" data-testid={`text-total-${id}`}>
            ${total.toFixed(2)}
          </p>
        </div>
      </div>

      <div className="flex gap-2">
        <Button
          variant="outline"
          className="flex-1"
          onClick={handleViewDetails}
          data-testid={`button-view-details-${id}`}
        >
          <Eye className="w-4 h-4 mr-2" />
          Ver Detalles
        </Button>
        {status === "pendiente" && (
          <Button
            className="flex-1"
            onClick={handleMarkComplete}
            data-testid={`button-mark-complete-${id}`}
          >
            <CheckCircle className="w-4 h-4 mr-2" />
            Marcar Completo
          </Button>
        )}
      </div>
    </Card>
  );
}
