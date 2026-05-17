import { mockOrders } from '../../data/accountMock'

function OrdersList() {
  return (
    <div className="space-y-4">
      {mockOrders.map((order) => (
        <article key={order.id} className="rounded-[20px] border border-[#e5e5e5] bg-white p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h3 className="text-xl font-bold text-black">{order.id}</h3>
              <p className="mt-1 text-sm text-black/60">{order.date} · {order.itemsCount} items</p>
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-full bg-[#f0f0f0] px-4 py-2 text-sm font-medium text-black">{order.status}</span>
              <span className="font-bold text-black">${order.total}</span>
              <button className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium transition hover:bg-black hover:text-white">
                View Details
              </button>
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}

export default OrdersList
