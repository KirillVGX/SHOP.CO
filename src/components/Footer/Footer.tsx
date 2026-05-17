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

const payments = [
  { label: 'Visa', icon: '/socials/Visa.svg', className: 'h-3.5 w-10' },
  { label: 'Mastercard', icon: '/socials/Mastercard.svg', className: 'h-5 w-9' },
  { label: 'PayPal', icon: '/socials/Paypal.svg', className: 'h-4 w-11' },
  { label: 'Apple Pay', icon: '/socials/applePay.svg', className: 'h-4 w-10' },
  { label: 'Google Pay', icon: '/socials/G-Pay.svg', className: 'h-4 w-11' },
]

const socials = [
  { label: 'Twitter', icon: '/socials/logo-twitter.svg', className: 'translate-x-px' },
  { label: 'Facebook', icon: '/socials/logo-fb.svg' },
  { label: 'Instagram', icon: '/socials/logo-instagram.svg' },
  { label: 'GitHub', icon: '/socials/logo-github.svg' },
]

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
            <a href="/" className="font-integral text-[33px] font-black uppercase leading-none tracking-normal">
              SHOP.CO
            </a>
            <p className="mt-6 max-w-[248px] text-sm leading-[1.57] text-black/60">
              We have clothes that suits your style and which you&apos;re proud
              to wear. From women to men.
            </p>

            <ul className="mt-9 flex items-center gap-3" aria-label="Social links">
              {socials.map((social) => (
                <SocialLink key={social.label} label={social.label} icon={social.icon} />
              ))}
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
                key={payment.label}
                className="grid h-9 w-[58px] place-items-center rounded-md border border-[#e5e5e5] bg-white shadow-sm transition duration-250 hover:-translate-y-0.5 hover:shadow-md"
              >
                <img
                  src={payment.icon}
                  alt={payment.label}
                  className={`${payment.className} object-contain outline-none ring-0`}
                  draggable="false"
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  )
}

function SocialLink({ label, icon, className = '' }: { label: string; icon: string; className?: string }) {
  return (
    <li>
      <a
        href={`#${label.toLowerCase()}`}
        aria-label={label}
        className="group grid h-7 w-7 place-items-center rounded-full border border-[#d9d9d9] bg-white text-black transition duration-250 hover:scale-105 hover:border-black hover:bg-black hover:text-white focus:scale-105 focus:border-black focus:bg-black focus:text-white focus:outline-none focus:ring-2 focus:ring-black/30"
      >
        <span className="flex h-5 w-5 items-center justify-center">
          <span
            className={`h-3.5 w-3.5 bg-current ${className}`}
            style={{
              WebkitMaskImage: `url('${icon}')`,
              maskImage: `url('${icon}')`,
              WebkitMaskPosition: 'center',
              maskPosition: 'center',
              WebkitMaskSize: 'contain',
              maskSize: 'contain',
              WebkitMaskRepeat: 'no-repeat',
              maskRepeat: 'no-repeat',
            }}
          />
        </span>
      </a>
    </li>
  )
}

export default Footer
