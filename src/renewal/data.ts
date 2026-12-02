/* /renewal — jetchef.jp（Studio版）の内容をそのまま再現するためのデータ */

const B = '/assets/jetchef_images/full-resolution'

export const R_IMG = {
  /* 和紙テクスチャ（継ぎ目なしの1024pxタイルを少しぼかしたもの。引き伸ばさず敷き詰める） */
  paper: `${B}/renewal-washi-soft-1024.webp`,
  paperWhite: `${B}/s-1288x1181_v-fms_webp_fb5f5fde-e5a6-4745-8710-ce8e024fb2b0.webp`,
  /* 「生まれた新しいお弁当です。」の下に入れるうな重セットの写真（16:9） */
  aboutUnagi: `${B}/about-unagi-DSC04548-1600.webp`,
  aboutPhoto: `${B}/s-1437x1004_v-fms_webp_1330d9cb-677b-4c34-8876-9a4ba7850632.webp`,
  patentBadge: `${B}/s-174x152_webp_05073d38-a8d9-40fe-91cb-cdd2217a875b.webp`,
  logo: `${B}/s-1639x481_v-fms_webp_b2aa9ab4-7e9b-42ff-acb9-8bee038bec61.webp`,
  card1: `${B}/thermometer-eel-722x512.jpg`,
  card2: `${B}/s-1080x720_v-fs_webp_dabf714b-6eca-4ff6-ab59-08e601a534a0.webp`,
  tsukijiLogo: `${B}/s-2231x1341_v-frms_webp_60336b09-bd74-4885-ab7f-b714c04576ff.webp`,
  blandUnagi: `${B}/s-620x618_v-fs_webp_5a340ca3-eedc-4fd9-8f25-4abd09bd7037.webp`,
  blandYakiniku: `${B}/s-620x619_v-fs_webp_558d2410-f19e-458a-94e8-bcdc6fb3b081.webp`,
  unagiLogo: `${B}/s-286x286_webp_0358d007-bba2-4cc9-8356-d793c0ec41f6.webp`,
  yakinikuLogo: `${B}/s-286x293_webp_43154a49-58ca-4855-8ae5-5625185c2e91.webp`,
  bento: `${B}/s-885x903_v-fs_webp_254c8109-80c8-4122-baea-6324ae8a9129.webp`,
  howto: `${B}/s-595x451_webp_5fce4921-5b10-443c-899d-045198aec4b6.webp`,
  patentMascot: `${B}/tokkyologo.png`,
  footerBg: `${B}/s-1280x853_v-fms_webp_533abc07-275e-461b-b48c-cb3cca6bd5a6.webp`,
}

export const HERO_VIDEO = { pc: '7fK2NotfTcg', sp: '_i0R1bAci7A' }
export const HOWTO_VIDEO = '4LjRRLtawLA'

export const NAV = [
  { label: 'ホーム', id: 'home' },
  { label: 'JETCHEFについて', id: 'about' },
  { label: '商品紹介', id: 'bland' },
  { label: '活用シーン', id: 'howto' },
  { label: 'お客様の声', id: 'review' },
]

export interface RProduct {
  prefix: string
  name: string
  note?: string
  price: string
  image: string
  desc: string
}

export const UNAGI: RProduct[] = [
  {
    prefix: '築地の最高級うな重',
    name: '錦',
    price: '2,160',
    image: `${B}/s-725x544_v-fs_webp_cf9baa44-80a8-4446-81c4-46efb63cf6fd.webp`,
    desc: '当店自慢の関東風ふわトロうなぎを、贅沢に半尾敷き詰めたお手軽うな重。お求めやすい価格で、うなぎの旨みをしっかり堪能いただけます。初めての方やランチにもおすすめの一品です。',
  },
  {
    prefix: '築地の最高級うな重',
    name: '王',
    price: '3,680',
    image: `${B}/s-725x544_v-fs_webp_0ff366cc-dcc5-4143-9195-e79403d439d3.webp`,
    desc: '大ぶり鰻を丸々一尾ドカンと敷き詰めた当店自慢の高級重！（奈良漬付）当店自慢の特製容器でひもを引っ張るだけで関東風うなぎ特有のフワットロッの焼き立て食感を見事に再現します！',
  },
  {
    prefix: '築地の最高級うな重',
    name: '白蒲葵',
    price: '２,500',
    image: `${B}/s-725x544_v-fs_webp_dfb76a36-ca5d-4311-93da-8836cd6f55ad.webp`,
    desc: 'これぞ鰻の二刀流。当店人気No.1の葵弁当で蒲焼と白焼きを一度で同時にお楽しみ頂けます。 こだわりのブドウ山椒と粒ゆず胡椒で頂く鰻は正に絶品です。',
  },
]

export const YAKINIKU: RProduct[] = [
  {
    prefix: '特選築地の',
    name: '豚カルビビンバ重',
    price: '1,620',
    image: `${B}/s-725x544_v-fs_webp_4e0ee189-01f8-4c83-bf54-09b900b56908.webp`,
    desc: '柔らかくジューシーな豚カルビ。別添えのビビンバを盛り付けてから紐を引っ張って下さい。特製コチジャンと最後まで熱々で楽しめる豚カルビビンバ弁当は正に絶品です。',
  },
  {
    prefix: '特選築地の',
    name: '鰻と2種のカルビ重',
    note: '(和牛・牛)',
    price: '3,240',
    image: `${B}/s-725x544_v-fs_webp_deb248d9-435f-4472-ad92-310085bbe61b.webp`,
    desc: '自慢の鰻と柔らかくジューシーな和牛と牛の２種カルビ。仕上げに、コチジャンと柚子胡椒の味変ソースを添えることで、最後まで飽きずに楽しめる体験型のプレミアム弁当に仕立てました。',
  },
  {
    prefix: '特選築地の',
    name: '3種のカルビ重',
    note: '(和牛・牛・豚)',
    price: '2,500',
    image: `${B}/s-725x544_v-fs_webp_c73a92de-88a1-4ad7-920e-f2fa41686bea.webp`,
    desc: '柔らかくジューシーな和牛、牛、豚の３種のカルビ。 仕上げに、ハニーマスタードとコチジャンと柚子胡椒の味変ソースを添えることで、最後まで飽きずに楽しめる特選弁当です。',
  },
]

const unsplash = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=640&q=70`

export const SCENES = [
  {
    title: '役員会議',
    image: unsplash('photo-1517245386807-bb43f82c33c4'),
    text: '大切な会議の場でも、温かく本格的なお弁当でおもてなし。紐を引くだけで出来立てのような味わいが広がり、会議後の満足度も一層高まります。',
  },
  {
    title: 'クライアントとの商談',
    image: unsplash('photo-1565728744382-61accd4aa148'),
    text: '大切な商談にふさわしい一品で、心をつかむおもてなしを。上質なうな重が、商談の場を和やかに演出し、信頼感を後押しします。',
  },
  {
    title: '研修・セミナー',
    image: unsplash('photo-1607037183811-2a54d746cd35'),
    text: '長時間の研修やセミナーでも、温かく美味しい食事でリフレッシュ。電子レンジ不要で場所を選ばず、手間なく提供できるため、運営面でもご好評いただいています。',
  },
]

export const REVIEWS = [
  {
    title: 'セミナーの大量注文でも大活躍！',
    text: 'セミナーで大人数分のお弁当を準備したものの、電子レンジが足りずに温められない…そんな悩みをJET CHEFが解決。電子レンジ不要で、ここまで“出来立て感”を味わえるなんて驚きです！主催者としても、参加者に喜んでもらえて大満足でした。',
  },
  {
    title: '贅沢感たっぷりのうなぎ×ほたて弁当に大満足！',
    text: 'うなぎのかば焼きとほたてが一度に、しかも温かい状態で楽しめるこのお弁当は、お得意先にも非常に好評でした。肉厚のうなぎがご飯をしっかり覆っていて、見た目からも高級感が伝わります。最近は小ぶりなうなぎ弁当が多い中で、しっかりボリュームのある一品は、見た目・味ともに満足度が高く、特別な場面にもぴったりだと感じました。',
  },
  {
    title: 'まるでお店で食べているような美味しさ！',
    text: '50〜70代の男女で利用させていただきましたが、全員が「また食べたいね」と完食。時間通りの配達に加え、スタッフの方の丁寧な対応も印象的でした。お弁当はしっかり温まり、まるでお店で出来立てをいただいているかのようなクオリティ。温まるまで少し時間はかかりますが、その間も「ウナギ談義」で盛り上がり、逆に楽しい時間になりました。ふっくらとしたウナギにしっかりとしたタレ、ご飯もとても美味しかったです。',
  },
]

export const COMPANY = {
  name: '有限会社築地にっしん太助',
  hp: 'nisshintasuke.co.jp',
  hpUrl: 'https://nisshintasuke.co.jp/',
  shop: '築地うなぎ食堂',
  zip: '〒104-0045',
  address: '東京都中央区築地4-13-18（築地場外市場内）',
  mapQuery: '東京都中央区築地4-13-18 築地うなぎ食堂',
}
