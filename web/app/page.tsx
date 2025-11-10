import { getProducts } from "../lib/products";
import ProductView from "../components/Product";
import GoCart from "../components/GoCart";

export default async function Home() {
  const products = await getProducts()
  return (
    <div className="flex min-h-screen flex-col items-center justify-between py-2 px-4 bg-gray-100 dark:bg-gray-900">
      <main className="container mx-auto mt-8 px-4">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-800 dark:text-gray-100">
            Welcome to Izyane E-commerce
          </h1>
          <p className="mt-4 text-gray-600 dark:text-gray-300">
            Explore our collection of amazing products!
          </p>
          <GoCart />
        </div>
        {products?.map(product => (
          <div key={product.id} className="mb-8">
            <ProductView key={product.id} product={product} />
          </div>
        ))}
      </main>
    </div>
  );
}
