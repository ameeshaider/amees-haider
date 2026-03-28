import { Link, createFileRoute } from '@tanstack/react-router'
import products from '@/data/products'
import { useCart } from '@/store/cart'

export const Route = createFileRoute('/')({
  component: HomePage,
})

function AddToCartButton({ productId }: { productId: number }) {
  const { addToCart, items } = useCart()
  const product = products.find((p) => p.id === productId)!
  const inCart = items.some((i) => i.productId === productId)

  return (
    <button
      onClick={() =>
        addToCart({ productId, name: product.name, price: product.price })
      }
      className={`px-5 py-2.5 rounded-xl text-sm font-bold transition-all ${
        inCart
          ? 'bg-green-600 text-white'
          : 'bg-red-600 hover:bg-red-700 text-white'
      }`}
    >
      {inCart ? '✓ In Cart' : 'Add to Cart'}
    </button>
  )
}

function ProductCard({ product }: { product: (typeof products)[number] }) {
  return (
    <div className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-shadow duration-300 group flex flex-col">
      <Link
        to="/products/$productId"
        params={{ productId: product.id.toString() }}
        className="block relative overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          className="w-full aspect-square object-cover group-hover:scale-105 transition-transform duration-500"
        />
        {product.badge && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs font-bold px-2.5 py-1 rounded-full">
            {product.badge}
          </span>
        )}
        <span
          className={`absolute top-3 right-3 text-xs font-semibold px-2.5 py-1 rounded-full ${
            product.category === 'tops'
              ? 'bg-purple-100 text-purple-700'
              : 'bg-indigo-100 text-indigo-700'
          }`}
        >
          {product.category === 'tops' ? 'Tops' : 'Bottoms'}
        </span>
      </Link>
      <div className="p-5 flex flex-col flex-1">
        <Link
          to="/products/$productId"
          params={{ productId: product.id.toString() }}
          className="hover:text-purple-700 transition-colors"
        >
          <h3 className="text-lg font-bold mb-1">{product.name}</h3>
        </Link>
        <p className="text-sm text-gray-500 flex-1 mb-4">
          {product.shortDescription}
        </p>
        <div className="flex items-center justify-between">
          <span className="text-2xl font-black text-gray-900">
            ${(product.price / 100).toFixed(2)}
          </span>
          <AddToCartButton productId={product.id} />
        </div>
      </div>
    </div>
  )
}

function HomePage() {
  const tops = products.filter((p) => p.category === 'tops')
  const bottoms = products.filter((p) => p.category === 'bottoms')

  return (
    <main>
      {/* Hero */}
      <section className="bg-gradient-to-br from-purple-900 via-purple-800 to-indigo-900 text-white py-28 px-5 text-center">
        <p className="text-red-400 uppercase tracking-widest text-sm font-bold mb-4">
          New Collection 2026
        </p>
        <h1 className="text-5xl md:text-7xl font-black leading-tight mb-6">
          WEAR THE
          <br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-pink-400">
            STREETS
          </span>
        </h1>
        <p className="text-purple-200 text-lg md:text-xl max-w-xl mx-auto mb-10">
          Premium urban fashion for those who live by their own rules. Quality
          materials, bold designs, fast shipping.
        </p>
        <a
          href="#catalog"
          className="inline-block bg-red-600 hover:bg-red-500 text-white font-bold px-10 py-4 rounded-full text-lg transition-all hover:scale-105 shadow-lg shadow-red-900/40"
        >
          Shop Now
        </a>
      </section>

      {/* Product Catalog */}
      <section id="catalog" className="max-w-7xl mx-auto px-5 py-20">
        <div className="text-center mb-14">
          <h2 className="text-4xl font-black mb-3">The Collection</h2>
          <p className="text-gray-500">
            Handpicked essentials for your wardrobe
          </p>
        </div>

        <div>
          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-red-500 rounded-full inline-block"></span>
            Tops
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6 mb-14">
            {tops.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
            <span className="w-8 h-1 bg-purple-500 rounded-full inline-block"></span>
            Bottoms
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-6">
            {bottoms.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section
        id="features"
        className="bg-gradient-to-br from-gray-900 to-purple-950 text-white py-20 px-5"
      >
        <div className="max-w-5xl mx-auto text-center mb-14">
          <h2 className="text-4xl font-black mb-3">Why StreetWear?</h2>
          <p className="text-gray-400">
            We don't just sell clothes — we back them up.
          </p>
        </div>
        <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: '⚡',
              title: 'Fast Shipping',
              desc: 'Orders ship within 24 hours. Free shipping on all orders over $50. Track your package every step of the way.',
            },
            {
              icon: '↩️',
              title: 'Easy Returns',
              desc: "30-day hassle-free returns. If you're not 100% satisfied, we'll make it right — no questions asked.",
            },
            {
              icon: '✦',
              title: 'Quality Materials',
              desc: 'Every piece is crafted from premium fabrics that hold their shape, color, and feel wash after wash.',
            },
          ].map(({ icon, title, desc }) => (
            <div
              key={title}
              className="bg-white/5 border border-white/10 rounded-2xl p-8 hover:bg-white/10 transition-colors"
            >
              <div className="text-4xl mb-4">{icon}</div>
              <h3 className="text-xl font-bold mb-3">{title}</h3>
              <p className="text-gray-400 leading-relaxed text-sm">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-gray-400 py-14 px-5">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
          <div>
            <p className="text-white font-black text-2xl mb-3">
              STREET<span className="text-red-400">WEAR</span>
            </p>
            <p className="text-sm leading-relaxed">
              Premium urban fashion since 2024. Designed on the streets, built
              to last.
            </p>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a href="#catalog" className="hover:text-white transition-colors">
                  Shop Collection
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-white transition-colors">
                  Why Us
                </a>
              </li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-bold mb-4">Contact</h4>
            <ul className="space-y-2 text-sm">
              <li>hello@streetwear.store</li>
              <li>+1 (800) 555-0199</li>
              <li>123 Urban Ave, New York, NY 10001</li>
            </ul>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-10 pt-6 border-t border-gray-800 text-center text-xs text-gray-600">
          © {new Date().getFullYear()} StreetWear. All rights reserved.
        </div>
      </footer>
    </main>
  )
}
