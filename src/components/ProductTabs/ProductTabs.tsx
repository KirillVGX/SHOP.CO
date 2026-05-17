import { motion } from 'framer-motion'
import { useState } from 'react'
import type { Product } from '../../data/products'
import { productFaqs } from '../../data/faqs'

const tabs = ['Product Details', 'Rating & Reviews', 'FAQs']

type ProductTabsProps = {
  product: Product
}

function ProductTabs({ product }: ProductTabsProps) {
  const [activeTab, setActiveTab] = useState('Rating & Reviews')

  return (
    <div>
      <div className="border-b border-black/10">
        <div className="mx-auto max-w-[1240px] overflow-x-auto px-4 sm:px-6 lg:px-0">
          <div className="grid min-w-[620px] grid-cols-3">
          {tabs.map((tab) => {
            const active = activeTab === tab

            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={[
                  'relative py-6 text-center text-base transition',
                  active ? 'font-medium text-black' : 'text-black/60 hover:text-black',
                ].join(' ')}
              >
                {tab}
                {active && (
                  <motion.span
                    layoutId="product-tab-underline"
                    className="absolute inset-x-0 bottom-0 h-0.5 bg-black"
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                  />
                )}
              </button>
            )
          })}
        </div>
          </div>
        </div>
      {activeTab !== 'Rating & Reviews' && (
        <div className="mx-auto max-w-[1240px] px-4 py-8 sm:px-6 lg:px-0">
          {activeTab === 'Product Details' && (
            <ul className="grid gap-3 text-black/60 md:grid-cols-3">
              {product.details.map((detail) => (
                <li key={detail} className="rounded-2xl bg-[#f0f0f0] p-5">{detail}</li>
              ))}
            </ul>
          )}
          {activeTab === 'FAQs' && (
            <div className="grid gap-4 md:grid-cols-2">
              {productFaqs.map((faq) => (
                <article key={faq.question} className="rounded-2xl border border-black/10 p-5">
                  <h3 className="font-bold text-black">{faq.question}</h3>
                  <p className="mt-2 text-black/60">{faq.answer}</p>
                </article>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  )
}

export default ProductTabs
