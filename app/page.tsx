import Link from "next/link";

const menu = [
  {
    name: "Drip Coffee",
    detail: "Single Origin คั่วอ่อน หอมผลไม้",
    price: 120,
  },
  {
    name: "Hand Brew V60",
    detail: "ดริปมือสด รสนุ่ม สะอาด มีมิติ",
    price: 130,
  },
  {
    name: "Espresso",
    detail: "ช็อตเข้ม body แน่น ปลายหวานคาราเมล",
    price: 80,
  },
  {
    name: "Cafe Latte",
    detail: "นมสดสตีมละมุน บาลานซ์กลมกล่อม",
    price: 100,
  },
];

const hours = [
  { day: "อังคาร – ศุกร์", time: "07:00 – 18:00" },
  { day: "เสาร์ – อาทิตย์", time: "08:00 – 19:00" },
  { day: "จันทร์", time: "ปิดทำการ" },
];

const socials = [
  { label: "Facebook", href: "https://facebook.com/" },
  { label: "Instagram", href: "https://instagram.com/" },
  { label: "Line", href: "https://line.me/" },
];

export default function Home() {
  return (
    <main>
      {/* NAV */}
      <header className="sticky top-0 z-30 backdrop-blur bg-cream-50/80 border-b border-cream-200">
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="#hero" className="font-display text-xl text-coffee-800">
            Slow Bar
          </Link>
          <ul className="hidden gap-8 text-sm text-coffee-600 sm:flex">
            <li><a href="#about" className="hover:text-coffee-800 transition">เกี่ยวกับเรา</a></li>
            <li><a href="#menu" className="hover:text-coffee-800 transition">เมนู</a></li>
            <li><a href="#contact" className="hover:text-coffee-800 transition">ติดต่อ</a></li>
          </ul>
        </nav>
      </header>

      {/* HERO */}
      <section
        id="hero"
        className="relative overflow-hidden bg-gradient-to-b from-cream-100 to-cream-50"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 opacity-30"
          style={{
            backgroundImage:
              "radial-gradient(circle at 20% 20%, #C9A87C 0, transparent 40%), radial-gradient(circle at 80% 60%, #8D6E63 0, transparent 45%)",
          }}
        />
        <div className="section relative flex flex-col items-center text-center py-24 sm:py-32 md:py-40">
          <p className="section-kicker">Specialty Coffee · Bangkok</p>
          <h1 className="font-display text-5xl sm:text-6xl md:text-7xl text-coffee-900 leading-[1.05] tracking-tight">
            Slow Bar
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg text-coffee-600 leading-relaxed">
            ค่อยๆ ชง ค่อยๆ ชิม
            <br />
            ทุกแก้วชงด้วยมือจากเมล็ดกาแฟ Single Origin คัดสรรพิเศษ
          </p>
          <Link
            href="#menu"
            className="mt-10 inline-flex items-center gap-2 rounded-full bg-coffee-800 px-8 py-4 text-sm font-medium text-cream-50 shadow-lg shadow-coffee-800/20 transition hover:bg-coffee-900 hover:shadow-xl"
          >
            ดูเมนู
            <span aria-hidden>→</span>
          </Link>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section">
        <div className="grid gap-10 md:grid-cols-5 md:items-center">
          <div className="md:col-span-2">
            <p className="section-kicker">About</p>
            <h2 className="section-title">เรื่องเล่าของเรา</h2>
          </div>
          <div className="md:col-span-3 space-y-5 text-coffee-600 leading-relaxed">
            <p>
              Slow Bar เริ่มจากความตั้งใจเล็กๆ ของคนรักกาแฟกลุ่มหนึ่ง
              ที่อยากเสิร์ฟกาแฟแบบไม่เร่งรีบ ทุกแก้วผ่านการคัดเมล็ด
              ชั่ง ตวง และชงด้วยมือ ใช้เวลา 4–5 นาทีต่อแก้ว
              เพื่อดึงรสชาติที่แท้จริงของกาแฟแต่ละแหล่งออกมา
            </p>
            <p>
              เราเชื่อว่ากาแฟดีๆ ต้องการเวลา และช่วงเวลาช้าๆ
              คือของขวัญที่เราอยากมอบให้คุณในวันที่เหนื่อยล้า
            </p>
          </div>
        </div>
      </section>

      {/* MENU */}
      <section
        id="menu"
        className="bg-cream-100 border-y border-cream-200"
      >
        <div className="section">
          <div className="text-center mb-12">
            <p className="section-kicker">Menu</p>
            <h2 className="section-title">เมนูแนะนำ</h2>
            <p className="mx-auto max-w-md text-coffee-600">
              4 เมนูซิกเนเจอร์ที่เราภูมิใจเสนอ
            </p>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {menu.map((item) => (
              <article
                key={item.name}
                className="group flex flex-col rounded-2xl bg-cream-50 p-6 shadow-sm ring-1 ring-cream-200 transition hover:-translate-y-1 hover:shadow-lg hover:shadow-coffee-800/10"
              >
                <div
                  aria-hidden
                  className="mb-5 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-coffee-100 to-coffee-200 text-4xl"
                >
                  ☕
                </div>
                <h3 className="font-display text-xl text-coffee-800">
                  {item.name}
                </h3>
                <p className="mt-2 flex-1 text-sm text-coffee-600 leading-relaxed">
                  {item.detail}
                </p>
                <div className="mt-5 flex items-baseline justify-between border-t border-cream-200 pt-4">
                  <span className="text-xs uppercase tracking-widest text-coffee-400">
                    ราคา
                  </span>
                  <span className="font-display text-2xl text-coffee-800">
                    {item.price}
                    <span className="ml-1 text-sm text-coffee-400">฿</span>
                  </span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="section-kicker">Contact</p>
            <h2 className="section-title">มาเจอกัน</h2>
            <p className="mt-4 text-coffee-600 leading-relaxed">
              123 ซอยสุขุมวิท 33 แขวงคลองตันเหนือ
              <br />
              เขตวัฒนา กรุงเทพฯ 10110
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-coffee-200 px-5 py-2 text-sm text-coffee-600 transition hover:border-coffee-400 hover:text-coffee-800"
                >
                  {s.label}
                </a>
              ))}
            </div>
          </div>
          <div className="rounded-2xl bg-cream-100 p-8 ring-1 ring-cream-200">
            <h3 className="font-display text-xl text-coffee-800 mb-5">
              เวลาเปิด – ปิด
            </h3>
            <dl className="space-y-3 text-coffee-600">
              {hours.map((h) => (
                <div
                  key={h.day}
                  className="flex items-center justify-between border-b border-cream-200 pb-3 last:border-0 last:pb-0"
                >
                  <dt className="text-sm">{h.day}</dt>
                  <dd className="text-sm font-medium text-coffee-800">
                    {h.time}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-cream-200 bg-cream-100">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-coffee-400 sm:flex-row">
          <p className="font-display text-coffee-600">Slow Bar</p>
          <p>© {new Date().getFullYear()} Slow Bar. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}
