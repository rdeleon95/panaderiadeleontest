import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";

export default function Settings() {
  return (
    <div className="space-y-8 max-w-4xl">
      <div>
        <h1 className="text-3xl font-bold">Configuración</h1>
        <p className="text-muted-foreground mt-1">Administra la configuración del sistema</p>
      </div>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Información de la Panadería</h3>
        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="bakery-name">Nombre de la Panadería</Label>
              <Input id="bakery-name" placeholder="Mi Panadería" data-testid="input-bakery-name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Teléfono</Label>
              <Input id="phone" placeholder="55 1234 5678" data-testid="input-phone" />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="address">Dirección</Label>
            <Input id="address" placeholder="Calle Principal #123" data-testid="input-address" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Notificaciones</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Alertas de Stock Bajo</p>
              <p className="text-sm text-muted-foreground">Recibe notificaciones cuando el inventario esté bajo</p>
            </div>
            <Switch data-testid="switch-low-stock" defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Recordatorios de Pedidos</p>
              <p className="text-sm text-muted-foreground">Notificaciones para pedidos próximos</p>
            </div>
            <Switch data-testid="switch-order-reminders" defaultChecked />
          </div>
          <Separator />
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Resumen Diario</p>
              <p className="text-sm text-muted-foreground">Enviar resumen de ventas al final del día</p>
            </div>
            <Switch data-testid="switch-daily-summary" />
          </div>
        </div>
      </Card>

      <Card className="p-6">
        <h3 className="text-xl font-semibold mb-4">Usuarios</h3>
        <p className="text-muted-foreground mb-4">Gestiona los usuarios del sistema</p>
        <Button data-testid="button-manage-users">Administrar Usuarios</Button>
      </Card>

      <div className="flex justify-end gap-4">
        <Button variant="outline" data-testid="button-cancel">Cancelar</Button>
        <Button data-testid="button-save">Guardar Cambios</Button>
      </div>
    </div>
  );
}
