import { ProductCard } from "@/components/ProductCard";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { useState } from "react";

export default function PointOfSale() {
  //todo: remove mock functionality
  const [cart, setCart] = useState<Record<string, { name: string; price: number; quantity: number }>>({});

  const products = [
    { id: "1", name: "Concha", price: 8.50 },
    { id: "2", name: "Bolillo", price: 3.00 },
    { id: "3", name: "Cuernito", price: 10.00 },
    { id: "4", name: "Oreja", price: 12.00 },
    { id: "5", name: "Polvorón", price: 9.00 },
    { id: "6", name: "Dona", price: 15.00 },
    { id: "7", name: "Pan de Muerto", price: 25.00 },
    { id: "8", name: "Galleta", price: 5.00 },
  ];

  const handleQuantityChange = (id: string, quantity: number) => {
    const product = products.find(p => p.id === id);
    if (!product) return;

    if (quantity === 0) {
      const newCart = { ...cart };
      delete newCart[id];
      setCart(newCart);
    } else {
      setCart({
        ...cart,
        [id]: {
          name: product.name,
          price: product.price,
          quantity,
        },
      });
    }
  };

  const total = Object.values(cart).reduce((sum, item) => sum + (item.price * item.quantity), 0);
  const itemCount = Object.values(cart).reduce((sum, item) => sum + item.quantity, 0);

  const handleCheckout = () => {
    console.log('Processing sale:', { cart, total });
    setCart({});
  };

  return (
    <div className="h-full flex gap-6">
      <div className="flex-1">
        <div className="mb-6">
          <h1 className="text-3xl font-bold">Punto de Venta</h1>
          <p className="text-muted-foreground mt-1">Selecciona productos para vender</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {products.map((product) => (
            <ProductCard
              key={product.id}
              {...product}
              onQuantityChange={handleQuantityChange}
            />
          ))}
        </div>
      </div>

      <div className="w-80 lg:w-96">
        <Card className="p-6 sticky top-6">
          <h2 className="text-xl font-semibold mb-4">Carrito</h2>
          
          {Object.keys(cart).length === 0 ? (
            <p className="text-center text-muted-foreground py-8" data-testid="text-empty-cart">
              Carrito vacío
            </p>
          ) : (
            <div className="space-y-4">
              {Object.entries(cart).map(([id, item]) => (
                <div key={id} className="flex items-center justify-between" data-testid={`cart-item-${id}`}>
                  <div className="flex-1">
                    <p className="font-medium">{item.name}</p>
                    <p className="text-sm text-muted-foreground">
                      {item.quantity} × ${item.price.toFixed(2)}
                    </p>
                  </div>
                  <p className="font-semibold font-mono">
                    ${(item.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>
          )}

          <Separator className="my-4" />

          <div className="space-y-2">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-mono" data-testid="text-subtotal">${total.toFixed(2)}</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Items</span>
              <span className="font-mono" data-testid="text-item-count">{itemCount}</span>
            </div>
          </div>

          <Separator className="my-4" />

          <div className="flex items-center justify-between mb-6">
            <span className="text-lg font-semibold">Total</span>
            <span className="text-3xl font-bold font-mono text-primary" data-testid="text-total">
              ${total.toFixed(2)}
            </span>
          </div>

          <Button
            size="lg"
            className="w-full h-16 text-lg"
            disabled={Object.keys(cart).length === 0}
            onClick={handleCheckout}
            data-testid="button-checkout"
          >
            Cobrar
          </Button>
        </Card>
      </div>
    </div>
  );
}
