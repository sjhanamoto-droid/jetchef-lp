import { useEffect, useRef, useState } from 'react'
import type { ReactNode } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useUI } from '../ui/ui'
import {
  R_IMG, HERO_VIDEO, HOWTO_VIDEO, NAV, UNAGI, YAKINIKU, SCENES, REVIEWS, COMPANY,
} from '../renewal/data'
import type { RProduct } from '../renewal/data'
import { ARTICLES } from '../data/articles'
import { CONTACT } from '../data/contact'
import { PERSONAL_ORDERS } from '../data/orders'
import { STATS, ACHIEVEMENTS } from '../data/content'
import '../renewal/renewal.css'
import { LEGACY_HOME } from '../lib/paths'

/* トップ（/） — jetchef.jp（Studio版）のデザイン・レイアウトを再現したページ。
   共通ヘッダー/フッターは App 側で非表示にしてこのページ専用のものを使い、
   右側（スマホは下部）の注文・お問い合わせボタンは他ページと同じ SideRail を使う。
   PC（541px〜）は幅1000pxの固定レイアウトを画面幅に合わせて縮小（--rn-zoom）、
   スマホ（〜540px）は専用レイアウト。 */

const SP_QUERY = '(max-width: 540px)'

function useMedia(query: string) {
  const [match, setMatch] = useState(() => typeof window !== 'undefined' && window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

/* PC幅の固定1000pxレイアウトを、画面が狭いときだけ縮小する */
function useZoom(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const update = () => {
      const w = document.documentElement.clientWidth
      el.style.setProperty('--rn-zoom', String(Math.min(1, (w - 40) / 1000)))
    }
    update()
    window.addEventListener('resize', update)
    return () => window.removeEventListener('resize', update)
  }, [ref])
}

/* Studio の "appear"（スクロールでふわっと表示） */
function useAppear(ref: React.RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const root = ref.current
    if (!root) return
    const els = root.querySelectorAll('.rn-ap')
    if (!('IntersectionObserver' in window)) {
      els.forEach((e) => e.classList.add('is-in'))
      return
    }
    const io = new IntersectionObserver(
      (entries) => entries.forEach((en) => {
        if (en.isIntersecting) {
          en.target.classList.add('is-in')
          io.unobserve(en.target)
        }
      }),
      { rootMargin: '0px 0px -8% 0px' },
    )
    els.forEach((e) => io.observe(e))
    return () => io.disconnect()
  }, [ref])
}

const yt = (id: string, bg: boolean) =>
  bg
    ? `https://www.youtube.com/embed/${id}?autoplay=1&mute=1&loop=1&playlist=${id}&controls=0&modestbranding=1&rel=0&playsinline=1&disablekb=1&iv_load_policy=3&fs=0`
    : `https://www.youtube.com/embed/${id}?rel=0`

const Wrap = ({ children, className = '' }: { children: ReactNode; className?: string }) => (
  <div className={`rn-wrap ${className}`}>{children}</div>
)

const Stars = () => (
  <span className="rn-stars" aria-label="5段階中5">
    {'★★★★★'}
  </span>
)

/* ---------------------------------------------------------------- */

function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const navigate = useNavigate()
  const scrollTo = (id: string) => {
    if (id === 'home') window.scrollTo({ top: 0, behavior: 'smooth' })
    else document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }
  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault()
    setMenuOpen(false)
    scrollTo(id)
  }

  useEffect(() => {
    if (!menuOpen) return
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false) }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [menuOpen])

  return (
    <>
      <header className={`rn-header ${menuOpen ? 'is-open' : ''}`}>
        {/* SP: ロゴ＋ハンバーガーのバー（PCでは非表示） */}
        <a href="#home" className="rn-header__logo" onClick={go('home')} aria-label="JET CHEF ホーム">
          <img src={R_IMG.logo} alt="JET CHEF" />
        </a>
        <button
          type="button"
          className={`rn-burger ${menuOpen ? 'is-open' : ''}`}
          onClick={() => setMenuOpen((v) => !v)}
          aria-label={menuOpen ? 'メニューを閉じる' : 'メニューを開く'}
          aria-expanded={menuOpen}
          aria-controls="rn-menu"
        >
          <span /><span /><span />
        </button>
        {/* PC: テキストナビ（SPでは非表示） */}
        <nav className="rn-nav" aria-label="メインメニュー">
          {NAV.map((n) => (
            <a key={n.id} href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a>
          ))}
        </nav>
      </header>

      {/* SPメニュー — header の backdrop-filter の影響を受けないよう兄弟要素に置く */}
      <nav id="rn-menu" className={`rn-menu ${menuOpen ? 'is-open' : ''}`} aria-label="メニュー" inert={menuOpen ? undefined : true}>
        <p className="rn-menu__label" aria-hidden="true">MENU</p>
        <ul className="rn-menu__list">
          {[...NAV, { label: '記事一覧', id: 'journal' }, { label: 'お問い合わせ', id: 'contact' }].map((n) => (
            <li key={n.id}><a href={`#${n.id}`} onClick={go(n.id)}>{n.label}</a></li>
          ))}
        </ul>
        <button type="button" className="rn-menu__cta" onClick={() => { setMenuOpen(false); navigate('/order') }}>
          ご注文はこちら<span aria-hidden="true">→</span>
        </button>
      </nav>
    </>
  )
}

/* 背景動画：YouTube のタイトル・投稿者・ロゴ・再生ボタンを見せないため、
   ① 再生が始まるまで黒いカバーで覆い、② iframe を上下にはみ出させて表示枠外へ逃がす（CSS） */
function Hero({ isSP }: { isSP: boolean }) {
  const id = isSP ? HERO_VIDEO.sp : HERO_VIDEO.pc
  const frame = useRef<HTMLIFrameElement>(null)
  const [playing, setPlaying] = useState(false)

  useEffect(() => {
    setPlaying(false)
    let timer: number | undefined
    const onMessage = (e: MessageEvent) => {
      if (e.source !== frame.current?.contentWindow || typeof e.data !== 'string') return
      try {
        const d = JSON.parse(e.data)
        const state = d.event === 'onStateChange' ? d.info : d.info?.playerState
        /* 1 = 再生中。開始直後に出るタイトル・再生ボタン表示（約3秒）が消えてからカバーを外す */
        if (state === 1 && timer === undefined) timer = window.setTimeout(() => setPlaying(true), 3500)
      } catch { /* YouTube 以外のメッセージは無視 */ }
    }
    window.addEventListener('message', onMessage)
    /* 再生状態を受け取れなかった場合の保険 */
    const fallback = window.setTimeout(() => setPlaying(true), 10000)
    return () => {
      window.removeEventListener('message', onMessage)
      window.clearTimeout(timer)
      window.clearTimeout(fallback)
    }
  }, [id])

  const listen = () => {
    frame.current?.contentWindow?.postMessage(JSON.stringify({ event: 'listening', id: 'rn-hero', channel: 'widget' }), '*')
  }

  return (
    <section id="home" className="rn-hero">
      <h1 className="visually-hidden">会議室がレストランに。JET CHEF 紐を引くだけ、どこでも温かいお弁当</h1>
      <iframe
        ref={frame}
        key={id}
        className="rn-hero__video"
        src={`${yt(id, true)}&enablejsapi=1&origin=${encodeURIComponent(window.location.origin)}`}
        onLoad={listen}
        title="JET CHEF 背景動画"
        allow="autoplay; encrypted-media"
        aria-hidden="true"
        tabIndex={-1}
      />
      <div className={`rn-hero__cover ${playing ? 'is-hidden' : ''}`} aria-hidden="true" />
    </section>
  )
}

function About() {
  const letters = 'JETCHEFとは'.split('')
  return (
    <section id="about" className="rn-about">
      <Wrap className="rn-about__stage">
        <ul className="rn-about__letters rn-ap" aria-label="JETCHEFとは">
          {letters.map((l, i) => <li key={i} aria-hidden="true">{l}</li>)}
        </ul>
        <p className="rn-about__lead rn-ap">
          本当に美味しいものを<br />最高の状態で召し上がっていただくために<br />生まれた新しいお弁当です。
        </p>
        <img className="rn-about__unagi rn-ap" src={R_IMG.aboutUnagi} alt="うな重のセット（タレ・山椒・肝吸い・香の物付き）" loading="lazy" width={1600} height={900} />
        <div className="rn-about__visual">
          <img className="rn-about__photo rn-ap" src={R_IMG.aboutPhoto} alt="焼肉弁当とうな重" loading="lazy" />
          <p className="rn-about__poem rn-ap">
            お弁当は、ただ食べるものではない。<br />
            冷めても美味しいではなく、<br />
            どこにいても、いつでも、<br />
            出来立てのような美味しさを楽しめるように<br />
            その想いから、<br />
            JET CHEFは<br />
            食の新常識を創りました。
          </p>
        </div>
        <div className="rn-about__patent rn-ap">
          <div className="rn-about__logos">
            <img src={R_IMG.patentBadge} alt="特許取得" loading="lazy" />
            <img src={R_IMG.logo} alt="JET CHEF" loading="lazy" />
          </div>
          <p className="rn-about__p1">当社保有の特許技術で</p>
          <p className="rn-about__p2">「冷めても美味しい」から、<br />「いつでもどこでもほっかほか」へ！</p>
        </div>
      </Wrap>
    </section>
  )
}

function Cards() {
  return (
    <section className="rn-cards">
      <Wrap>
        <article className="rn-card rn-ap">
          <img className="rn-card__img" src={R_IMG.card1} alt="温度計で温度を測る様子" loading="lazy" />
          <div className="rn-card__body">
            <img className="rn-card__logo" src={R_IMG.logo} alt="JET CHEF" loading="lazy" />
            <h3 className="rn-card__bar">会議室がレストランに</h3>
            <p className="rn-card__text">
              ひもを引くだけで出来立てほかほか！<br />
              特許技術を使った使い捨て可能な調理器具で、電子レンジがない場所でも出来たてホヤホヤのお弁当をお楽しみいただけます。最大80~85℃まで加熱され、20分以上あたたかさが持続。会議室や現場、屋外でも手軽に“出来立ての美味しさ”がお楽しみ頂けます。
            </p>
          </div>
        </article>
        <article className="rn-card rn-card--2 rn-ap">
          <img className="rn-card__img" src={R_IMG.card2} alt="築地うなぎ食堂のうな重" loading="lazy" />
          <div className="rn-card__body">
            <img className="rn-card__logo rn-card__logo--tsukiji" src={R_IMG.tsukijiLogo} alt="築地場外市場" loading="lazy" />
            <h3 className="rn-card__bar">築地の名店の味</h3>
            <p className="rn-card__text">
              食のプロが集まる東京・築地で長年愛され続ける名店[築地うなぎ食堂]の味を、そのままお弁当に。素材選びから仕込み、焼き上げまで、一切の妥協なく仕上げた本格うな重をご提供します。<br />
              こだわり抜いた味わいで、大切なお客様へのおもてなしや、特別なひとときにふさわしい一品です。
            </p>
          </div>
        </article>
      </Wrap>
    </section>
  )
}

function Bland() {
  return (
    <section id="bland" className="rn-bland">
      <div className="rn-bland__imgs">
        <img className="rn-bland__img rn-bland__img--l rn-ap" src={R_IMG.blandUnagi} alt="築地うなぎ食堂のうな重" loading="lazy" />
        <img className="rn-bland__img rn-bland__img--r rn-ap" src={R_IMG.blandYakiniku} alt="築地焼肉苑の焼肉弁当" loading="lazy" />
      </div>
      <Wrap className="rn-bland__stage">
        <p className="rn-bland__label rn-bland__label--l rn-ap">築地うなぎ食堂</p>
        <p className="rn-bland__copy rn-ap" aria-label="名店の味は出来立てで届く時代へ。"><span aria-hidden="true">名店の味は</span><span aria-hidden="true">出来立てで</span><span aria-hidden="true">届く時代へ。</span></p>
        <p className="rn-bland__label rn-bland__label--r rn-ap">築地焼肉苑</p>
      </Wrap>
    </section>
  )
}

function Product({ p }: { p: RProduct }) {
  return (
    <li className="rn-prod rn-ap">
      <img className="rn-prod__img" src={p.image} alt={`${p.prefix}${p.name}`} loading="lazy" />
      <p className="rn-prod__name"><span className="rn-prod__prefix">{p.prefix}</span>{p.name}</p>
      {p.note && <p className="rn-prod__note">{p.note}</p>}
      <p className="rn-prod__price">{p.price}<small>円</small><small className="rn-prod__tax">(税込)</small></p>
      <p className="rn-prod__desc">{p.desc}</p>
    </li>
  )
}

function Brands() {
  const { open } = useUI()
  return (
    <section className="rn-brands">
      <Wrap>
        <div className="rn-brand rn-ap">
          <div className="rn-brand__info">
            <p className="rn-brand__badge">築地場外市場のうなぎ専門店</p>
            <h3 className="rn-brand__name">築地うなぎ食堂</h3>
            <p className="rn-brand__desc">⁨養殖期間１年未満の青手の新仔うなぎ（ニホンウナギ）のみを使用！JET CHEFで、ふっくら仕上がる本格うな重弁当！</p>
            <button type="button" className="rn-brand__btn" onClick={() => open('order')}>全てのメニューを見る</button>
          </div>
          <div className="rn-brand__logo"><img src={R_IMG.unagiLogo} alt="築地うなぎ食堂" loading="lazy" /></div>
        </div>
        <ul className="rn-prods">{UNAGI.map((p) => <Product key={p.name} p={p} />)}</ul>

        <div className="rn-brand rn-brand--rev rn-ap">
          <div className="rn-brand__info">
            <p className="rn-brand__badge">焼肉×JET CHEFでまるで焼きたて！</p>
            <h3 className="rn-brand__name">築地焼肉苑</h3>
            <p className="rn-brand__desc">⁨冷めても美味しいからいつでも熱々な焼肉弁当へ！<br />最後の一口まで出来立てホカホカの焼肉弁当！</p>
            <button type="button" className="rn-brand__btn" onClick={() => open('order')}>全てのメニューを見る</button>
          </div>
          <div className="rn-brand__logo"><img src={R_IMG.yakinikuLogo} alt="築地焼肉苑" loading="lazy" /></div>
        </div>
        <ul className="rn-prods rn-prods--yaki">{YAKINIKU.map((p) => <Product key={p.name} p={p} />)}</ul>
      </Wrap>
    </section>
  )
}

function Seen() {
  return (
    <section id="seen" className="rn-seen">
      <img className="rn-seen__bento rn-ap" src={R_IMG.bento} alt="うなぎと焼肉の弁当" loading="lazy" />
      <Wrap className="rn-seen__stage">
        <p className="rn-seen__copy rn-ap">大切な会議や商談<br />大人数の研修・セミナーに<br />出来立てほかほかの美味しさを</p>
        <h2 className="rn-seen__title rn-ap">こんな場面でご利用いただけます</h2>
        <p className="rn-seen__sub rn-ap">JET CHEFなら、一斉に"ほっかほか"の食事を提供可能！<br /><span>法人様の大口注文も承っております。</span></p>
        <ul className="rn-seen__list">
          {SCENES.map((s) => (
            <li key={s.title} className="rn-scene rn-ap">
              <span className="rn-scene__img" style={{ backgroundImage: `url(${s.image})` }} />
              <h3 className="rn-scene__title">{s.title}</h3>
              <p className="rn-scene__text">{s.text}</p>
            </li>
          ))}
        </ul>
      </Wrap>
    </section>
  )
}

function Howto() {
  return (
    <section id="howto" className="rn-howto">
      <Wrap>
        <h2 className="rn-h2 rn-h2--center rn-ap">JET CHEFの使い方</h2>
        <div className="rn-howto__row rn-ap">
          <iframe className="rn-howto__video" src={yt(HOWTO_VIDEO, false)} title="【感動レストラン体験】Jet Chefの使い方" allow="accelerometer; encrypted-media; gyroscope; picture-in-picture" allowFullScreen loading="lazy" />
          <span className="rn-howto__imgbox"><img className="rn-howto__img" src={R_IMG.howto} alt="お召し上がり方：①フタを押さえ ②ヒモを引く ③フタを開けないで約10分 ④出来上がり" loading="lazy" /></span>
        </div>
      </Wrap>
    </section>
  )
}

/* TRACK RECORD — 本番トップの「築地うなぎ食堂の実績」。お客様の声は /renewal の3件で構成 */
function TrackRecord() {
  return (
    <section id="review" className="rn-track">
      <Wrap>
        <div className="rn-track__head rn-ap">
          <p className="rn-track__kicker">TRACK RECORD</p>
          <h2 className="rn-track__title">築地うなぎ食堂の<span>実績</span></h2>
          <p className="rn-track__sub">築地の食のプロとして長年培ってきた調理技術・運用実績をもとに開発された、実践型サービスです。</p>
        </div>
        <ul className="rn-track__stats">
          {STATS.map((st) => (
            <li key={st.label} className="rn-stat rn-ap">
              <span className="rn-stat__value">{st.value}{st.unit && <small>{st.unit}</small>}</span>
              <span className="rn-stat__label">{st.label}</span>
            </li>
          ))}
        </ul>
        <ul className="rn-track__list rn-ap">
          {ACHIEVEMENTS.map((a) => (
            <li key={a}><span aria-hidden="true">✓</span>{a}</li>
          ))}
        </ul>
        <h3 className="rn-track__voice rn-ap">お客様の声</h3>
        <div className="rn-track__reviews">
          {REVIEWS.map((r) => (
            <article key={r.title} className="rn-rev rn-ap">
              <p className="rn-rev__score"><Stars /><span>5</span></p>
              <h4 className="rn-rev__title">{r.title}</h4>
              <p className="rn-rev__text">{r.text}</p>
            </article>
          ))}
        </div>
      </Wrap>
    </section>
  )
}

function Patent() {
  return (
    <section id="patent" className="rn-patent">
      <Wrap>
        <div className="rn-patent__box rn-ap">
          <img className="rn-patent__mascot" src={R_IMG.patentMascot} alt="特許取得済み" loading="lazy" />
          <div className="rn-patent__body">
            <p className="rn-patent__kicker">PATENT &amp; TRADEMARK</p>
            <h2 className="rn-patent__title">特許取得済みの<span>独自技術</span></h2>
            <p className="rn-patent__lead">
              「新配合の高性能発熱剤」と「その性能を最大限に引き出す専用容器」の組み合わせによる加熱構造は、他社にはないJET CHEF独自の特許技術として正式に登録されています。
            </p>
            <dl className="rn-patent__nums">
              <div><dt>特許番号</dt><dd>第7657413号</dd></div>
              <div><dt>商標登録番号</dt><dd>第6786212号</dd></div>
            </dl>
            <p className="rn-patent__note">「JET CHEF®」は有限会社築地にっしん太助の登録商標です。</p>
          </div>
        </div>
      </Wrap>
    </section>
  )
}

function Journal() {
  const latest = ARTICLES.slice(0, 3)
  return (
    <section id="journal" className="rn-journal">
      <Wrap>
        <div className="rn-journal__head rn-ap">
          <p className="rn-journal__kicker">JOURNAL</p>
          <h2 className="rn-journal__title">JET CHEFに<span>込めた想い</span></h2>
          <p className="rn-journal__sub">
            JET CHEFは、ただ温まるだけのお弁当容器ではありません。外食が難しい方にも、会議や研修の場にも、温かく美味しい食事を届けたい。その想いから生まれた、築地うなぎ食堂の新しい挑戦です。
          </p>
          <div className="rn-journal__cta">
            <Link to="/blog/about-jetchef" className="rn-journal__btn">開発ストーリーを読む</Link>
            <Link to={LEGACY_HOME} state={{ scrollTo: 'barrier-free' }} className="rn-journal__ghost">食のバリアフリーについて読む</Link>
          </div>
        </div>
        <ul className="rn-journal__grid">
          {latest.map((a) => (
            <li key={a.slug} className="rn-ap">
              <Link to={`/blog/${a.slug}`} className="rn-jcard">
                <span className="rn-jcard__media">
                  <img src={a.cover} alt="" loading="lazy" />
                  <span className="rn-jcard__cat">{a.category}</span>
                </span>
                <span className="rn-jcard__body">
                  <time className="rn-jcard__date" dateTime={a.date}>{a.date.replace(/-/g, '.')}</time>
                  <h3 className="rn-jcard__title">{a.title}</h3>
                  <span className="rn-jcard__ex">{a.excerpt}</span>
                  <span className="rn-jcard__more">続きを読む →</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="rn-journal__more rn-ap">
          <Link to="/blog" className="rn-journal__btn rn-journal__btn--line">記事一覧を見る →</Link>
        </div>
      </Wrap>
    </section>
  )
}

function Contact() {
  const { open } = useUI()
  const navigate = useNavigate()
  const onlineOrder = PERSONAL_ORDERS.find((o) => o.label.includes('通販'))
  return (
    <section id="contact" className="rn-contact">
      <Wrap>
        <div className="rn-contact__box rn-ap">
          <p className="rn-contact__kicker">ORDER</p>
          <h2 className="rn-contact__title">JET CHEF弁当の<br /><span>ご注文はこちら</span></h2>
          <p className="rn-contact__lead">
            会議・研修・接待・イベントなど、法人様の大口注文から個人のお客様、全国への通販まで承ります。<br />
            ご注文ページで、配達エリアやご利用方法をお選びください。
          </p>
          <div className="rn-contact__actions">
            <button type="button" className="rn-contact__btn rn-contact__btn--main rn-contact__btn--lg" onClick={() => navigate('/order')}>ご注文はこちら<span aria-hidden="true">→</span></button>
            {onlineOrder && (
              <a className="rn-contact__btn" href={onlineOrder.url} target="_blank" rel="noopener noreferrer">全国通販で注文する<span aria-hidden="true">→</span></a>
            )}
          </div>
          <p className="rn-contact__consult">
            ご注文前のご相談は<button type="button" onClick={() => open('contact')}>お問い合わせ</button>から
          </p>
          <div className="rn-contact__direct">
            <a className="rn-contact__phone" href={CONTACT.phoneHref}>
              <span className="rn-contact__phone-label">お電話でのご相談</span>
              <span className="rn-contact__phone-num">{CONTACT.phone}</span>
            </a>
            <span className="rn-contact__hours">{CONTACT.phoneHours}</span>
          </div>
        </div>
      </Wrap>
    </section>
  )
}

function Footer() {
  return (
    <footer className="rn-footer" style={{ backgroundImage: `url(${R_IMG.footerBg})` }}>
      <Wrap className="rn-footer__stage">
        <div className="rn-footer__info">
          <h2 className="rn-footer__title">会社情報</h2>
          <dl className="rn-footer__dl">
            <dt>会社名：</dt><dd>{COMPANY.name}</dd>
            <dt>HP：</dt><dd><a href={COMPANY.hpUrl} target="_blank" rel="noopener noreferrer">{COMPANY.hp}</a></dd>
            <dt>店舗名：</dt><dd>{COMPANY.shop}</dd>
            <dt>所在地：</dt><dd>{COMPANY.zip}<br />{COMPANY.address}</dd>
          </dl>
          <p className="rn-footer__tm">
            「JET CHEF®」は有限会社築地にっしん太助の登録商標です。<br />
            本製品には同社が保有する特許技術が使用されています。<br />
            特許番号：第7657413号｜商標登録番号： 第6786212号
          </p>
        </div>
        <div className="rn-footer__side">
          <iframe className="rn-footer__map" title="築地うなぎ食堂の地図" src={`https://maps.google.com/maps?q=${encodeURIComponent(COMPANY.mapQuery)}&z=16&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
          <img className="rn-footer__logo" src={R_IMG.logo} alt="JET CHEF" loading="lazy" />
          <p className="rn-footer__tag">~お弁当大革命！会議室がレストランに~</p>
        </div>
      </Wrap>
      <p className="rn-footer__copy">© JETCHEF All Rights Reserved.</p>
    </footer>
  )
}

/* トップと同じフッターを他ページ（/order）でも使うための単体版。
   .renewal の変数・和紙背景・PC幅の縮小（--rn-zoom）をここで用意する */
export function RenewalFooter() {
  const root = useRef<HTMLDivElement>(null)
  useZoom(root)
  return (
    <div className="renewal renewal--footer-only" ref={root} style={{ ['--rn-paper' as string]: `url(${R_IMG.paper})` }}>
      <Footer />
    </div>
  )
}

export default function Renewal() {
  const isSP = useMedia(SP_QUERY)
  const root = useRef<HTMLDivElement>(null)
  useZoom(root)
  useAppear(root)

  return (
    <div className="renewal" ref={root} style={{ ['--rn-paper' as string]: `url(${R_IMG.paper})`, ['--rn-paper-white' as string]: `url(${R_IMG.paperWhite})` }}>
      <Header />
      <Hero isSP={isSP} />
      <main id="main">
        <About />
        <Cards />
        <Bland />
        <Brands />
        <Seen />
        <Howto />
        <TrackRecord />
        <Patent />
        <Journal />
        <Contact />
      </main>
      <Footer />
    </div>
  )
}
