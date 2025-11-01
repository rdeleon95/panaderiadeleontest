import { DashboardMetricCard } from "@/components/DashboardMetricCard";
import { SalesChart } from "@/components/SalesChart";
import { ProductionBatchCard } from "@/components/ProductionBatchCard";
import { OrderCard } from "@/components/OrderCard";
import { DollarSign, ShoppingBag, Package, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";

export default function Dashboard() {
  //todo: remove mock functionality
  const mockSalesData = [
    { day: "Lun", sales: 2400 },
    { day: "Mar", sales: 1800 },
    { day: "Mié", sales: 3200 },
    { day: "Jue", sales: 2800 },
    { day: "Vie", sales: 3500 },
    { day: "Sáb", sales: 4200 },
    { day: "Dom", sales: 3800 },
  ];

  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Panel Principal</h1>
          <p className="text-muted-foreground mt-1">Bienvenido de vuelta, Admin</p>
        </div>
        <Button size="lg" data-testid="button-new-sale">
          <Plus className="w-5 h-5 mr-2" />
          Nueva Venta
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <DashboardMetricCard
          title="Ventas Hoy"
          value="$3,850"
          icon={DollarSign}
          trend={{ value: "+12.5%", isPositive: true }}
          testId="metric-sales-today"
        />
        <DashboardMetricCard
          title="Pedidos Pendientes"
          value="8"
          icon={ShoppingBag}
          testId="metric-pending-orders"
        />
        <DashboardMetricCard
          title="Producción Hoy"
          value="450"
          icon={Package}
          trend={{ value: "+5.2%", isPositive: true }}
          testId="metric-production-today"
        />
        <DashboardMetricCard
          title="Alertas de Stock"
          value="3"
          icon={AlertTriangle}
          testId="metric-stock-alerts"
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <SalesChart data={mockSalesData} />
        <div className="space-y-4">
          <h3 className="text-xl font-semibold">Producción de Hoy</h3>
          <div className="space-y-4">
            <ProductionBatchCard
              id="001"
              productName="Bolillos"
              quantity={200}
              batchTime="06:00 AM"
              status="completado"
            />
            <ProductionBatchCard
              id="002"
              productName="Conchas"
              quantity={100}
              batchTime="07:30 AM"
              status="en_horno"
            />
          </div>
        </div>
      </div>

      <div>
        <h3 className="text-xl font-semibold mb-4">Pedidos Próximos</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <OrderCard
            id="001"
            customerName="María González"
            items={["50 Conchas", "30 Bolillos"]}
            total={450.00}
            status="pendiente"
            deliveryDate={tomorrow}
          />
          <OrderCard
            id="002"
            customerName="Juan Pérez"
            items={["1 Pastel de Chocolate"]}
            total={650.00}
            status="pendiente"
            deliveryDate={tomorrow}
          />
        </div>
      </div>
    </div>
  );
}
