const footerLinks = ['Home', 'Shop', 'About', 'Contact']
const helpLinks = ['Payment Options', 'Returns', 'Privacy Policies']

export function Footer() {
  return (
    <footer className="border-t border-black/10 bg-white text-[#000000]">
      <div className="mx-auto max-w-[1440px] px-5 py-12 sm:px-8 lg:px-[100px] lg:pb-9 lg:pt-12">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_0.6fr_0.75fr_1.15fr] lg:gap-16">
          <div>
            <a href="/" className="text-2xl font-bold">
              Furniro.
            </a>
            <p className="mt-12 max-w-[285px] text-base leading-6 text-[#9f9f9f]">
              400 University Drive Suite 200 Coral Gables, FL 33134 USA
            </p>
          </div>

          <FooterColumn title="Links" items={footerLinks} />
          <FooterColumn title="Help" items={helpLinks} />

          <div>
            <h2 className="text-base font-medium text-[#9f9f9f]">Newsletter</h2>
            <form className="mt-12 flex flex-col gap-4 sm:flex-row sm:items-end">
              <label className="sr-only" htmlFor="email">
                Email address
              </label>
              <input
                id="email"
                type="email"
                placeholder="Enter Your Email Address"
                className="min-h-10 flex-1 border-0 border-b border-[#000000] px-0 text-sm text-[#000000] outline-none placeholder:text-[#9f9f9f] focus:border-[#b88e2f] focus:ring-0"
              />
              <button
                type="submit"
                className="min-h-10 border-0 border-b border-[#000000] text-left text-sm font-medium uppercase text-[#000000] transition hover:border-[#b88e2f] hover:text-[#b88e2f] sm:text-center"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="mt-12 border-t border-[#d9d9d9] pt-9">
          <p className="text-base text-[#000000]">2023 Furniro. All rights reserved</p>
        </div>
      </div>
    </footer>
  )
}

type FooterColumnProps = {
  title: string
  items: string[]
}

function FooterColumn({ title, items }: FooterColumnProps) {
  return (
    <div>
      <h2 className="text-base font-medium text-[#9f9f9f]">{title}</h2>
      <ul className="mt-12 space-y-11">
        {items.map((item) => (
          <li key={item}>
            <a href={`#${item.toLowerCase().replaceAll(' ', '-')}`} className="text-base font-medium transition hover:text-[#b88e2f]">
              {item}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
