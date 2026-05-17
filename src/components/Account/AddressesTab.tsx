import { mockAddresses } from '../../data/accountMock'

function AddressesTab() {
  return (
    <div>
      <div className="grid gap-4 md:grid-cols-2">
        {mockAddresses.map((address) => (
          <article key={address.label} className="rounded-[20px] border border-[#e5e5e5] bg-white p-5">
            <h3 className="text-xl font-bold text-black">{address.label}</h3>
            <p className="mt-3 font-medium text-black">{address.recipient}</p>
            <p className="mt-2 text-sm leading-6 text-black/60">{address.address}</p>
            <p className="mt-2 text-sm text-black/60">{address.phone}</p>
            <div className="mt-5 flex gap-3">
              <button className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium hover:bg-black hover:text-white">Edit</button>
              <button className="rounded-full border border-black/10 px-4 py-2 text-sm font-medium text-[#ff3333] hover:bg-[#ff3333]/10">Delete</button>
            </div>
          </article>
        ))}
      </div>
      <button className="mt-5 h-12 rounded-full bg-black px-6 text-sm font-medium text-white">Add New Address</button>
    </div>
  )
}

export default AddressesTab
