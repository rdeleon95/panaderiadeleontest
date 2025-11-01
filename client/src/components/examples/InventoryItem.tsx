import { InventoryItem } from '../InventoryItem';

export default function InventoryItemExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 p-8 bg-background max-w-6xl">
      <InventoryItem
        id="1"
        name="Harina"
        quantity={15}
        unit="kg"
        lowStockThreshold={20}
        cost={45.00}
      />
      <InventoryItem
        id="2"
        name="Manteca"
        quantity={50}
        unit="kg"
        lowStockThreshold={10}
        cost={120.00}
      />
      <InventoryItem
        id="3"
        name="Azúcar"
        quantity={8}
        unit="kg"
        lowStockThreshold={15}
        cost={35.00}
      />
      <InventoryItem
        id="4"
        name="Huevos"
        quantity={120}
        unit="piezas"
        lowStockThreshold={50}
        cost={3.50}
      />
    </div>
  );
}
