import { worksData } from './works';
import { services } from './services';
import { lectureSessionsRounded } from './lectures';

const trainingWork = worksData.find((work) => work.category === 'Training');

export const TRAINING_CLIENTS: readonly string[] = trainingWork?.client ?? [];

// Appearance counts confirmed by the lecturer, shown as "N回以上".
export const APPEARANCES = {
  total: 150,
  training: 100,
  lectures: lectureSessionsRounded,
} as const;

export const BOOKS = services.publishing.books;
export const MEDIA = services.publishing.media;

export const SITE_URL = 'https://www.emergence-japan.com';

export const profileData = {
  name: '浜田 陽介',
  nameKana: 'はまだ ようすけ',
  nameEn: 'Yosuke Hamada',
  image: '/bootcamp/hamada2.jpg',
  catchphrase: 'AIを「教える」だけでなく、現場で「動く」まで。',
  lead: '全国の商工会議所・商工会で登壇する講師であり、自治体・研究機関・福祉現場へのAI導入やシステム開発を自ら手がける実務家です。教育工学にもとづく研修設計と、自分の頭で考えるための「思考の型」で、学んだその日から使えるAI活用を届けます。',
  roles: [
    'エマージェンス・ジャパン合同会社 代表社員（2017年設立）',
    '総務省「地域活性化起業人」（高知県室戸市、2026年8月着任）',
    '生成AIパスポート認定者',
  ],
  strengths: [
    {
      title: '自分で作れる講師',
      detail: '研究機関向けのカスタムAIツール、福祉現場の業務を自動化するアプリ、自社運営のLMSまで自ら開発。机上の空論ではなく、実際に動かした経験から語ります。',
    },
    {
      title: '「身につく」研修設計',
      detail: '教育工学（インストラクショナルデザイン）にもとづき、知識の習得で終わらせず「現場で使える」をゴールに研修を設計します。',
    },
    {
      title: '考える力まで鍛える',
      detail: '思考法の著書2冊と雑誌寄稿の実績。AIに振り回されず、自分の頭で考えて使いこなす力を伝えます。',
    },
  ],
  careers: [
    {
      label: '高知県室戸市役所',
      detail: '総務省「地域活性化起業人」として着任。職員研修、AI利用ルール・ガイドラインの策定、業務へのAI導入を支援。',
    },
    {
      label: '東京大学 大学院情報学環 藤本研究室',
      detail: '生成AIを活用した研究データの分析サポートと、研究プロセスを効率化するカスタムAIツールの構築を担当。',
    },
    {
      label: 'なないろサーカス団（就労継続支援B型）',
      detail: '日報作成や利用者の体調管理をAIで自動化・可視化する専用アプリを開発。',
    },
    {
      label: '自社サービスの開発・運営',
      detail: '教育工学にもとづく介護施設向けラーニングマネジメントシステム（LMS）、サーフィン波予報アプリを企画・開発・運営。',
    },
    {
      label: '大阪デザイン＆テクノロジー専門学校',
      detail: 'AI講師として、実務で使えるAI技術の講義を担当。',
    },
    {
      label: '企業研修',
      detail: `株式会社スズキ、岩谷産業株式会社をはじめ、${TRAINING_CLIENTS.length}の企業・団体でAI活用を中心とした社員研修を実施。`,
    },
  ],
  offerings: [
    { title: '講演・セミナー', detail: '商工会議所・商工会、業界団体、労働組合などでの講演。', href: '/services/training' },
    { title: '企業・自治体研修', detail: '生成AI活用、ロジカルシンキング、マネジメントなどの研修プログラム。', href: '/services/training' },
    { title: 'AI導入・推進体制づくり', detail: '利用ルールの策定から、社内でAIを自走させるチームづくりまで。', href: '/services/dx' },
    { title: 'AIシステム開発', detail: '現場の課題に合わせたカスタムAIツール・アプリの開発。', href: '/services/ai' },
  ],
  themes: [
    { title: '生成AI（ChatGPT）の業務活用', detail: '明日から使える具体的な活用法を、実演を交えて解説。' },
    { title: '販促アイデアの発想法', detail: '中小企業がすぐに実践できる販促の考え方と事例。' },
    { title: '自社分析と戦略立案（SWOT分析）', detail: '自社の強みを言語化し、打ち手につなげる方法。' },
    { title: '事業課題を解決する思考力', detail: '課題を分解し、自分の頭で答えを出すための思考の型。' },
    { title: 'CX・UXの考え方', detail: '顧客体験から商品・サービスを見直す視点。' },
    { title: '人材育成・社会人基礎力', detail: '「冴えない社員の育て方」「自分の頭で考えられる社会人になるコツ」など。' },
  ],
  audiences: ['経営者・会員向けセミナー', '青年部・婦人会', '経営指導員・職員研修', '労働組合・業界団体', '自治体職員研修'],
  photos: [
    { src: '/works/training1_new.jpg', alt: '少人数グループで生成AIを実習するワークショップの様子' },
    { src: '/works/kougi.jpg', alt: '大人数の受講者が参加するセミナー会場の様子' },
    { src: '/works/IMG_7537.jpg', alt: '研修会場で講義を受ける受講者の様子' },
  ],
} as const;

export { lectureHighlight } from './lectures';
