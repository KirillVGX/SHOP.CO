import type { User } from '@supabase/supabase-js'
import {
  addCartItem,
  clearStoredCartItems,
  getStoredCartItems,
  storeCartItems,
  type CartItemData,
} from '../data/cartItems'
import { isSupabaseConfigured, supabase } from '../lib/supabaseClient'

type CartRow = {
  id?: string
  user_id: string
  product_id: string
  title: string
  size: string
  color: string
  price: number
  quantity: number
  image_tone: string
}

function canUseSupabase(user: User | null) {
  return Boolean(user && isSupabaseConfigured && supabase)
}

function rowToCartItem(row: CartRow): CartItemData {
  return {
    id: row.product_id,
    title: row.title,
    size: row.size,
    color: row.color,
    price: row.price,
    quantity: row.quantity,
    imageTone: row.image_tone,
  }
}

function itemToRow(item: CartItemData, user: User): CartRow {
  return {
    user_id: user.id,
    product_id: item.id,
    title: item.title,
    size: item.size,
    color: item.color,
    price: item.price,
    quantity: item.quantity,
    image_tone: item.imageTone,
  }
}

export async function getCartItems(user: User | null) {
  if (!canUseSupabase(user)) return getStoredCartItems()

  const { data, error } = await supabase!
    .from('cart_items')
    .select('*')
    .eq('user_id', user!.id)
    .order('created_at', { ascending: true })

  if (error) throw error
  return (data as CartRow[]).map(rowToCartItem)
}

export async function addToCart(item: CartItemData, user: User | null) {
  if (!canUseSupabase(user)) return addCartItem(item)

  const { data: existing, error: findError } = await supabase!
    .from('cart_items')
    .select('*')
    .eq('user_id', user!.id)
    .eq('product_id', item.id)
    .eq('size', item.size)
    .eq('color', item.color)
    .maybeSingle()

  if (findError) throw findError

  if (existing) {
    const row = existing as CartRow
    const { error } = await supabase!
      .from('cart_items')
      .update({ quantity: row.quantity + item.quantity })
      .eq('id', row.id)

    if (error) throw error
    return getCartItems(user)
  }

  const { error } = await supabase!.from('cart_items').insert(itemToRow(item, user!))
  if (error) throw error
  return getCartItems(user)
}

export async function updateCartItemQuantity(
  id: string,
  size: string,
  color: string,
  quantity: number,
  user: User | null,
) {
  if (!canUseSupabase(user)) {
    const nextItems = getStoredCartItems().map((item) =>
      item.id === id && item.size === size && item.color === color
        ? { ...item, quantity: Math.max(1, quantity) }
        : item,
    )
    storeCartItems(nextItems)
    return nextItems
  }

  const { error } = await supabase!
    .from('cart_items')
    .update({ quantity: Math.max(1, quantity) })
    .eq('user_id', user!.id)
    .eq('product_id', id)
    .eq('size', size)
    .eq('color', color)

  if (error) throw error
  return getCartItems(user)
}

export async function removeCartItem(id: string, size: string, color: string, user: User | null) {
  if (!canUseSupabase(user)) {
    const nextItems = getStoredCartItems().filter(
      (item) => !(item.id === id && item.size === size && item.color === color),
    )
    storeCartItems(nextItems)
    return nextItems
  }

  const { error } = await supabase!
    .from('cart_items')
    .delete()
    .eq('user_id', user!.id)
    .eq('product_id', id)
    .eq('size', size)
    .eq('color', color)

  if (error) throw error
  return getCartItems(user)
}

export async function clearCart(user: User | null) {
  if (!canUseSupabase(user)) {
    clearStoredCartItems()
    return []
  }

  const { error } = await supabase!.from('cart_items').delete().eq('user_id', user!.id)
  if (error) throw error
  return []
}

export async function syncGuestCartToSupabase(user: User | null) {
  if (!canUseSupabase(user)) return

  const guestItems = getStoredCartItems()
  if (!guestItems.length) return

  for (const item of guestItems) {
    await addToCart(item, user)
  }

  clearStoredCartItems()
}
