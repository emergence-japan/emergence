import Image from 'next/image';
import Link from 'next/link';
import { lectureSummary } from '@/lib/lectures';
import { profileData, TRAINING_CLIENTS, SITE_URL, lectureHighlight, BOOKS, MEDIA, APPEARANCES } from '@/lib/profile';

const buildPersonJsonLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profileData.name,
  alternateName: [profileData.nameEn, profileData.nameKana],
  jobTitle: ['生成AI活用・DX研修講師', 'AI導入支援コンサルタント', 'エマージェンス・ジャパン合同会社 代表社員'],
  description: `${profileData.lead}${lectureHighlight}。`,
  image: `${SITE_URL}${profileData.image}`,
  url: `${SITE_URL}/profile`,
  worksFor: {
    '@type': 'Organization',
    name: 'エマージェンス・ジャパン合同会社（Emergence-Japan LLC）',
    url: SITE_URL,
  },
  knowsAbout: ['生成AI', 'ChatGPT', 'AI導入支援', '自治体のAI導入', 'DX推進', 'AIシステム開発', 'インストラクショナルデザイン', '販促', 'SWOT分析', '人材育成', 'ロジカルシンキング'],
  hasCredential: '生成AIパスポート',
});

// Escape "<" so the JSON cannot close the script tag early.
const toJsonLdHtml = (data: object) => JSON.stringify(data).replace(/</g, '\\u003c');

const STATS = [
  { value: APPEARANCES.total, unit: '回以上', label: '延べ登壇回数（講演・研修）' },
  { value: lectureSummary.organizationCount, unit: '団体', label: '講演先（商工会議所・商工会ほか）' },
  { value: lectureSummary.prefectureCount, unit: '都府県', label: '講演エリア' },
  { value: TRAINING_CLIENTS.length, unit: '社', label: '企業研修' },
];

const SectionTitle = ({ en, ja }: { en: string; ja: string }) => (
  <div className="mb-10">
    <p className="text-accent font-mono text-xs tracking-[0.3em] uppercase mb-2">{en}</p>
    <h2 className="text-2xl md:text-3xl font-bold tracking-tight">{ja}</h2>
  </div>
);

const Hero = () => (
  <section className="grid md:grid-cols-[2fr_3fr] gap-10 md:gap-16 items-center">
    <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border border-white/10">
      <Image src={profileData.image} alt={profileData.name} fill priority sizes="(min-width: 768px) 40vw, 100vw" className="object-cover" />
    </div>
    <div>
      <p className="text-accent font-mono text-xs tracking-[0.3em] uppercase mb-4">Lecturer / AI Consultant</p>
      <h1 className="text-4xl md:text-6xl font-bold tracking-tighter mb-2">{profileData.name}</h1>
      <p className="text-gray-500 text-sm mb-8">{profileData.nameKana} / {profileData.nameEn}</p>
      <p className="text-2xl md:text-3xl font-bold leading-snug mb-6">{profileData.catchphrase}</p>
      <p className="text-gray-300 leading-relaxed mb-8">{profileData.lead}</p>
      <ul className="space-y-2 text-sm text-gray-400">
        {profileData.roles.map((role) => (
          <li key={role} className="flex gap-3">
            <span className="mt-2 w-3 h-px bg-accent shrink-0" />
            {role}
          </li>
        ))}
      </ul>
    </div>
  </section>
);

const Stats = () => (
  <section aria-label="講演・研修の実績数">
    <dl className="grid grid-cols-2 md:grid-cols-4 border border-white/10 rounded-3xl overflow-hidden divide-x divide-y md:divide-y-0 divide-white/10">
      {STATS.map((stat) => (
        <div key={stat.label} className="p-6 md:p-8 bg-white/[0.02]">
          <dt className="text-xs text-gray-500 mb-3">{stat.label}</dt>
          <dd className="flex items-baseline gap-1">
            <span className="text-4xl md:text-5xl font-bold text-accent drop-shadow-[0_0_15px_rgba(0,240,255,0.5)]">{stat.value}</span>
            <span className="text-sm text-gray-400">{stat.unit}</span>
          </dd>
        </div>
      ))}
    </dl>
    <p className="mt-4 text-sm text-gray-500">
      内訳：講演 {APPEARANCES.lectures}回以上／企業研修 {APPEARANCES.training}回以上
    </p>
  </section>
);

const Strengths = () => (
  <section>
    <SectionTitle en="Strengths" ja="選ばれる3つの理由" />
    <div className="grid md:grid-cols-3 gap-px bg-white/10 rounded-3xl overflow-hidden border border-white/10">
      {profileData.strengths.map((item, index) => (
        <article key={item.title} className="bg-background p-8">
          <p className="font-mono text-5xl font-bold text-white/10 mb-6">{String(index + 1).padStart(2, '0')}</p>
          <h3 className="text-xl font-bold mb-3 text-accent">{item.title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{item.detail}</p>
        </article>
      ))}
    </div>
  </section>
);

const Careers = () => (
  <section>
    <SectionTitle en="Career" ja="主な経歴・実績" />
    <dl className="divide-y divide-white/10 border-y border-white/10">
      {profileData.careers.map((career) => (
        <div key={career.label} className="grid md:grid-cols-[1fr_2fr] gap-2 md:gap-8 py-6">
          <dt className="font-bold text-white">{career.label}</dt>
          <dd className="text-gray-400 leading-relaxed">{career.detail}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const Offerings = () => (
  <section>
    <SectionTitle en="Services" ja="ご依頼いただけること" />
    <div className="grid sm:grid-cols-2 gap-4">
      {profileData.offerings.map((item) => (
        <Link key={item.title} href={item.href} className="group p-6 rounded-2xl border border-white/10 bg-white/[0.02] hover:border-accent/60 transition-colors">
          <h3 className="font-bold mb-2 group-hover:text-accent transition-colors">{item.title} →</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{item.detail}</p>
        </Link>
      ))}
    </div>
  </section>
);

const Themes = () => (
  <section>
    <SectionTitle en="Themes" ja="講演・研修テーマ" />
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
      {profileData.themes.map((theme, index) => (
        <article key={theme.title} className="p-6 rounded-2xl border border-white/10 bg-white/[0.02]">
          <p className="font-mono text-xs text-accent mb-3">{String(index + 1).padStart(2, '0')}</p>
          <h3 className="font-bold mb-2">{theme.title}</h3>
          <p className="text-sm text-gray-400 leading-relaxed">{theme.detail}</p>
        </article>
      ))}
    </div>
    <p className="mt-6 text-sm text-gray-400">対象：{profileData.audiences.join('／')}</p>
  </section>
);

const Lectures = () => (
  <section>
    <SectionTitle en="Lectures" ja="講演実績一覧" />
    <p className="text-gray-400 mb-8">商工会議所・商工会を中心に、{lectureHighlight}（2021年〜）。</p>
    <div className="grid grid-cols-3 gap-3 mb-12">
      {profileData.photos.map((photo) => (
        <div key={photo.src} className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10">
          <Image src={photo.src} alt={photo.alt} fill sizes="(min-width: 1024px) 320px, 33vw" className="object-cover" />
        </div>
      ))}
    </div>
    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-10 gap-y-8">
      {lectureSummary.byPrefecture.map((group) => (
        <div key={group.prefecture}>
          <h3 className="text-sm font-bold text-accent border-b border-white/10 pb-2 mb-3">{group.prefecture}</h3>
          <ul className="space-y-1 text-sm text-gray-300">
            {group.organizations.map((org) => (
              <li key={org.name} className="flex justify-between gap-4">
                <span>{org.name}</span>
                {org.count > 1 && <span className="text-gray-500 font-mono">×{org.count}</span>}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  </section>
);

const TrainingClients = () => (
  <section>
    <SectionTitle en="Training" ja="企業研修の実績" />
    <ul className="flex flex-wrap gap-2">
      {TRAINING_CLIENTS.map((client) => (
        <li key={client} className="text-sm px-3 py-1.5 rounded-full border border-white/10 text-gray-300">{client}</li>
      ))}
    </ul>
  </section>
);

const Writing = () => (
  <section>
    <SectionTitle en="Books & Media" ja="著書・寄稿" />
    <ul className="space-y-10 mb-14">
      {BOOKS.map((book) => (
        <li key={book.title} className="grid grid-cols-[96px_1fr] md:grid-cols-[120px_1fr] gap-6 items-start">
          <Image src={book.image} alt={`『${book.title}』表紙`} width={120} height={170} className="w-full h-auto rounded-md border border-white/10" />
          <div>
            <h3 className="text-lg font-bold mb-2">『{book.title}』</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">{book.description}</p>
            <div className="flex gap-4 text-sm">
              {book.amazonUrl && <a href={book.amazonUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">Amazon ↗</a>}
              {book.rakutenUrl && <a href={book.rakutenUrl} target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">楽天ブックス ↗</a>}
            </div>
          </div>
        </li>
      ))}
    </ul>
    <dl className="divide-y divide-white/10 border-y border-white/10">
      {MEDIA.map((item) => (
        <div key={item.name} className="grid md:grid-cols-[1fr_2fr] gap-2 md:gap-8 py-5">
          <dt className="font-bold text-white text-sm">{item.name}</dt>
          <dd className="text-sm text-gray-400 leading-relaxed">{item.detail}</dd>
        </div>
      ))}
    </dl>
  </section>
);

const ContactCta = () => (
  <section className="text-center border border-accent/30 rounded-[2rem] p-10 md:p-16 bg-accent/[0.03]">
    <h2 className="text-2xl md:text-3xl font-bold mb-4">講演・研修・AI導入のご相談</h2>
    <p className="text-gray-400 mb-8">テーマ・対象・時間、導入したい業務に合わせて内容を組み立てます。お気軽にお問い合わせください。</p>
    <Link href="/#contact" className="inline-block px-8 py-4 rounded-full bg-accent text-black font-bold hover:shadow-[0_0_30px_rgba(0,240,255,0.5)] transition-shadow">
      講演・研修のご依頼・ご相談はこちら
    </Link>
  </section>
);

export const ProfilePage = () => (
  <div className="py-20 bg-background min-h-screen">
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: toJsonLdHtml(buildPersonJsonLd()) }} />
    <div className="container mx-auto px-4 max-w-5xl space-y-28">
      <Hero />
      <Stats />
      <Strengths />
      <Careers />
      <Offerings />
      <Themes />
      <Lectures />
      <TrainingClients />
      <Writing />
      <ContactCta />
    </div>
  </div>
);
