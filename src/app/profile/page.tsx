import { Metadata } from 'next';
import { ProfilePage } from './ProfilePage';
import { lectureHighlight, SITE_URL, TRAINING_CLIENTS } from '@/lib/profile';

export const metadata: Metadata = {
  title: '浜田陽介 プロフィール | 生成AI講師・AI導入支援 | Emergence-Japan LLC',
  description: `生成AI講師・AI導入支援の浜田陽介（エマージェンス・ジャパン代表）のプロフィール。商工会議所・商工会を中心に${lectureHighlight}。総務省「地域活性化起業人」（高知県室戸市）、東京大学研究室のAIツール開発、企業研修${TRAINING_CLIENTS.length}社の実績。講演・研修・AI導入のご相談はこちら。`,
  alternates: { canonical: `${SITE_URL}/profile` },
};

export default function Page() {
  return <ProfilePage />;
}
