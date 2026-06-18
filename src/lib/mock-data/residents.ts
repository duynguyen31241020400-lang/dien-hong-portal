export type ResidentStatus = 'Stable' | 'Monitoring' | 'Critical';
export type SupportLevel = 'Cấp độ 1' | 'Cấp độ 2' | 'Cấp độ 3';

export interface Resident {
  id: string;
  name: string;
  age: number;
  room: string;
  status: ResidentStatus;
  supportLevel: SupportLevel;
  allergies: string[];
  photo: string;
  primaryContact: string;
}

export const mockResidents: Resident[] = [
  {
    id: '1',
    name: 'Nguyễn Thị Lan',
    age: 82,
    room: 'Phòng 201',
    status: 'Stable',
    supportLevel: 'Cấp độ 2',
    allergies: ['Penicillin'],
    photo: '/avatars/resident-1.jpg',
    primaryContact: 'Nguyễn Văn Minh (Con trai)',
  },
  {
    id: '2',
    name: 'Trần Văn Hậu',
    age: 78,
    room: 'Phòng 105',
    status: 'Monitoring',
    supportLevel: 'Cấp độ 2',
    allergies: ['Tôm sú'],
    photo: '/avatars/resident-2.jpg',
    primaryContact: 'Trần Thị Mai (Con gái)',
  },
  {
    id: '3',
    name: 'Lê Thị Hồng',
    age: 85,
    room: 'Phòng 312',
    status: 'Stable',
    supportLevel: 'Cấp độ 1',
    allergies: [],
    photo: '/avatars/resident-3.jpg',
    primaryContact: 'Lê Văn Đức (Con trai)',
  },
  {
    id: '4',
    name: 'Phạm Văn Sơn',
    age: 79,
    room: 'Phòng 208',
    status: 'Critical',
    supportLevel: 'Cấp độ 3',
    allergies: ['Aspirin'],
    photo: '/avatars/resident-4.jpg',
    primaryContact: 'Phạm Thị Lan (Vợ)',
  },
  {
    id: '5',
    name: 'Võ Thị Ngọc',
    age: 81,
    room: 'Phòng 115',
    status: 'Stable',
    supportLevel: 'Cấp độ 2',
    allergies: ['Sữa bò'],
    photo: '/avatars/resident-5.jpg',
    primaryContact: 'Võ Minh Tuấn (Cháu)',
  },
];

export function getResidentById(id: string): Resident | undefined {
  return mockResidents.find((r) => r.id === id);
}
