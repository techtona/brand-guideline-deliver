import { BrandLogo } from "@/components/BrandLogo";
import { logoRules } from "@/lib/brand";

const primaryStages = ["logo-stage--paper", "", "logo-stage--neutral"];

type Variant = {
  name: string;
  label: string;
  stage: "paper" | "neutral" | "navy" | "dark";
  png: number[];
};

const ASSET = "/brand-assets/logo";

const logoVariants: Variant[] = [
  { name: "deliver-logo-primary", label: "Logo · Primary", stage: "paper", png: [1000, 2000, 4000] },
  { name: "deliver-logo-reverse", label: "Logo · Reverse", stage: "navy", png: [1000, 2000, 4000] },
  { name: "deliver-logo-mono-black", label: "Logo · Mono hitam", stage: "neutral", png: [1000, 2000, 4000] },
  { name: "deliver-logo-mono-white", label: "Logo · Mono putih", stage: "dark", png: [1000, 2000, 4000] },
  { name: "deliver-symbol-primary", label: "Simbol · Primary", stage: "paper", png: [512, 1024, 2048] },
  { name: "deliver-symbol-reverse", label: "Simbol · Reverse", stage: "navy", png: [512, 1024, 2048] },
  { name: "deliver-symbol-mono-black", label: "Simbol · Mono hitam", stage: "neutral", png: [512, 1024, 2048] },
  { name: "deliver-symbol-mono-white", label: "Simbol · Mono putih", stage: "dark", png: [512, 1024, 2048] },
];

const appIcons = [
  { name: "deliver-app-icon-light", label: "App icon · Light", stage: "neutral" as const },
  { name: "deliver-app-icon-dark", label: "App icon · Dark", stage: "neutral" as const },
];

// Square, full-bleed, no transparency: WhatsApp / social avatars crop these to a circle.
const profilePics = [
  { name: "deliver-profile-symbol-navy", label: "Foto profil · Simbol · Navy" },
  { name: "deliver-profile-symbol-white", label: "Foto profil · Simbol · Putih" },
  { name: "deliver-profile-symbol-dark", label: "Foto profil · Simbol · Gelap" },
  { name: "deliver-profile-stacked-navy", label: "Foto profil · + DELIVER · Navy" },
  { name: "deliver-profile-stacked-white", label: "Foto profil · + DELIVER · Putih" },
  { name: "deliver-profile-stacked-dark", label: "Foto profil · + DELIVER · Gelap" },
];


export function LogoSection() {
  return (
    <section className="section section--paper" id="logo">
      <div className="container">
        <div className="section-head">
          <p className="eyebrow">02 — Logo</p>
          <h2 className="h-section">Logo kami tegas dan mudah dikenali. Lindungi keterbacaannya.</h2>
          <p className="lead mt-m">
            Logo Deliver memadukan simbol rooster berbentuk “D” dengan wordmark DELIVER — simbol energi
            dan kepastian. Gunakan versi resmi tanpa modifikasi.
          </p>
        </div>

        {/* primary lockups */}
        <div className="grid grid-3">
          {primaryStages.map((modifier, i) => (
            <div key={i} className={modifier ? `logo-stage ${modifier}` : "logo-stage"}>
              <BrandLogo height={56} />
            </div>
          ))}
        </div>
        <p className="mono grey mt-s" style={{ fontSize: 12 }}>
          Selalu tampilkan logo di latar terang dengan kontras cukup — putih atau netral
          terang.
        </p>

        {/* clear space + min size */}
        <div className="grid grid-2 mt-l">
          <div>
            <h3 className="h-sub">Clear space</h3>
            <p className="grey mt-s" style={{ fontSize: 15 }}>
              Jaga ruang bebas minimal sebesar tinggi huruf “D” (1×) di setiap sisi. Tidak ada elemen
              lain yang boleh masuk ke zona ini.
            </p>
            <div className="logo-stage logo-stage--tall mt-m">
              <div className="clearspace">
                <div className="box">
                  <BrandLogo height={46} />
                  <span className="marker marker--top">1×</span>
                  <span className="marker marker--bottom">1×</span>
                  <span className="marker marker--left">1×</span>
                  <span className="marker marker--right">1×</span>
                </div>
              </div>
            </div>
          </div>
          <div>
            <h3 className="h-sub">Minimum size</h3>
            <p className="grey mt-s" style={{ fontSize: 15 }}>
              Agar detail simbol tetap terbaca, jangan tampilkan logo di bawah ukuran minimum berikut.
            </p>
            <div className="logo-stage logo-stage--sizes mt-m">
              <div className="size-spec">
                <BrandLogo height={40} />
                <div className="mono grey mt-s" style={{ fontSize: 11 }}>
                  Digital · 160px width min
                </div>
              </div>
              <div className="size-spec">
                <BrandLogo height={21} />
                <div className="mono grey mt-s" style={{ fontSize: 11 }}>
                  Print · 26mm width min
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* do's & don'ts */}
        <h3 className="h-sub mt-l">Do&rsquo;s &amp; Don&rsquo;ts</h3>
        <div className="grid grid-4 mt-m">
          {logoRules.map((rule, i) => (
            <div className="dd" key={i}>
              <div className={rule.art ? `dd__art ${rule.art}` : "dd__art"}>
                <BrandLogo height={rule.logoHeight} />
              </div>
              <div className="dd__cap">
                <span className={`dd__tag ${rule.tag === "Do" ? "dd__tag--yes" : "dd__tag--no"}`}>
                  {rule.tag}
                </span>
                <p>{rule.body}</p>
              </div>
            </div>
          ))}
        </div>

        {/* downloads */}
        <h3 className="h-sub mt-l">Unduh aset logo</h3>
        <p className="grey mt-s" style={{ fontSize: 15 }}>
          Paket lengkap berisi SVG, PDF, PNG (hingga 4000px), dan app icon dalam varian primary,
          reverse, mono hitam, dan mono putih.
        </p>
        <a className="dbtn dbtn--primary dl-btn dl-kit mt-m" href="/brand-assets/deliver-logo-kit.zip" download>
          Logo kit lengkap (.zip · 3 MB) <span className="ar">↓</span>
        </a>
        <p className="mono grey mt-s" style={{ fontSize: 12 }}>
          Atau unduh satuan di bawah. SVG untuk web &amp; Figma · PNG transparan untuk sosmed &amp;
          slide (angka = lebar px) · PDF untuk percetakan · Foto profil 1080px untuk grup &amp; akun
          WhatsApp (aman dipotong bulat).
        </p>

        <div className="dl-grid mt-m">
          {logoVariants.map((v) => (
            <div className="dl-card" key={v.name}>
              <div className={`dl-card__art dl-card__art--${v.stage}`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSET}/svg/${v.name}.svg`} alt={v.label} loading="lazy" />
              </div>
              <div className="dl-card__body">
                <span className="dl-card__name">{v.label}</span>
                <div className="dl-card__fmts">
                  <a href={`${ASSET}/svg/${v.name}.svg`} download>SVG</a>
                  {v.png.map((w) => (
                    <a key={w} href={`${ASSET}/png/${v.name}-${w}w.png`} download title={`PNG ${w}px`}>
                      PNG {w}
                    </a>
                  ))}
                  <a href={`${ASSET}/pdf/${v.name}.pdf`} download>PDF</a>
                </div>
              </div>
            </div>
          ))}
          {appIcons.map((v) => (
            <div className="dl-card" key={v.name}>
              <div className={`dl-card__art dl-card__art--${v.stage} dl-card__art--icon`}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSET}/app-icon/${v.name}-512.png`} alt={v.label} loading="lazy" />
              </div>
              <div className="dl-card__body">
                <span className="dl-card__name">{v.label}</span>
                <div className="dl-card__fmts">
                  <a href={`${ASSET}/app-icon/${v.name}.svg`} download>SVG</a>
                  {[180, 512, 1024].map((w) => (
                    <a key={w} href={`${ASSET}/app-icon/${v.name}-${w}.png`} download title={`PNG ${w}px`}>
                      PNG {w}
                    </a>
                  ))}
                </div>
              </div>
            </div>
          ))}
          {profilePics.map((v) => (
            <div className="dl-card" key={v.name}>
              <div className="dl-card__art dl-card__art--neutral dl-card__art--icon dl-card__art--round">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`${ASSET}/profile/${v.name}-1080.png`} alt={v.label} loading="lazy" />
              </div>
              <div className="dl-card__body">
                <span className="dl-card__name">{v.label}</span>
                <div className="dl-card__fmts">
                  <a href={`${ASSET}/profile/${v.name}-1080.png`} download title="PNG 1080×1080px">
                    PNG 1080
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
