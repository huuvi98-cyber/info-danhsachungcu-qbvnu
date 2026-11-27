export type Position = 'Tiền đạo' | 'Tiền vệ' | 'Hậu vệ' | 'Thủ môn';

export type Club = 'TPHCM I' | 'Hà Nội I' | 'Thái Nguyên T&T';

export type AchievementTier = 'individual' | 'champion' | 'podium' | 'continental';

export interface AchievementItem {
  text: string;
  tier: AchievementTier;
}

export interface Nominee {
  id: number;
  orderLabel: string;
  name: string;
  shortInitials: string;
  photo: string;
  photoScaleClass?: string;
  birthYear: number;
  position: Position;
  positionCode: string;
  club: Club;
  achievements: AchievementItem[];
  individualHonors: string[];
  hasDoubleDomesticTitle: boolean;
}

export const NOMINEES: Nominee[] = [
  {
    id: 1,
    orderLabel: '01',
    name: 'Ngọc Minh Chuyên',
    shortInitials: 'MC',
    photo: '/assets/aistudio/1-Ngoc_Minh_Chuyen_5511d1a8.png',
    birthYear: 2004,
    position: 'Tiền đạo',
    positionCode: 'TĐ',
    club: 'Thái Nguyên T&T',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Á quân Giải nữ VĐQG 2026', tier: 'podium' },
      { text: 'Hạng 3 Cúp quốc gia 2026', tier: 'podium' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: false,
  },
  {
    id: 2,
    orderLabel: '02',
    name: 'Vũ Thị Hoa',
    shortInitials: 'TH',
    photo: '/assets/aistudio/2-Vu_Thi_Hoa_cda171b9.png',
    birthYear: 2003,
    position: 'Tiền đạo',
    positionCode: 'TĐ',
    club: 'Hà Nội I',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Hạng 3 Giải nữ VĐQG 2026', tier: 'podium' },
      { text: 'Hạng Nhì Cúp quốc gia 2026', tier: 'podium' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: false,
  },
  {
    id: 3,
    orderLabel: '03',
    name: 'Cù Thị Huỳnh Như',
    shortInitials: 'HN',
    photo: '/assets/aistudio/3-Cu_Huynh_Nhu_6f315839.png',
    birthYear: 2000,
    position: 'Hậu vệ',
    positionCode: 'HV',
    club: 'TPHCM I',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Tứ kết Cúp các CLB châu Á 2025-2026', tier: 'continental' },
      { text: 'Vô địch Giải nữ VĐQG 2026', tier: 'champion' },
      { text: 'Vô địch Cúp quốc gia 2026', tier: 'champion' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: true,
  },
  {
    id: 4,
    orderLabel: '04',
    name: 'Huỳnh Như',
    shortInitials: 'HN',
    photo: '/assets/aistudio/4-Huynh_Nhu_03603f24.png',
    birthYear: 1991,
    position: 'Tiền đạo',
    positionCode: 'TĐ',
    club: 'TPHCM I',
    achievements: [
      { text: 'Tứ kết Cúp các CLB châu Á 2025-2026', tier: 'continental' },
      { text: 'Vô địch Giải nữ VĐQG 2026', tier: 'champion' },
      { text: 'Vô địch Cúp quốc gia 2026', tier: 'champion' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: true,
  },
  {
    id: 5,
    orderLabel: '05',
    name: 'Ngân Thị Vạn Sự',
    shortInitials: 'VS',
    photo: '/assets/aistudio/5_Ngan_Thi_Van_Su_033877c7.png',
    photoScaleClass: 'origin-bottom scale-[1.18] group-hover:scale-[1.23]',
    birthYear: 2001,
    position: 'Tiền vệ',
    positionCode: 'TV',
    club: 'Hà Nội I',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Hạng 3 Giải nữ VĐQG 2026', tier: 'podium' },
      { text: 'Hạng Nhì Cúp quốc gia 2026', tier: 'podium' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: false,
  },
  {
    id: 6,
    orderLabel: '06',
    name: 'Trần Thị Kim Thanh',
    shortInitials: 'KT',
    photo: '/assets/aistudio/6-Tran_Thi_Kim_Thanh_b7180427.png',
    birthYear: 1993,
    position: 'Thủ môn',
    positionCode: 'TM',
    club: 'TPHCM I',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Tứ kết Cúp các CLB châu Á 2025-2026', tier: 'continental' },
      { text: 'Vô địch Giải nữ VĐQG 2026', tier: 'champion' },
      { text: 'Thủ môn xuất sắc nhất Giải nữ VĐQG 2026', tier: 'individual' },
      { text: 'Vô địch Cúp quốc gia 2026', tier: 'champion' },
      { text: 'Thủ môn xuất sắc nhất Cúp quốc gia 2026', tier: 'individual' },
    ],
    individualHonors: [
      'Thủ môn xuất sắc nhất Giải nữ VĐQG 2026',
      'Thủ môn xuất sắc nhất Cúp quốc gia 2026',
    ],
    hasDoubleDomesticTitle: true,
  },
  {
    id: 7,
    orderLabel: '07',
    name: 'Thái Thị Thảo',
    shortInitials: 'TT',
    photo: '/assets/aistudio/7-Thai_Thi_Thao_82947b8e.png',
    birthYear: 1995,
    position: 'Tiền vệ',
    positionCode: 'TV',
    club: 'Hà Nội I',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Hạng 3 Giải nữ VĐQG 2026', tier: 'podium' },
      { text: 'Hạng Nhì Cúp quốc gia 2026', tier: 'podium' },
      { text: 'Cầu thủ xuất sắc nhất Cúp quốc gia 2026', tier: 'individual' },
    ],
    individualHonors: ['Cầu thủ xuất sắc nhất Cúp quốc gia 2026'],
    hasDoubleDomesticTitle: false,
  },
  {
    id: 8,
    orderLabel: '08',
    name: 'Nguyễn Thị Bích Thùy',
    shortInitials: 'BT',
    photo: '/assets/aistudio/8-Nguyen_Thi_Bich_Thuy_bb150a3d.png',
    birthYear: 1994,
    position: 'Tiền vệ',
    positionCode: 'TV',
    club: 'Thái Nguyên T&T',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Á quân Giải nữ VĐQG 2026', tier: 'podium' },
      { text: 'Vua phá lưới Giải nữ VĐQG 2026', tier: 'individual' },
      { text: 'Hạng 3 Cúp quốc gia 2026', tier: 'podium' },
    ],
    individualHonors: ['Vua phá lưới Giải nữ VĐQG 2026'],
    hasDoubleDomesticTitle: false,
  },
  {
    id: 9,
    orderLabel: '09',
    name: 'Phan Thị Trang',
    shortInitials: 'PT',
    photo: '/assets/aistudio/9-Phan_Thi_Trang_27296a2c.png',
    birthYear: 1995,
    position: 'Tiền vệ',
    positionCode: 'TV',
    club: 'TPHCM I',
    achievements: [
      { text: 'Tứ kết Cúp các CLB châu Á 2025-2026', tier: 'continental' },
      { text: 'Vô địch Giải nữ VĐQG 2026', tier: 'champion' },
      { text: 'Vô địch Cúp quốc gia 2026', tier: 'champion' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: true,
  },
  {
    id: 10,
    orderLabel: '10',
    name: 'Dương Thị Vân',
    shortInitials: 'TV',
    photo: '/assets/aistudio/10_-_Duong_Thi_Van_b6e15fa9.png',
    birthYear: 1994,
    position: 'Tiền vệ',
    positionCode: 'TV',
    club: 'Thái Nguyên T&T',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Á quân Giải nữ VĐQG 2026', tier: 'podium' },
      { text: 'Hạng 3 Cúp quốc gia 2026', tier: 'podium' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: false,
  },
  {
    id: 11,
    orderLabel: '11',
    name: 'Trần Thị Thu Xuân',
    shortInitials: 'TX',
    photo: '/assets/aistudio/11-Tran_Th__Thu_Xuan_362afe71.png',
    photoScaleClass: 'origin-bottom scale-[1.2] group-hover:scale-[1.25]',
    birthYear: 2002,
    position: 'Tiền vệ',
    positionCode: 'TV',
    club: 'TPHCM I',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Tứ kết Cúp các CLB châu Á 2025-2026', tier: 'continental' },
      { text: 'Vô địch Giải nữ VĐQG 2026', tier: 'champion' },
      { text: 'Cầu thủ xuất sắc nhất Giải nữ VĐQG 2026', tier: 'individual' },
      { text: 'Vô địch Cúp quốc gia 2026', tier: 'champion' },
    ],
    individualHonors: ['Cầu thủ xuất sắc nhất Giải nữ VĐQG 2026'],
    hasDoubleDomesticTitle: true,
  },
  {
    id: 12,
    orderLabel: '12',
    name: 'Phạm Hải Yến',
    shortInitials: 'HY',
    photo: '/assets/aistudio/12-Pham_Hai_Yen_b0e40efe.png',
    birthYear: 1994,
    position: 'Tiền đạo',
    positionCode: 'TĐ',
    club: 'Hà Nội I',
    achievements: [
      { text: 'Tứ kết ASIAD 2026', tier: 'continental' },
      { text: 'Hạng 3 Giải nữ VĐQG 2026', tier: 'podium' },
      { text: 'Hạng Nhì Cúp quốc gia 2026', tier: 'podium' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: false,
  },
  {
    id: 13,
    orderLabel: '13',
    name: "K'Thủa",
    shortInitials: 'KT',
    photo: '/assets/aistudio/13-KThua_9f4ecc5d.png',
    birthYear: 2003,
    position: 'Tiền vệ',
    positionCode: 'TV',
    club: 'TPHCM I',
    achievements: [
      { text: 'Tứ kết Cúp các CLB châu Á 2025-2026', tier: 'continental' },
      { text: 'Vô địch Giải nữ VĐQG 2026', tier: 'champion' },
      { text: 'Vô địch Cúp quốc gia 2026', tier: 'champion' },
    ],
    individualHonors: [],
    hasDoubleDomesticTitle: true,
  },
];

export const CLUBS: Club[] = ['TPHCM I', 'Hà Nội I', 'Thái Nguyên T&T'];

export const POSITIONS: Position[] = ['Tiền đạo', 'Tiền vệ', 'Hậu vệ', 'Thủ môn'];

export const CLUB_SUMMARIES: Record<
  Club,
  { highlight: string; count: number; players: string[] }
> = {
  'TPHCM I': {
    highlight: 'Cú đúp Vô địch Giải nữ VĐQG & Cúp quốc gia 2026 · Tứ kết Cúp các CLB châu Á',
    count: NOMINEES.filter((n) => n.club === 'TPHCM I').length,
    players: NOMINEES.filter((n) => n.club === 'TPHCM I').map((n) => n.name),
  },
  'Hà Nội I': {
    highlight: 'Hạng Nhì Cúp quốc gia 2026 · Hạng 3 Giải nữ VĐQG 2026',
    count: NOMINEES.filter((n) => n.club === 'Hà Nội I').length,
    players: NOMINEES.filter((n) => n.club === 'Hà Nội I').map((n) => n.name),
  },
  'Thái Nguyên T&T': {
    highlight: 'Á quân Giải nữ VĐQG 2026 · Hạng 3 Cúp quốc gia 2026',
    count: NOMINEES.filter((n) => n.club === 'Thái Nguyên T&T').length,
    players: NOMINEES.filter((n) => n.club === 'Thái Nguyên T&T').map((n) => n.name),
  },
};
