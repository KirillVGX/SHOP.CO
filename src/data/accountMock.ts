import { allProducts } from './products'

export const accountStats = [
  { label: 'Synced Cart Items', value: '8' },
  { label: 'Total Orders', value: '12' },
  { label: 'Wishlist Items', value: '6' },
  { label: 'Member Since', value: '2024' },
]

export const mockOrders = [
  { id: '#10421', date: 'Aug 18, 2026', status: 'Delivered', total: 320, itemsCount: 3 },
  { id: '#10408', date: 'Jul 30, 2026', status: 'Processing', total: 145, itemsCount: 1 },
  { id: '#10387', date: 'Jun 12, 2026', status: 'Cancelled', total: 260, itemsCount: 2 },
]

export const wishlistProducts = allProducts.slice(0, 4)

export const mockAddresses = [
  {
    label: 'Home',
    recipient: 'SHOP.CO Customer',
    address: '400 University Drive, Coral Gables, FL 33134',
    phone: '+1 555 0199',
  },
  {
    label: 'Work',
    recipient: 'SHOP.CO Customer',
    address: '200 Fashion Avenue, New York, NY 10001',
    phone: '+1 555 0144',
  },
]
