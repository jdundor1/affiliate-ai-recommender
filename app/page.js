import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-100 p-4">
      <h1 className="text-4xl font-bold text-center mb-4">
        Welcome to the AI Product Recommender
      </h1>
      <p className="text-lg text-gray-700 text-center mb-8">
        Find the best products for your needs with our AI-powered tool.
      </p>
      <div className="mt-8">
        <Link href="/products/123" className="bg-blue-500 hover:bg-blue-600 text-white font-bold py-3 px-6 rounded-full transition duration-300">
          Start Exploring
        </Link>
      </div>
    </div>
  );
}