import { InventoryItem } from "@/components/InventoryItem";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Card } from "@/components/ui/card";
import { AlertTriangle } from "lucide-react";

export default function Inventory() {
  //todo: remove mock functionality
  const items = [
    { id: "1", name: "Harina", quantity: 15, unit: "kg", lowStockThreshold: 20, cost: 45.00 },
    { id: "2", name: "Manteca", quantity: 50, unit: "kg", lowStockThreshold: 10, cost: 120.00 },
    { id: "3", name: "Azúcar", quantity: 8, unit: "kg", lowStockThreshold: 15, cost: 35.00 },
    { id: "4", name: "Huevos", quantity: 120, unit: "piezas", lowStockThreshold: 50, cost: 3.50 },
    { id: "5", name: "Sal", quantity: 25, unit: "kg", lowStockThreshold: 10, cost: 15.00 },
    { id: "6", name: "Levadura", quantity: 5, unit: "kg", lowStockThreshold: 8, cost: 85.00 },
  ];

  const lowStockCount = items.filter(item => item.quantity <= item.lowStockThreshold).length;

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Inventario</h1>
          <p className="text-muted-foreground mt-1">Administra ingredientes y suministros</p>
        </div>
        <Button size="lg" data-testid="button-add-ingredient">
          <Plus className="w-5 h-5 mr-2" />
          Agregar Ingrediente
        </Button>
      </div>

      {lowStockCount > 0 && (
        <Card className="p-4 bg-destructive/10 border-destructive" data-testid="alert-low-stock">
          <div className="flex items-center gap-3">
            <AlertTriangle className="w-5 h-5 text-destructive" />
            <p className="font-semibold text-destructive">
              ¡Tienes {lowStockCount} ingrediente{lowStockCount > 1 ? 's' : ''} con bajo stock!
            </p>
          </div>
        </Card>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {items.map((item) => (
          <InventoryItem key={item.id} {...item} />
        ))}
      </div>
    </div>
  );
}
