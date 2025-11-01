import { Card } from "@/components/ui/card";
import { SalesChart } from "@/components/SalesChart";
import { Button } from "@/components/ui/button";
import { Download } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

export default function Reports() {
  //todo: remove mock functionality
  const weeklySales = [
    { day: "Lun", sales: 2400 },
    { day: "Mar", sales: 1800 },
    { day: "Mié", sales: 3200 },
    { day: "Jue", sales: 2800 },
    { day: "Vie", sales: 3500 },
    { day: "Sáb", sales: 4200 },
    { day: "Dom", sales: 3800 },
  ];

  const topProducts = [
    { name: "Concha", sold: 450, revenue: 3825 },
    { name: "Bolillo", sold: 890, revenue: 2670 },
    { name: "Cuernito", sold: 320, revenue: 3200 },
    { name: "Pan de Muerto", sold: 120, revenue: 3000 },
  ];

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Reportes</h1>
          <p className="text-muted-foreground mt-1">Análisis de ventas y finanzas</p>
        </div>
        <Button size="lg" variant="outline" data-testid="button-export">
          <Download className="w-5 h-5 mr-2" />
          Exportar
        </Button>
      </div>

      <Tabs defaultValue="sales" className="w-full">
        <TabsList data-testid="tabs-report-type">
          <TabsTrigger value="sales" data-testid="tab-sales">Ventas</TabsTrigger>
          <TabsTrigger value="products" data-testid="tab-products">Productos</TabsTrigger>
          <TabsTrigger value="costs" data-testid="tab-costs">Costos</TabsTrigger>
        </TabsList>

        <TabsContent value="sales" className="mt-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Total Semanal</p>
              <p className="text-4xl font-bold mt-2 font-mono" data-testid="text-weekly-total">$21,700</p>
              <p className="text-sm text-muted-foreground mt-1">Últimos 7 días</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Promedio Diario</p>
              <p className="text-4xl font-bold mt-2 font-mono" data-testid="text-daily-average">$3,100</p>
              <p className="text-sm text-muted-foreground mt-1">Esta semana</p>
            </Card>
            <Card className="p-6">
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">Mejor Día</p>
              <p className="text-4xl font-bold mt-2 font-mono" data-testid="text-best-day">$4,200</p>
              <p className="text-sm text-muted-foreground mt-1">Sábado</p>
            </Card>
          </div>
          <SalesChart data={weeklySales} />
        </TabsContent>

        <TabsContent value="products" className="mt-6">
          <Card className="p-6">
            <h3 className="text-xl font-semibold mb-4">Productos Más Vendidos</h3>
            <div className="space-y-4">
              {topProducts.map((product, index) => (
                <div key={product.name} className="flex items-center justify-between p-4 bg-muted/50 rounded-lg" data-testid={`product-row-${index}`}>
                  <div className="flex items-center gap-4">
                    <span className="text-2xl font-bold text-muted-foreground">#{index + 1}</span>
                    <div>
                      <p className="font-semibold">{product.name}</p>
                      <p className="text-sm text-muted-foreground">{product.sold} unidades vendidas</p>
                    </div>
                  </div>
                  <p className="text-2xl font-bold font-mono text-primary">${product.revenue.toFixed(2)}</p>
                </div>
              ))}
            </div>
          </Card>
        </TabsContent>

        <TabsContent value="costs" className="mt-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Resumen de Costos</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Ingredientes</span>
                  <span className="font-semibold font-mono" data-testid="text-ingredient-cost">$8,500</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Suministros</span>
                  <span className="font-semibold font-mono" data-testid="text-supplies-cost">$1,200</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Operación</span>
                  <span className="font-semibold font-mono" data-testid="text-operation-cost">$2,800</span>
                </div>
                <div className="h-px bg-border my-2" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Total</span>
                  <span className="text-2xl font-bold font-mono text-destructive" data-testid="text-total-cost">$12,500</span>
                </div>
              </div>
            </Card>
            <Card className="p-6">
              <h3 className="text-xl font-semibold mb-4">Ganancia</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Ventas Totales</span>
                  <span className="font-semibold font-mono" data-testid="text-total-sales">$21,700</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Costos Totales</span>
                  <span className="font-semibold font-mono" data-testid="text-costs">$12,500</span>
                </div>
                <div className="h-px bg-border my-2" />
                <div className="flex items-center justify-between">
                  <span className="font-semibold">Ganancia Neta</span>
                  <span className="text-2xl font-bold font-mono text-green-600" data-testid="text-net-profit">$9,200</span>
                </div>
              </div>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
