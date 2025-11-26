import React, { useState } from 'react';
import {
  Lock,
  Smartphone,
  Target,
  Shield,
  Zap,
  Award,
  CheckCircle,
  ArrowRight,
  Cpu,
  Layers, // ✅ 加回這裡：原本缺少的 Layers
  ChevronDown,
  Mail,
  Feather,
  Briefcase,
  Trees,
} from 'lucide-react';

const ManifestCaseLP = () => {
  const [email, setEmail] = useState('');

  // 🔵 策略一：候補名單 -> 引導至 Google 表單
  const handleWaitlistSubmit = (e) => {
    e.preventDefault();
    const googleFormLink =
      'https://docs.google.com/forms/d/e/1FAIpQLSc_bmRtcSgw1WC7XQrVK4PZSlUiW9Ta3lq72Lc99GcN6nqi-A/viewform?usp=sharing&ouid=100302944551711666617';
    window.open(googleFormLink, '_blank');
    setEmail('');
  };

  // 🔴 策略二：付費預訂 -> 引導至 LINE 官方帳號
  const handleDepositClick = () => {
    const lineOfficialLink = 'https://lin.ee/3tymgY1';
    window.open(lineOfficialLink, '_blank');
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 font-sans selection:bg-white selection:text-black overflow-x-hidden">
      {/* 背景光暈效果 */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-blue-900/10 rounded-full blur-[120px]"></div>
        <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px]"></div>
      </div>

      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          {/* 品牌 Logo */}
          <div className="text-xl font-bold flex items-center gap-3">
            <Trees className="w-6 h-6 text-white" />
            <span className="tracking-widest text-zinc-100">萬象樹</span>
          </div>

          <div className="hidden md:flex items-center gap-8 text-sm text-zinc-400">
            <a href="#why" className="hover:text-white transition-colors">
              為什麼需要？
            </a>
            <a href="#how" className="hover:text-white transition-colors">
              運作原理
            </a>
            <a href="#pricing" className="hover:text-white transition-colors">
              立即啟動
            </a>
          </div>
          <button
            onClick={handleDepositClick}
            className="bg-white text-black px-4 py-2 text-sm font-medium rounded-full hover:bg-zinc-200 transition-colors"
          >
            預訂身分
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 px-6 overflow-hidden">
        <div className="max-w-[1600px] mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div className="space-y-8 z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-zinc-800 bg-zinc-900/50 text-xs text-zinc-400">
              <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
              限量創始會員招募中
            </div>
            <h1 className="text-5xl md:text-8xl font-bold tracking-tight leading-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-zinc-500">
              手機的背面，
              <br />
              是你人生的正面。
            </h1>
            <p className="text-xl md:text-2xl text-zinc-400 leading-relaxed max-w-xl">
              透過「身份 × 習慣 × 提示設計」，決定自己在接下來的 30
              天，想要體驗「怎樣版本」的自己。
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <button
                onClick={handleDepositClick}
                className="bg-white text-black px-8 py-4 text-lg font-medium rounded-full hover:bg-zinc-200 transition-all flex items-center justify-center gap-2 group"
              >
                啟動我的 Prime 身分
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <a
                href="#how"
                className="px-8 py-4 text-lg font-medium text-zinc-400 hover:text-white transition-colors flex items-center justify-center border border-zinc-800 rounded-full hover:border-zinc-600"
              >
                了解運作原理
              </a>
            </div>
          </div>

          {/* Hero Image */}
          <div className="relative aspect-[4/5] md:aspect-square bg-zinc-900 rounded-3xl border border-zinc-800 overflow-hidden group shadow-2xl shadow-black/50">
            <img
              src="https://i.meee.com.tw/XihY9Ww.png"
              alt="Manifest Phone Case Mockup"
              className="object-cover w-full h-full opacity-80 group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent opacity-80"></div>
            <div className="absolute bottom-8 left-8 right-8 text-zinc-300 backdrop-blur-sm bg-black/30 p-6 rounded-xl border border-white/10">
              <p className="font-mono text-xs uppercase tracking-widest text-zinc-500 mb-1">
                Current Identity
              </p>
              <p className="text-2xl font-semibold text-white">
                "I COMMAND MY FOCUS."
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Why This? */}
      <section
        id="why"
        className="py-32 bg-zinc-900/30 border-y border-zinc-800"
      >
        <div className="max-w-4xl mx-auto px-6 text-center mb-20">
          <h2 className="text-3xl md:text-6xl font-bold mb-8">
            為什麼你需要
            <br />
            「把目標刻在手機上」？
          </h2>
          <p className="text-zinc-400 text-xl">
            決心不該藏在心裡，它需要被物理性地看見，直到它成為本能。
          </p>
        </div>

        <div className="max-w-[1600px] mx-auto px-6 grid md:grid-cols-2 gap-12">
          {/* Problem */}
          <div className="bg-zinc-950 border border-zinc-800 p-12 rounded-[2rem] relative overflow-hidden group hover:border-red-900/50 transition-colors">
            <div className="absolute top-0 right-0 p-40 bg-red-500/5 blur-[100px] rounded-full"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-zinc-900 rounded-full flex items-center justify-center mb-8 text-red-400 border border-zinc-800">
                <Lock className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-6">現狀：多巴胺的黑洞</h3>
              <p className="text-zinc-400 text-lg leading-relaxed">
                手機是注意力的黑洞。每天平均拿起 324
                次，每次解鎖都被演算法帶走。
                你忘記了原本要做什麼，也忘記了原本想成為誰。
              </p>
            </div>
          </div>

          {/* Solution */}
          <div className="bg-zinc-100 text-zinc-950 p-12 rounded-[2rem] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-40 bg-yellow-500/10 blur-[100px] rounded-full"></div>
            <div className="relative z-10">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mb-8 text-black border border-zinc-200">
                <Shield className="w-8 h-8" />
              </div>
              <h3 className="text-3xl font-bold mb-6">轉變：實體的防火牆</h3>
              <p className="text-zinc-600 text-lg leading-relaxed">
                顯化手機殼是你的「物理防護網」。在指紋解鎖之前，你必須先面對你對自己的承諾。
                把最大的干擾源，變成你最強的專注錨點。
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how" className="py-32 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="grid md:grid-cols-2 gap-20 items-center">
            {/* Visual Side */}
            <div className="order-2 md:order-1 relative">
              <div className="aspect-[4/5] rounded-3xl overflow-hidden border border-zinc-800 relative">
                <img
                  src="https://images.unsplash.com/photo-1586776977607-310e9c725c37?q=80&w=1000&auto=format&fit=crop"
                  alt="Process Mockup"
                  className="w-full h-full object-cover grayscale opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-black/80 backdrop-blur-md p-10 border border-zinc-700 rounded-2xl max-w-sm text-center shadow-2xl">
                    <Cpu className="w-16 h-16 mx-auto mb-6 text-zinc-200" />
                    <p className="font-bold text-2xl">身份轉換系統</p>
                    <p className="text-sm text-zinc-400 mt-2">
                      The Identity Shift System
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Content Side */}
            <div className="order-1 md:order-2 space-y-12">
              <div>
                <h2 className="text-4xl md:text-6xl font-bold mb-6">
                  不僅是殼，更是
                  <br />
                  一套身分轉換系統
                </h2>
                <p className="text-zinc-400 text-xl">
                  我們讓每一次拿起手機，都成為一次強化的機會。
                </p>
              </div>

              <div className="space-y-10">
                {[
                  {
                    icon: Target,
                    title: '定義 Define',
                    desc: '透過獨家諮詢，釐清你的「Prime Version」與關鍵習慣。',
                  },
                  {
                    icon: Layers,
                    title: '客製 Customize',
                    desc: '將你的身分宣言與行動原則，製作成實體插片，嵌入手機背板。',
                  },
                  {
                    icon: Zap,
                    title: '提示 Prompt',
                    desc: '利用手機的高頻使用率，每天上百次視覺化提示，重塑神經迴路。',
                  },
                  {
                    icon: Award,
                    title: '覆盤 Review',
                    desc: '搭配顧問服務與「勳章系統」，讓堅持變得肉眼可見。',
                  },
                ].map((step, idx) => (
                  <div key={idx} className="flex gap-6">
                    <div className="flex-shrink-0 w-16 h-16 rounded-full border border-zinc-800 flex items-center justify-center bg-zinc-900">
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="text-2xl font-bold mb-2">{step.title}</h4>
                      <p className="text-zinc-400 leading-relaxed">
                        {step.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Use Cases - Updated Content & Fixes */}
      <section className="py-32 bg-zinc-900 border-y border-zinc-800 overflow-hidden">
        <div className="max-w-[1600px] mx-auto px-6">
          <h2 className="text-3xl md:text-5xl font-bold text-center mb-20">
            他們把什麼放在手機背面？
          </h2>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: '築夢創作者',
                quote: '產出先於消費',
                desc: '拒絕起床第一件事滑手機。把清晨黃金 90 分鐘留給自己的事業，而非別人的動態與工作。',
                color: 'border-amber-500',
                icon: Target, // 修正：直接傳入元件，不使用 JSX
              },
              {
                title: '身心安頓者',
                quote: '優先照顧自己的心',
                desc: '每天早晨練習冰人呼吸，排空大腦。不只洗淨身體，也清理心靈積累的雜訊。在連結世界前，先連結自己。',
                color: 'border-emerald-500',
                icon: Feather,
              },
              {
                title: '高效能者',
                quote: '拒絕無意識的滑動',
                desc: '實行多巴胺戒斷 30 天。手機是我的工具，不是吞噬時間的黑洞。每一次解鎖，都有明確的目的。',
                color: 'border-zinc-200',
                icon: Briefcase,
              },
            ].map((card, i) => (
              <div
                key={i}
                className="bg-zinc-950 p-10 rounded-3xl border border-zinc-800 hover:border-zinc-600 transition-all group relative hover:-translate-y-2 duration-300"
              >
                <div className="absolute top-6 right-6 opacity-10">
                  {/* 修正：在迴圈中渲染元件 */}
                  <card.icon className="w-32 h-32" />
                </div>
                <div className="relative z-10 h-full flex flex-col justify-between space-y-8">
                  <div>
                    <span className="text-xs font-mono uppercase tracking-widest text-zinc-500 mb-6 block">
                      {card.title}
                    </span>
                    <div
                      className={`bg-zinc-900 p-8 rounded-xl border-l-4 ${card.color} shadow-2xl`}
                    >
                      <p className="font-bold text-xl tracking-wide text-center">
                        "{card.quote}"
                      </p>
                    </div>
                  </div>
                  <p className="text-zinc-400 leading-relaxed">{card.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Service & Value */}
      <section className="py-32 px-6 bg-white text-black relative">
        <div className="max-w-4xl mx-auto text-center mb-16">
          <span className="text-sm font-bold tracking-widest uppercase text-zinc-500 mb-4 block">
            The Service
          </span>
          <h2 className="text-4xl md:text-6xl font-bold mb-8">
            這不只是一個殼，
            <br />
            而是一套顧問服務。
          </h2>
          <p className="text-xl text-zinc-600">
            我們知道，最難的不是買手機殼，而是「決定上面要寫什麼」以及「如何堅持下去」。
          </p>
        </div>

        <div className="max-w-[1200px] mx-auto grid md:grid-cols-3 gap-10 text-left">
          {[
            {
              num: '1',
              title: 'Prime 身分啟動諮詢',
              desc: '預訂後立即進行 (30-60mins)。協助你挖掘核心渴望，制定具體原則。',
            },
            {
              num: '2',
              title: '7 天行動覆盤',
              desc: '收到產品後，我們不會讓你獨自面對。協助你調整初期阻力，讓習慣成自然。',
            },
            {
              num: '3',
              title: '完成者勳章系統',
              desc: '當挑戰完成，你的插片將成為榮耀的展示品。這是一種物理性的成就證明。',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="p-8 bg-zinc-50 rounded-3xl border border-zinc-200 hover:shadow-xl transition-shadow"
            >
              <div className="w-12 h-12 bg-black text-white rounded-full flex items-center justify-center mb-6 font-bold text-xl">
                {item.num}
              </div>
              <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
              <p className="text-zinc-600 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Specs & FAQ */}
      <section className="py-32 px-6 bg-zinc-950 border-b border-zinc-800">
        <div className="max-w-4xl mx-auto">
          <div className="mb-20">
            <h3 className="text-2xl font-bold mb-8 flex items-center gap-3">
              <Cpu className="w-6 h-6" /> 開發中規格 (Quality Promise)
            </h3>
            <div className="grid md:grid-cols-3 gap-6">
              <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
                <div className="text-white font-bold mb-2 text-lg">
                  🛡️ 軍規防摔
                </div>
                <p className="text-sm text-zinc-400">
                  目標採用 TPU 吸震邊框 + PC 強韌背板，保護你的手機。
                </p>
              </div>
              <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
                <div className="text-white font-bold mb-2 text-lg">
                  ⚙️ 專利結構
                </div>
                <p className="text-sm text-zinc-400">
                  測試磁吸與機械卡榫中，確保插片穩固不掉落。
                </p>
              </div>
              <div className="bg-zinc-900/50 p-6 rounded-2xl border border-zinc-800">
                <div className="text-white font-bold mb-2 text-lg">
                  📱 適用機型
                </div>
                <p className="text-sm text-zinc-400">
                  優先開發 iPhone 13/14/15 Pro 系列。
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-2xl font-bold mb-6">常見問題</h3>
            <details className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 cursor-pointer group">
              <summary className="font-medium flex items-center justify-between text-lg">
                現在預訂什麼時候拿得到？{' '}
                <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-zinc-400 mt-4 pl-2 leading-relaxed">
                我們正在進行最終結構驗證。預計 12
                月開始生產。現在預訂享有最優先出貨權。
              </p>
            </details>
            <details className="bg-zinc-900/30 border border-zinc-800 rounded-xl p-6 cursor-pointer group">
              <summary className="font-medium flex items-center justify-between text-lg">
                如果最後產品做不出來怎麼辦？{' '}
                <ChevronDown className="w-5 h-5 group-open:rotate-180 transition-transform" />
              </summary>
              <p className="text-zinc-400 mt-4 pl-2 leading-relaxed">
                若計畫因故取消，您的訂金將全額退還。風險由我們承擔，您不需要承擔任何損失。
              </p>
            </details>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section id="pricing" className="py-32 px-6 relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-full blur-[120px] pointer-events-none"></div>

        <div className="max-w-5xl mx-auto relative z-10 text-center mb-20">
          <h2 className="text-5xl md:text-7xl font-bold mb-8">
            想讓手機朝上，
            <br />
            還是朝下？
          </h2>
          <p className="text-2xl text-zinc-400">
            你可以奪回選擇權。和我們一同設計人生。
          </p>
        </div>

        <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10 items-start">
          {/* Option A: Waitlist (Google Form) */}
          <div className="bg-zinc-900/50 border border-zinc-800 rounded-[2rem] p-10 backdrop-blur-sm">
            <h3 className="text-3xl font-bold mb-3">加入候補名單</h3>
            <p className="text-zinc-500 mb-8 text-lg">
              獲得上市第一手通知，不錯過購買機會。
            </p>

            <button
              onClick={handleWaitlistSubmit}
              className="w-full bg-zinc-800 text-white font-medium py-4 rounded-xl hover:bg-zinc-700 transition-colors text-lg flex items-center justify-center gap-2"
            >
              <Mail className="w-5 h-5" />
              填寫 Email 加入等待清單
            </button>
            <p className="text-center text-sm text-zinc-500 mt-4">
              我們將會發送產品最新進度給您
            </p>
          </div>

          {/* Option B: Deposit (LINE OA) */}
          <div className="bg-zinc-100 text-black border border-white rounded-[2rem] p-10 relative transform md:-translate-y-6 shadow-2xl shadow-white/10">
            <div className="absolute top-0 right-0 bg-black text-white text-sm font-bold px-6 py-2 rounded-bl-2xl rounded-tr-2xl">
              創始支持者
            </div>
            <h3 className="text-3xl font-bold mb-3">支付訂金</h3>
            <div className="flex items-baseline gap-3 mb-4">
              <span className="text-5xl font-bold">NT$499</span>
              <span className="text-zinc-500 text-lg line-through">
                原價 $1500
              </span>
            </div>
            <p className="text-zinc-600 mb-8 text-lg">
              可全額折抵最終產品售價。
            </p>

            <ul className="space-y-5 mb-10">
              {[
                '🔥 立即獲得 1對1 Prime 身分諮詢',
                '🔒 鎖定 首批出貨名額與創始優惠價',
                '🛡️ 風險承諾：若不滿意，全額退款',
              ].map((item, i) => (
                <li
                  key={i}
                  className="flex items-center gap-3 text-lg font-medium"
                >
                  <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0" />
                  {item}
                </li>
              ))}
            </ul>

            <button
              onClick={handleDepositClick}
              className="w-full bg-black text-white font-bold py-5 rounded-xl hover:bg-zinc-800 hover:scale-[1.02] transition-all flex items-center justify-center gap-3 text-xl shadow-xl"
            >
              立即支付並預約諮詢
              <ArrowRight className="w-5 h-5" />
            </button>
            <p className="text-center text-sm text-zinc-500 mt-6">
              將跳轉至 LINE 官方帳號進行支付與預約
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-16 text-center text-zinc-600 text-sm border-t border-zinc-900 bg-zinc-950">
        <p>&copy; 2024 Manifest Case. All rights reserved.</p>
        <p className="mt-3 text-zinc-500">
          Designed for the Prime Version of you.
        </p>
      </footer>
    </div>
  );
};

export default ManifestCaseLP;
