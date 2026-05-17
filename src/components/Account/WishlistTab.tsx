import ProductCard from '../ProductCard/ProductCard'
import { wishlistProducts } from '../../data/accountMock'

function WishlistTab() {
  if (!wishlistProducts.length) {
    return <div className="rounded-[20px] border border-[#e5e5e5] p-10 text-center text-black/60">Your wishlist is empty.</div>
  }

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 md:grid-cols-4 md:gap-5">
      {wishlistProducts.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  )
}

export default WishlistTab
