export default function ProductPage({ params }) {
  const { id } = params;

  // Placeholder for product data
  const product = {
    name: "Sample Product " + id,
    description: "This is a great product for all your needs. It's durable, high-quality, and comes highly recommended.",
    affiliateLink: "#"
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold text-center mb-4">
        {product.name}
      </h1>
      <p className="text-lg text-gray-700 text-center mb-8">
        {product.description}
      </p>
      <a href={product.affiliateLink} className="bg-green-500 hover:bg-green-600 text-white font-bold py-3 px-6 rounded-full transition duration-300">
        Buy Now
      </a>
    </div>
  );
}