import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Plus, Edit } from "lucide-react";

interface InventoryItemProps {
  id: string;
  name: string;
  quantity: number;
  unit: string;
  lowStockThreshold: number;
  cost: number;
  onEdit?: (id: string) => void;
  onAdd?: (id: string) => void;
}

export function InventoryItem({ 
  id, 
  name, 
  quantity, 
  unit, 
  lowStockThreshold, 
  cost,
  onEdit,
  onAdd 
}: InventoryItemProps) {
  const isLowStock = quantity <= lowStockThreshold;

  const handleEdit = () => {
    onEdit?.(id);
    console.log(`Editing inventory item: ${name}`);
  };

  const handleAdd = () => {
    onAdd?.(id);
    console.log(`Adding stock for: ${name}`);
  };

  return (
    <Card className="p-6 hover-elevate" data-testid={`inventory-item-${id}`}>
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-lg" data-testid={`text-item-name-${id}`}>{name}</h3>
            {isLowStock && (
              <Badge variant="destructive" className="text-xs" data-testid={`badge-low-stock-${id}`}>
                ¡Bajo Stock!
              </Badge>
            )}
          </div>
          <div className="mt-2 space-y-1">
            <p className="text-sm text-muted-foreground">
              Cantidad: <span className="font-semibold text-foreground font-mono" data-testid={`text-quantity-${id}`}>{quantity} {unit}</span>
            </p>
            <p className="text-sm text-muted-foreground">
              Costo: <span className="font-semibold text-foreground font-mono" data-testid={`text-cost-${id}`}>${cost.toFixed(2)} MXN</span>
            </p>
          </div>
        </div>
        <div className="flex gap-2">
          <Button
            size="icon"
            variant="outline"
            onClick={handleEdit}
            data-testid={`button-edit-${id}`}
          >
            <Edit className="w-4 h-4" />
          </Button>
          <Button
            size="icon"
            onClick={handleAdd}
            data-testid={`button-add-stock-${id}`}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
