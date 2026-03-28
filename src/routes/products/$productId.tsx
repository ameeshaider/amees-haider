import { Link, createFileRoute } from '@tanstack/react-router'
import products from '../../data/products'
import { BuyButton } from '@/components/BuyButton'
import { useCart } from '@/store/cart'

export const Route = createFileRoute('/products/$productId')({
  component: RouteComponent,
  loader: async ({ params }) => {
    const product = products.find(
      (product) => product.id === +params.productId,
    )
    if (!product) {
      throw new Error('Product not found')
    }
    return product
  },
})

function RouteComponent() {
  const product = Route.useLoaderData()
  const { addToCart, items } = useCart()
  const inCart = items.some((i) => i.productId === product.id)

  return (
    <div className="max-w-6xl mx-auto px-5 py-10">
      <Link
        to="/"
        className="inline-flex items-center gap-2 text-purple-700 hover:text-purple-900 font-medium mb-8 transition-colors"
      >
        ← Back to collection
      </Link>

      <div className="flex flex-col md:flex-row gap-12">
        <div className="w-full md:w-[55%]">
          <div className="rounded-2xl overflow-hidden">
            <img
              src={product.image}
              alt={product.name}
              className="w-full object-cover"
            />
          </div>
        </div>

        <div className="w-full md:w-[45%] py-4">
          <div className="flex items-center gap-2 mb-3">
            <span
              className={`text-xs font-semibold px-2.5 py-1 rounded-full ${
                product.category === 'tops'
                  ? 'bg-purple-100 text-purple-700'
                  : 'bg-indigo-100 text-indigo-700'
              }`}
            >
              {product.category === 'tops' ? 'Tops' : 'Bottoms'}
            </span>
            {product.badge && (
              <span className="bg-red-100 text-red-600 text-xs font-bold px-2.5 py-1 rounded-full">
                {product.badge}
              </span>
            )}
          </div>

          <h1 className="text-4xl font-black mb-2">{product.name}</h1>
          <p className="text-3xl font-black text-gray-900 mb-6">
            ${(product.price / 100).toFixed(2)}
          </p>

          <p className="text-gray-600 leading-relaxed mb-8">
            {product.description}
          </p>

          <div className="flex gap-3">
            <button
              onClick={() =>
                addToCart({
                  productId: product.id,
                  name: product.name,
                  price: product.price,
                })
              }
              className={`flex-1 py-4 rounded-xl font-bold text-lg transition-all ${
                inCart
                  ? 'bg-green-600 text-white'
                  : 'bg-red-600 hover:bg-red-700 text-white hover:scale-[1.02]'
              }`}
            >
              {inCart ? '✓ Added to Cart' : 'Add to Cart'}
            </button>
            <BuyButton
              productId={product.id}
              className="px-6 py-4 bg-gray-900 hover:bg-gray-700 text-white rounded-xl font-bold text-lg transition-colors border-0"
            />
          </div>

          <div className="mt-8 grid grid-cols-3 gap-4 border-t pt-8">
            {[
              { icon: '⚡', label: 'Fast Shipping' },
              { icon: '↩️', label: 'Easy Returns' },
              { icon: '✦', label: 'Premium Quality' },
            ].map(({ icon, label }) => (
              <div key={label} className="text-center">
                <div className="text-2xl mb-1">{icon}</div>
                <div className="text-xs text-gray-500 font-medium">{label}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
