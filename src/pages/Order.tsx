import { motion } from 'framer-motion'
import OrderBanner, { GoArrow, OrderHeading } from '../components/OrderBanner'
import { CONTACT } from '../data/contact'
import { PERSONAL_ORDERS, CORPORATE_ORDERS, CORPORATE_NOTE } from '../data/orders'
import '../components/OrderPanel.css'
import './Order.css'

/* Full-page version of the「ご注文・ご予約」side panel (components/OrderPanel.tsx).
   Same content; the look follows the top page (和紙 × 明朝 × 赤/金, square buttons) — see Order.css.
   The side panel keeps its own dark style. */

const rowIn = (i: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.12 + i * 0.05, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
})

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true" fill="none">
    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.24 11.4 11.4 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .58 3.6 1 1 0 0 1-.24 1L6.6 10.8z" fill="currentColor"/>
  </svg>
)

export default function Order() {
  const onlineOrder = PERSONAL_ORDERS.find((o) => o.label.includes('通販'))
  const localOrders = PERSONAL_ORDERS.filter((o) => o !== onlineOrder)

  return (
    <div className="order-page">
      <div className="order-page__body">
        <div className="order-page__inner">
          <header className="order-page__head">
            <p className="order-page__en" aria-hidden="true">ORDER</p>
            <h1 className="order-page__title">ご注文・ご予約</h1>
            <p className="order-page__lead">ご利用に合わせて、注文方法をお選びください。</p>
          </header>

          {/* オンライン通販でお取り寄せ */}
          {onlineOrder && (
            <section className="panel-section">
              <OrderBanner label="全国通販で注文する" sub="商品・価格・送料を確認" href={onlineOrder.url} />
            </section>
          )}

          {/* 法人のお客様 */}
          <section className="panel-section">
            <OrderHeading tone="blue" badge="法人様用" title="お弁当の配達を注文する" sub="配達エリアをお選びください" />
            <div className="order-areas">
              {CORPORATE_ORDERS.map((c, i) => (
                <motion.a
                  key={c.url}
                  className="order-area"
                  href={c.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...rowIn(i)}
                >
                  <span className="order-area__text">
                    <span className="order-area__label">{c.region}</span>
                  </span>
                  <GoArrow size="sm" />
                </motion.a>
              ))}
            </div>
            <p className="panel-note">{CORPORATE_NOTE}</p>
          </section>

          {/* 個人のお客様 */}
          <section className="panel-section">
            <OrderHeading tone="green" badge="個人様用" title="お弁当の配達を注文する" />
            <div className="order-areas order-areas--single">
              {localOrders.map((o, i) => (
                <motion.a
                  key={o.url}
                  className="order-area order-area--green"
                  href={o.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  {...rowIn(i)}
                >
                  <span className="order-area__text">
                    <span className="order-area__label">{o.label}</span>
                    <span className="order-area__sub">{o.sub}</span>
                  </span>
                  <GoArrow size="sm" />
                </motion.a>
              ))}
            </div>
          </section>

          {/* お電話からのご予約 */}
          <motion.a className="order-phone" href={CONTACT.phoneHref} {...rowIn(0)}>
            <span className="order-phone__icon" aria-hidden="true"><PhoneIcon /></span>
            <span className="order-phone__body">
              <span className="order-phone__label">お電話からのご予約はこちら</span>
              <span className="order-phone__value">{CONTACT.phone}</span>
              <span className="order-phone__meta">{CONTACT.phoneHours}</span>
            </span>
          </motion.a>
        </div>
      </div>
    </div>
  )
}
