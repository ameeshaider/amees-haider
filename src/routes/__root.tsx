import {
  HeadContent,
  Outlet,
  Scripts,
  createRootRoute,
} from '@tanstack/react-router'
import { useState } from 'react'
import { CartProvider, useCart } from '@/store/cart'
import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      { charSet: 'utf-8' },
      { name: 'viewport', content: 'width=device-width, initial-scale=1' },
      { title: 'StreetWear — Premium Urban Fashion' },
    ],
  }),
  shellComponent: RootDocument,
})

function CartDrawer({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const { items, totalPrice, removeFromCart, updateQuantity, totalItems } =
    useCart()

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 bg-black/50 z-40"
          onClick={onClose}
        />
      )}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-sm bg-white z-50 shadow-2xl transform transition-transform duration-300 flex flex-col ${open ? 'translate-x-0' : 'translate-x-full'}`}
      >
        <div className="flex items-center justify-between p-5 border-b">
          <h2 className="text-xl font-bold">
            Cart{' '}
            {totalItems > 0 && (
              <span className="text-sm font-normal text-gray-500">
                ({totalItems} items)
              </span>
            )}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-500 hover:text-gray-900 text-2xl leading-none"
          >
            &times;
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-5">
          {items.length === 0 ? (
            <p className="text-gray-500 text-center mt-12">
              Your cart is empty
            </p>
          ) : (
            <ul className="space-y-4">
              {items.map((item) => (
                <li key={item.productId} className="flex gap-4 border-b pb-4">
                  <div className="flex-1">
                    <p className="font-semibold">{item.name}</p>
                    <p className="text-sm text-gray-500">
                      ${(item.price / 100).toFixed(2)}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity - 1)
                        }
                        className="w-7 h-7 rounded border flex items-center justify-center hover:bg-gray-100"
                      >
                        −
                      </button>
                      <span className="w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() =>
                          updateQuantity(item.productId, item.quantity + 1)
                        }
                        className="w-7 h-7 rounded border flex items-center justify-center hover:bg-gray-100"
                      >
                        +
                      </button>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="font-bold">
                      ${((item.price * item.quantity) / 100).toFixed(2)}
                    </p>
                    <button
                      onClick={() => removeFromCart(item.productId)}
                      className="text-xs text-red-500 hover:text-red-700 mt-2"
                    >
                      Remove
                    </button>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
        {items.length > 0 && (
          <div className="p-5 border-t">
            <div className="flex justify-between font-bold text-lg mb-4">
              <span>Total</span>
              <span>${(totalPrice / 100).toFixed(2)}</span>
            </div>
            <button className="w-full bg-red-600 hover:bg-red-700 text-white font-bold py-3 rounded-xl transition-colors">
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  )
}

function NavBar() {
  const [cartOpen, setCartOpen] = useState(false)
  const { totalItems } = useCart()

  return (
    <>
      <header className="sticky top-0 z-30 bg-gradient-to-r from-purple-900 via-purple-700 to-indigo-800 shadow-lg">
        <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
          <a href="/" className="text-white font-black text-2xl tracking-tight">
            STREET<span className="text-red-400">WEAR</span>
          </a>
          <nav className="hidden md:flex gap-8">
            <a
              href="#catalog"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              Shop
            </a>
            <a
              href="#features"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              Why Us
            </a>
            <a
              href="#contact"
              className="text-white/80 hover:text-white text-sm font-medium transition-colors"
            >
              Contact
            </a>
          </nav>
          <button
            onClick={() => setCartOpen(true)}
            className="relative text-white hover:text-red-300 transition-colors"
            aria-label="Open cart"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              fill="none"
              viewBox="0 0 24 24"
              strokeWidth={1.5}
              stroke="currentColor"
              className="w-7 h-7"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M2.25 3h1.386c.51 0 .955.343 1.087.835l.383 1.437M7.5 14.25a3 3 0 00-3 3h15.75m-12.75-3h11.218c1.121-2.3 2.1-4.684 2.861-7.152H5.121M7.5 14.25L5.106 5.272M15 18.75a3 3 0 110 0m-3 0a3 3 0 110 0"
              />
            </svg>
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </button>
        </div>
      </header>
      <CartDrawer open={cartOpen} onClose={() => setCartOpen(false)} />
    </>
  )
}

function RootDocument({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="bg-gray-50">
        <CartProvider>
          <NavBar />
          {children}
        </CartProvider>
        <Scripts />
      </body>
    </html>
  )
}
