export type CartItemData = {
  id: string
  title: string
  size: string
  color: string
  price: number
  quantity: number
  imageTone: string
}

export const initialCartItems: CartItemData[] = [
  {
    id: 'gradient-graphic-tshirt',
    title: 'Gradient Graphic T-shirt',
    size: 'Large',
    color: 'White',
    price: 145,
    quantity: 1,
    imageTone: 'from-[#f6f6f6] to-[#d3d8e6]',
  },
  {
    id: 'checkered-shirt',
    title: 'Checkered Shirt',
    size: 'Medium',
    color: 'Red',
    price: 180,
    quantity: 1,
    imageTone: 'from-[#f3f3f3] to-[#d7d0c5]',
  },
  {
    id: 'skinny-fit-jeans',
    title: 'Skinny Fit Jeans',
    size: 'Large',
    color: 'Blue',
    price: 240,
    quantity: 1,
    imageTone: 'from-[#ededed] to-[#c7ced8]',
  },
]

export const CART_STORAGE_KEY = 'shopco-cart'

export function getStoredCartItems() {
  if (typeof window === 'undefined') return []

  const storedCart = window.localStorage.getItem(CART_STORAGE_KEY)
  if (!storedCart) return []

  try {
    return JSON.parse(storedCart) as CartItemData[]
  } catch {
    return []
  }
}

export function storeCartItems(items: CartItemData[]) {
  window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items))
}

export function clearStoredCartItems() {
  window.localStorage.removeItem(CART_STORAGE_KEY)
}

export function addCartItem(item: CartItemData) {
  const currentItems = getStoredCartItems()
  const existingItem = currentItems.find(
    (cartItem) =>
      cartItem.id === item.id &&
      cartItem.size === item.size &&
      cartItem.color === item.color,
  )

  const nextItems = existingItem
    ? currentItems.map((cartItem) =>
        cartItem.id === item.id &&
        cartItem.size === item.size &&
        cartItem.color === item.color
          ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
          : cartItem,
      )
    : [...currentItems, item]

  storeCartItems(nextItems)
  return nextItems
}
