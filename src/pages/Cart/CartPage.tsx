import { motion } from 'framer-motion'
import { ChevronRight } from 'lucide-react'
import { useEffect, useState } from 'react'
import CartItem from '../../components/Cart/CartItem'
import OrderSummary from '../../components/Cart/OrderSummary'
import type { CartItemData } from '../../data/cartItems'
import { useAuth } from '../../contexts/useAuth'
import { getCartItems, removeCartItem, updateCartItemQuantity } from '../../services/cartService'
import { fadeUp, staggerContainer } from '../../lib/animations'

function CartPage() {
  const [items, setItems] = useState<CartItemData[]>([])
  const { user } = useAuth()
  const [loadingCart, setLoadingCart] = useState(true)
  const [cartError, setCartError] = useState('')

  useEffect(() => {
    const loadCart = async () => {
      setLoadingCart(true)
      try {
        const nextItems = await getCartItems(user)
        setItems(nextItems)
        setCartError('')
      } catch (error) {
        setCartError(error instanceof Error ? error.message : 'Unable to load cart.')
      } finally {
        setLoadingCart(false)
      }
    }

    void loadCart()
  }, [user])

  const updateQuantity = async (item: CartItemData, direction: 'increment' | 'decrement') => {
    const nextQuantity = direction === 'increment' ? item.quantity + 1 : Math.max(1, item.quantity - 1)
    try {
      const nextItems = await updateCartItemQuantity(item.id, item.size, item.color, nextQuantity, user)
      setItems(nextItems)
    } catch (error) {
      setCartError(error instanceof Error ? error.message : 'Unable to update cart.')
    }
  }

  const removeItem = async (item: CartItemData) => {
    try {
      const nextItems = await removeCartItem(item.id, item.size, item.color, user)
      setItems(nextItems)
    } catch (error) {
      setCartError(error instanceof Error ? error.message : 'Unable to remove item.')
    }
  }
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0)

  return (
    <main className="bg-white">
      <nav className="mx-auto flex max-w-[1240px] items-center gap-1 px-4 py-6 text-sm text-black/60 sm:px-6 lg:px-0" aria-label="Breadcrumb">
        <a href="/" className="transition hover:text-black">
          Home
        </a>
        <ChevronRight size={16} aria-hidden="true" />
        <a href="/cart" className="transition hover:text-black">
          Cart
        </a>
      </nav>

      <section className="mx-auto max-w-[1240px] px-4 pb-8 sm:px-6 lg:px-0">
        <motion.h1
          variants={fadeUp}
          initial="hidden"
          animate="visible"
          className="text-[36px] font-black uppercase leading-none text-black sm:text-5xl"
        >
          Your Cart
        </motion.h1>

        <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_505px]">
          <motion.div
            variants={staggerContainer}
            initial="hidden"
            animate="visible"
            className="space-y-6 rounded-[20px] border border-black/10 bg-white p-4 sm:p-6"
          >
            {loadingCart && <p className="py-10 text-center text-base text-black/60">Loading cart...</p>}
            {cartError && <p className="text-sm text-[#ff3333]">{cartError}</p>}
            {!loadingCart && items.map((item) => (
              <CartItem
                key={`${item.id}-${item.size}-${item.color}`}
                item={item}
                onIncrement={() => updateQuantity(item, 'increment')}
                onDecrement={() => updateQuantity(item, 'decrement')}
                onRemove={() => removeItem(item)}
              />
            ))}
            {!loadingCart && items.length === 0 && (
              <p className="py-10 text-center text-base text-black/60">Your cart is empty.</p>
            )}
          </motion.div>

          <OrderSummary subtotal={subtotal} />
        </div>
      </section>
    </main>
  )
}

export default CartPage
