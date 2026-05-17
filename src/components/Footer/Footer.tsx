import type { ReactNode } from 'react'
import FooterColumn from './FooterColumn'
import Newsletter from './Newsletter'

const footerColumns = [
  {
    title: 'Company',
    links: ['About', 'Features', 'Works', 'Career'],
  },
  {
    title: 'Help',
    links: ['Customer Support', 'Delivery Details', 'Terms & Conditions', 'Privacy Policy'],
  },
  {
    title: 'FAQ',
    links: ['Account', 'Manage Deliveries', 'Orders', 'Payments'],
  },
  {
    title: 'Resources',
    links: ['Free eBooks', 'Development Tutorial', 'How to - Blog', 'Youtube Playlist'],
  },
]

const payments = ['Visa', 'Mastercard', 'PayPal', 'Apple Pay', 'Google Pay']

function Footer() {
  return (
    <footer className="mt-[90px] bg-[#f0f0f0] text-black">
      <div className="px-4 sm:px-6 lg:px-8">
        <div className="-translate-y-1/2">
          <Newsletter />
        </div>
      </div>

      <div className="mx-auto -mt-10 max-w-[1240px] px-4 pb-20 sm:px-6 lg:px-0">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-[1.35fr_repeat(4,1fr)] lg:gap-8">
          <section aria-label="Shop.co brand">
            <a href="/" className="text-[33px] font-black uppercase leading-none tracking-normal">
              SHOP.CO
            </a>
            <p className="mt-6 max-w-[248px] text-sm leading-[1.57] text-black/60">
              We have clothes that suits your style and which you&apos;re proud
              to wear. From women to men.
            </p>

            <ul className="mt-9 flex items-center gap-3" aria-label="Social links">
              <SocialLink label="Twitter">
                <span className="text-xs font-bold">X</span>
              </SocialLink>
              <SocialLink label="Facebook" active>
                <span className="font-serif text-lg font-bold leading-none">f</span>
              </SocialLink>
              <SocialLink label="Instagram">
                <span className="text-xs font-bold">IG</span>
              </SocialLink>
              <SocialLink label="GitHub">
                <span className="text-[10px] font-bold">GH</span>
              </SocialLink>
            </ul>
          </section>

          {footerColumns.map((column) => (
            <FooterColumn key={column.title} title={column.title} links={column.links} />
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-black/10 pt-5 text-center md:flex-row md:text-left">
          <p className="text-sm text-black/60">Shop.co © 2000-2023, All Rights Reserved</p>

          <ul className="flex flex-wrap justify-center gap-3" aria-label="Accepted payment methods">
            {payments.map((payment) => (
              <li
                key={payment}
                className="grid h-[30px] min-w-[46px] place-items-center rounded-md bg-white px-2 text-[10px] font-bold text-[#1434cb] shadow-sm ring-1 ring-black/5"
              >
                {payment}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

type SocialLinkProps = {
  label: string
  active?: boolean
  children: ReactNode
}

function SocialLink({ label, active = false, children }: SocialLinkProps) {
  return (
    <li>
      <a
        href={`#${label.toLowerCase()}`}
        aria-label={label}
        className={[
          'grid h-7 w-7 place-items-center rounded-full border border-black/20 transition focus:outline-none focus:ring-2 focus:ring-black/30',
          active ? 'bg-black text-white hover:bg-black/80' : 'bg-white text-black hover:bg-black hover:text-white',
        ].join(' ')}
      >
        {children}
      </a>
    </li>
  )
}

export default Footer
