import { ProductCard } from '../ProductCard';

export default function ProductCardExample() {
  return (
    <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 p-8 bg-background">
      <ProductCard id="1" name="Concha" price={8.50} />
      <ProductCard id="2" name="Bolillo" price={3.00} />
      <ProductCard id="3" name="Cuernito" price={10.00} />
      <ProductCard id="4" name="Oreja" price={12.00} />
    </div>
  );
}
