import { OrderCard } from "@/components/OrderCard";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Orders() {
  //todo: remove mock functionality
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  
  const nextWeek = new Date();
  nextWeek.setDate(nextWeek.getDate() + 7);

  const orders = [
    {
      id: "001",
      customerName: "María González",
      items: ["50 Conchas", "30 Bolillos", "20 Cuernitos"],
      total: 450.00,
      status: "pendiente" as const,
      deliveryDate: tomorrow,
    },
    {
      id: "002",
      customerName: "Juan Pérez",
      items: ["1 Pastel de Chocolate", "24 Galletas"],
      total: 650.00,
      status: "pendiente" as const,
      deliveryDate: nextWeek,
    },
    {
      id: "003",
      customerName: "Rosa Martínez",
      items: ["100 Bolillos"],
      total: 300.00,
      status: "completado" as const,
      deliveryDate: tomorrow,
    },
    {
      id: "004",
      customerName: "Carlos López",
      items: ["2 Roscas de Reyes"],
      total: 800.00,
      status: "entregado" as const,
      deliveryDate: new Date(),
    },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Pedidos</h1>
          <p className="text-muted-foreground mt-1">Gestiona pedidos de clientes</p>
        </div>
        <Button size="lg" data-testid="button-new-order">
          <Plus className="w-5 h-5 mr-2" />
          Nuevo Pedido
        </Button>
      </div>

      <Tabs defaultValue="all" className="w-full">
        <TabsList data-testid="tabs-order-filter">
          <TabsTrigger value="all" data-testid="tab-all">Todos</TabsTrigger>
          <TabsTrigger value="pendiente" data-testid="tab-pending">Pendientes</TabsTrigger>
          <TabsTrigger value="completado" data-testid="tab-completed">Completados</TabsTrigger>
          <TabsTrigger value="entregado" data-testid="tab-delivered">Entregados</TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <OrderCard key={order.id} {...order} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="pendiente" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.filter(o => o.status === "pendiente").map((order) => (
              <OrderCard key={order.id} {...order} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="completado" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.filter(o => o.status === "completado").map((order) => (
              <OrderCard key={order.id} {...order} />
            ))}
          </div>
        </TabsContent>

        <TabsContent value="entregado" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.filter(o => o.status === "entregado").map((order) => (
              <OrderCard key={order.id} {...order} />
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
