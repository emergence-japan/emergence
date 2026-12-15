export interface NewsItem {
  date: string;
  category: string;
  title: string;
  link?: string;
}

// Newest first. Dates use the YYYY.MM.DD format so they sort as strings.
export const newsData: NewsItem[] = [
  { date: '2026.12.09', category: 'training', title: '高岡市商工会（富山県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2026.11.20', category: 'training', title: '鶴来商工会（石川県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2026.10.07', category: 'training', title: '羽曳野市商工会（大阪府）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2026.09.09', category: 'training', title: '宝達志水町商工会（石川県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2026.08.13', category: 'Information', title: '代表の浜田陽介が、総務省「地域活性化起業人」として高知県室戸市役所に着任いたしました' },
  { date: '2026.07.23', category: 'training', title: '大阪商工会議所（大阪府）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2026.06.29', category: 'training', title: '有田川町商工会（和歌山県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2026.02.20', category: 'training', title: '湯浅町商工会（和歌山県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2026.01.31', category: 'training', title: '富山市南商工会（富山県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2025.12.05', category: 'training', title: '南三陸商工会（宮城県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2025.12.03', category: 'training', title: '岩出市商工会（和歌山県）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2025.10.20', category: 'training', title: '堺市商店会連合会（大阪府）にて、生成AIの活用をテーマとした講演を実施いたしました' },
  { date: '2025.10.08', category: 'Publication', title: '代表の浜田陽介が「すぐ動けない人のための思考を放つ100項」を上梓しました', link: 'https://amzn.to/3ZqjUIJ' },
];
