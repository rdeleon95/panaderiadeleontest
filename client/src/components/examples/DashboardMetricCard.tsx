import { DashboardMetricCard } from '../DashboardMetricCard';
import { DollarSign, ShoppingBag, Package, TrendingUp } from 'lucide-react';

export default function DashboardMetricCardExample() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 p-8 bg-background">
      <DashboardMetricCard
        title="Ventas Hoy"
        value="$2,450"
        icon={DollarSign}
        trend={{ value: "+12.5%", isPositive: true }}
        testId="metric-sales"
      />
      <DashboardMetricCard
        title="Pedidos"
        value="24"
        icon={ShoppingBag}
        trend={{ value: "+8.2%", isPositive: true }}
        testId="metric-orders"
      />
      <DashboardMetricCard
        title="Producción"
        value="350"
        icon={Package}
        trend={{ value: "-3.1%", isPositive: false }}
        testId="metric-production"
      />
      <DashboardMetricCard
        title="Productos"
        value="12"
        icon={TrendingUp}
        testId="metric-products"
      />
    </div>
  );
}
