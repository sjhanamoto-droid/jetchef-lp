import { useEffect } from 'react'
import { Routes, Route, useLocation, useSearchParams } from 'react-router-dom'
import { useUI } from './ui/ui'
import Header from './components/Header'
import Footer from './components/Footer'
import SideRail from './components/SideRail'
import OrderPanel from './components/OrderPanel'
import ContactPanel from './components/ContactPanel'
import ScrollManager from './lib/ScrollManager'
import Home from './pages/Home'
import Blog from './pages/Blog'
import Article from './pages/Article'
import Order from './pages/Order'
import Renewal, { RenewalFooter } from './pages/Renewal'
import { LEGACY_HOME } from './lib/paths'

function PanelDeepLink() {
  const [params, setParams] = useSearchParams()
  const { open } = useUI()
  useEffect(() => {
    const p = params.get('panel')
    if (p === 'order' || p === 'contact') {
      open(p)
      // consume the param so the panel can be reopened later and the URL stays clean
      setParams((prev) => {
        prev.delete('panel')
        return prev
      }, { replace: true })
    }
  }, [params, open, setParams])
  return null
}

export default function App() {
  const { panel } = useUI()
  const { pathname } = useLocation()

  /* トップ（/）はリニューアルページ。専用のヘッダー/フッターを持つので共通のものは出さない（右側ボタンは共通の SideRail）。
     旧トップは LEGACY_HOME（/renewal）へ移動し、/blog・/order と同じ共通レイアウトで表示する */
  const isRenewalTop = pathname === '/' || !/^\/(blog|order|renewal)(\/|$)/.test(pathname)
  if (isRenewalTop) {
    return (
      <>
        <ScrollManager />
        <PanelDeepLink />
        <div inert={panel ? true : undefined}>
          <Renewal />
          <SideRail />
        </div>
        <OrderPanel />
        <ContactPanel />
      </>
    )
  }

  return (
    <>
      <ScrollManager />
      <PanelDeepLink />

      {/* Background content — made inert while a modal panel is open */}
      <div inert={panel ? true : undefined}>
        <a className="skip-link" href="#main">メインコンテンツへスキップ</a>
        <Header />
        <main id="main">
          <Routes>
            <Route path={LEGACY_HOME} element={<Home />} />
            <Route path="/blog" element={<Blog />} />
            <Route path="/blog/:slug" element={<Article />} />
            <Route path="/order" element={<Order />} />
          </Routes>
        </main>
        {/* /order はトップ（リニューアル）と同じフッター */}
        {pathname === '/order' ? <RenewalFooter /> : <Footer />}
        {/* /order はページ自体が注文画面なので、右側・画面下の「今すぐ注文／お問い合わせ」ボタンは出さない */}
        {pathname !== '/order' && <SideRail />}
      </div>

      <OrderPanel />
      <ContactPanel />
    </>
  )
}
