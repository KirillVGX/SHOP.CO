type PriceFilterProps = {
  minPrice: number
  maxPrice: number
  selectedMinPrice: number
  selectedMaxPrice: number
  onMinChange: (value: number) => void
  onMaxChange: (value: number) => void
}

function PriceFilter({
  minPrice,
  maxPrice,
  selectedMinPrice,
  selectedMaxPrice,
  onMinChange,
  onMaxChange,
}: PriceFilterProps) {
  const range = maxPrice - minPrice
  const left = ((selectedMinPrice - minPrice) / range) * 100
  const right = 100 - ((selectedMaxPrice - minPrice) / range) * 100

  return (
    <div>
      <div className="relative h-8">
        <div className="absolute left-0 right-0 top-1/2 h-1 -translate-y-1/2 rounded-full bg-[#f0f0f0]" />
        <div
          className="absolute top-1/2 h-1 -translate-y-1/2 rounded-full bg-black transition-all duration-300"
          style={{ left: `${left}%`, right: `${right}%` }}
        />
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={selectedMinPrice}
          onChange={(event) => onMinChange(Math.min(Number(event.target.value), selectedMaxPrice - 1))}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-10 h-1 w-full -translate-y-1/2 appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
        />
        <input
          type="range"
          min={minPrice}
          max={maxPrice}
          value={selectedMaxPrice}
          onChange={(event) => onMaxChange(Math.max(Number(event.target.value), selectedMinPrice + 1))}
          className="pointer-events-none absolute inset-x-0 top-1/2 z-20 h-1 w-full -translate-y-1/2 appearance-none bg-transparent [&::-webkit-slider-thumb]:pointer-events-auto [&::-webkit-slider-thumb]:h-5 [&::-webkit-slider-thumb]:w-5 [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-black"
        />
      </div>
      <div className="mt-2 flex justify-between text-sm font-medium text-black">
        <span>${selectedMinPrice}</span>
        <span>${selectedMaxPrice}</span>
      </div>
    </div>
  )
}

export default PriceFilter
