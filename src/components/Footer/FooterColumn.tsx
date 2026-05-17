type FooterColumnProps = {
  title: string
  links: string[]
}

function FooterColumn({ title, links }: FooterColumnProps) {
  return (
    <nav aria-label={title}>
      <h3 className="text-base font-medium uppercase leading-[1.12] tracking-[0.18em] text-black">
        {title}
      </h3>
      <ul className="mt-6 space-y-4">
        {links.map((link) => (
          <li key={link}>
            <a
              href={`#${link.toLowerCase().replaceAll(' ', '-')}`}
              className="text-base leading-[1.18] text-black/60 transition hover:text-black"
            >
              {link}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  )
}

export default FooterColumn
