import { motion } from 'framer-motion'

/* 注文画面の部品
   - GoArrow     : クリックできる要素に付ける金の丸矢印（=押せる目印）
   - OrderBanner : 看板風の注文ボタン（深紅 × 金縁）
   - OrderHeading: 法人様用/個人様用の見出し（押せない。ボタンに見えないフラットな作り） */

type Tone = 'red' | 'blue' | 'green'

const rowIn = {
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { delay: 0.12, duration: 0.4, ease: [0.22, 1, 0.36, 1] as const },
}

export function GoArrow({ size = 'md' }: { size?: 'sm' | 'md' }) {
  return (
    <span className={`order-go order-go--${size}`} aria-hidden="true">
      <svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
    </span>
  )
}

interface BannerProps {
  label: string
  sub: string
  href: string
  tone?: Tone
}

export default function OrderBanner({ label, sub, href, tone = 'red' }: BannerProps) {
  return (
    <motion.a
      className={`order-featured order-featured--${tone}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      {...rowIn}
    >
      <span className="order-featured__shine" aria-hidden="true" />
      <span className="order-featured__text">
        <span className="order-featured__label">{label}</span>
        <span className="order-featured__sub">{sub}</span>
      </span>
      <GoArrow />
    </motion.a>
  )
}

const BuildingIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 21V5a1 1 0 0 1 1-1h9a1 1 0 0 1 1 1v4h4a1 1 0 0 1 1 1v11h-6v-4h-4v4H4zm3-14v2h2V7H7zm4 0v2h2V7h-2zm-4 4v2h2v-2H7zm4 0v2h2v-2h-2zm6 0v2h2v-2h-2zm0 4v2h2v-2h-2z" fill="currentColor" /></svg>
)
const PersonIcon = () => (
  <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="8" r="4" fill="currentColor" /><path d="M4 21a8 8 0 0 1 16 0z" fill="currentColor" /></svg>
)

interface HeadingProps {
  tone: Exclude<Tone, 'red'>
  badge: string
  title: string
  sub?: string
}

export function OrderHeading({ tone, badge, title, sub }: HeadingProps) {
  return (
    <motion.div className={`order-heading order-heading--${tone}`} {...rowIn}>
      <span className="order-heading__badge">
        {tone === 'blue' ? <BuildingIcon /> : <PersonIcon />}
        {badge}
      </span>
      <h3 className="order-heading__title">{title}</h3>
      {sub && <p className="order-heading__sub">{sub}</p>}
    </motion.div>
  )
}
