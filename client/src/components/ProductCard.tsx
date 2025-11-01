import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Plus, Minus } from "lucide-react";
import { useState } from "react";

interface ProductCardProps {
  id: string;
  name: string;
  price: number;
  image?: string;
  onQuantityChange?: (id: string, quantity: number) => void;
}

export function ProductCard({ id, name, price, image, onQuantityChange }: ProductCardProps) {
  const [quantity, setQuantity] = useState(0);

  const handleIncrease = () => {
    const newQuantity = quantity + 1;
    setQuantity(newQuantity);
    onQuantityChange?.(id, newQuantity);
    console.log(`Added ${name}, new quantity: ${newQuantity}`);
  };

  const handleDecrease = () => {
    if (quantity > 0) {
      const newQuantity = quantity - 1;
      setQuantity(newQuantity);
      onQuantityChange?.(id, newQuantity);
      console.log(`Removed ${name}, new quantity: ${newQuantity}`);
    }
  };

  return (
    <Card className="overflow-hidden hover-elevate" data-testid={`product-card-${id}`}>
      <div className="aspect-square bg-muted flex items-center justify-center">
        {image ? (
          <img src={image} alt={name} className="w-full h-full object-cover" />
        ) : (
          <div className="text-6xl">🥖</div>
        )}
      </div>
      <div className="p-4">
        <h3 className="font-semibold text-lg" data-testid={`text-product-name-${id}`}>{name}</h3>
        <p className="text-2xl font-bold font-mono text-primary mt-1" data-testid={`text-product-price-${id}`}>
          ${price.toFixed(2)}
        </p>
        <div className="flex items-center gap-2 mt-4">
          <Button
            size="icon"
            variant="outline"
            onClick={handleDecrease}
            disabled={quantity === 0}
            data-testid={`button-decrease-${id}`}
            className="h-12 w-12"
          >
            <Minus className="w-4 h-4" />
          </Button>
          <div className="flex-1 text-center">
            <span className="text-2xl font-bold font-mono" data-testid={`text-quantity-${id}`}>{quantity}</span>
          </div>
          <Button
            size="icon"
            onClick={handleIncrease}
            data-testid={`button-increase-${id}`}
            className="h-12 w-12"
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
