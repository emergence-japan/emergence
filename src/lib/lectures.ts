export interface LectureRecord {
  organization: string;
  prefecture: string;
}

export interface OrganizationCount {
  name: string;
  count: number;
}

export interface PrefectureGroup {
  prefecture: string;
  organizations: OrganizationCount[];
}

export interface LectureSummary {
  totalSessions: number;
  organizationCount: number;
  prefectureCount: number;
  byPrefecture: PrefectureGroup[];
}

// JIS X 0401 order (north to south).
const PREFECTURE_ORDER = [
  '北海道', '青森県', '岩手県', '宮城県', '秋田県', '山形県', '福島県',
  '茨城県', '栃木県', '群馬県', '埼玉県', '千葉県', '東京都', '神奈川県',
  '新潟県', '富山県', '石川県', '福井県', '山梨県', '長野県', '岐阜県',
  '静岡県', '愛知県', '三重県', '滋賀県', '京都府', '大阪府', '兵庫県',
  '奈良県', '和歌山県', '鳥取県', '島根県', '岡山県', '広島県', '山口県',
  '徳島県', '香川県', '愛媛県', '高知県', '福岡県', '佐賀県', '長崎県',
  '熊本県', '大分県', '宮崎県', '鹿児島県', '沖縄県',
];

// One entry per lecture session, oldest first.
export const lectureRecords: LectureRecord[] = [
  { organization: '新潟商工会議所', prefecture: '新潟県' },
  { organization: '大分商工会議所', prefecture: '大分県' },
  { organization: '西条商工会議所', prefecture: '愛媛県' },
  { organization: '佐世保商工会議所', prefecture: '長崎県' },
  { organization: '富士商工会議所', prefecture: '静岡県' },
  { organization: '田川商工会議所', prefecture: '福岡県' },
  { organization: '飯塚商工会議所', prefecture: '福岡県' },
  { organization: '苅田商工会議所', prefecture: '福岡県' },
  { organization: '行橋商工会議所', prefecture: '福岡県' },
  { organization: '中間商工会議所', prefecture: '福岡県' },
  { organization: '北九州商工会議所', prefecture: '福岡県' },
  { organization: '愛知スズキ労働組合', prefecture: '愛知県' },
  { organization: '富山八尾山田商工会', prefecture: '富山県' },
  { organization: '舞鶴商工会議所', prefecture: '京都府' },
  { organization: '日本木材青壮年団体連合会', prefecture: '奈良県' },
  { organization: '三重県商工会青年部連合会', prefecture: '三重県' },
  { organization: '金沢商工会議所', prefecture: '石川県' },
  { organization: '明日香村商工会', prefecture: '奈良県' },
  { organization: '下館商工会議所', prefecture: '茨城県' },
  { organization: '明日香村商工会', prefecture: '奈良県' },
  { organization: '南島原商工会', prefecture: '長崎県' },
  { organization: '尾張旭市商工会', prefecture: '愛知県' },
  { organization: '上市町商工会', prefecture: '富山県' },
  { organization: '富山市北商工会', prefecture: '富山県' },
  { organization: '東広島商工会議所', prefecture: '広島県' },
  { organization: '南島原商工会', prefecture: '長崎県' },
  { organization: '大阪府商工会連合会', prefecture: '大阪府' },
  { organization: '小矢部商工会', prefecture: '富山県' },
  { organization: '湯浅町商工会', prefecture: '和歌山県' },
  { organization: '高島市商工会', prefecture: '滋賀県' },
  { organization: '大阪府商工会連合会', prefecture: '大阪府' },
  { organization: '鹿児島商工会議所', prefecture: '鹿児島県' },
  { organization: '高島市商工会', prefecture: '滋賀県' },
  { organization: '堺商工会議所', prefecture: '大阪府' },
  { organization: '中能登町商工会', prefecture: '石川県' },
  { organization: '堺商工会議所', prefecture: '大阪府' },
  { organization: '対馬商工会', prefecture: '長崎県' },
  { organization: '松原商工会議所', prefecture: '大阪府' },
  { organization: '高島市商工会', prefecture: '滋賀県' },
  { organization: '高島市商工会', prefecture: '滋賀県' }, // double-header: two sessions in one day
  { organization: '立山舟橋商工会', prefecture: '富山県' },
  { organization: '大阪府商工会連合会', prefecture: '大阪府' },
  { organization: '有田川町商工会', prefecture: '和歌山県' },
  { organization: '宝達志水町商工会', prefecture: '石川県' },
  { organization: '大阪商工会議所', prefecture: '大阪府' },
  { organization: '岩出市商工会', prefecture: '和歌山県' },
  { organization: '富山市南商工会', prefecture: '富山県' },
  { organization: '堺市商店会連合会', prefecture: '大阪府' },
  { organization: '岩出市商工会', prefecture: '和歌山県' },
  { organization: '南三陸商工会', prefecture: '宮城県' },
  { organization: '湯浅町商工会', prefecture: '和歌山県' },
  { organization: '富山市南商工会', prefecture: '富山県' },
  { organization: '湯浅町商工会', prefecture: '和歌山県' },
  { organization: '有田川町商工会', prefecture: '和歌山県' },
  { organization: '大阪商工会議所', prefecture: '大阪府' },
  { organization: '宝達志水町商工会', prefecture: '石川県' },
  { organization: '羽曳野市商工会', prefecture: '大阪府' },
  { organization: '鶴来商工会', prefecture: '石川県' },
  { organization: '高岡市商工会', prefecture: '富山県' },
  { organization: '室戸市役所', prefecture: '高知県' },
  { organization: '室戸市役所', prefecture: '高知県' },
  { organization: '室戸市役所', prefecture: '高知県' },
];

const prefectureRank = (prefecture: string): number => {
  const index = PREFECTURE_ORDER.indexOf(prefecture);
  return index === -1 ? PREFECTURE_ORDER.length : index;
};

export const summarizeLectures = (records: readonly LectureRecord[]): LectureSummary => {
  const counts = records.reduce<Map<string, Map<string, number>>>((acc, { organization, prefecture }) => {
    const orgs = acc.get(prefecture) ?? new Map<string, number>();
    return new Map(acc).set(prefecture, new Map(orgs).set(organization, (orgs.get(organization) ?? 0) + 1));
  }, new Map());

  const byPrefecture = [...counts.entries()]
    .sort(([a], [b]) => prefectureRank(a) - prefectureRank(b))
    .map(([prefecture, orgs]) => ({
      prefecture,
      organizations: [...orgs.entries()].map(([name, count]) => ({ name, count })),
    }));

  return {
    totalSessions: records.length,
    organizationCount: byPrefecture.reduce((sum, g) => sum + g.organizations.length, 0),
    prefectureCount: byPrefecture.length,
    byPrefecture,
  };
};

export const lectureSummary = summarizeLectures(lectureRecords);

// Shown rounded down to the nearest 10 (e.g. 62 -> "60回以上").
export const lectureSessionsRounded = Math.floor(lectureSummary.totalSessions / 10) * 10;

export const lectureHighlight = `全国${lectureSummary.prefectureCount}都府県・${lectureSummary.organizationCount}団体で${lectureSessionsRounded}回以上登壇`;
