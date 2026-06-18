export type TripStatus = 'Pending' | 'Approved' | 'Completed';

export interface Trip {
  id: string;
  time: string;
  pickup: string;
  destination: string;
  resident: string;
  status: TripStatus;
  mobilityNotes: string;
}

export const mockTrips: Trip[] = [
  {
    id: '1',
    time: '08:30',
    pickup: 'Diên Hồng - Phòng 201',
    destination: 'Bệnh viện Đa Khoa khu vực',
    resident: 'Phạm Văn Sơn',
    status: 'Approved',
    mobilityNotes: 'Cần xe lăn và nhân viên hỗ trợ lên xuống xe',
  },
  {
    id: '2',
    time: '10:00',
    pickup: 'Diên Hồng - Sân chính',
    destination: 'Trung tâm văn nghệ',
    resident: 'Nguyễn Thị Lan',
    status: 'Approved',
    mobilityNotes: 'Đi bộ ổn định, không cần hỗ trợ đặc biệt',
  },
  {
    id: '3',
    time: '14:30',
    pickup: 'Diên Hồng - Phòng 105',
    destination: 'Phòng khám mắt',
    resident: 'Trần Văn Hậu',
    status: 'Pending',
    mobilityNotes: 'Cần ghế có tay vịn khi di chuyển',
  },
  {
    id: '4',
    time: '16:00',
    pickup: 'Bệnh viện Đa Khoa khu vực',
    destination: 'Diên Hồng',
    resident: 'Phạm Văn Sơn',
    status: 'Pending',
    mobilityNotes: 'Cần xe lăn và nhân viên hỗ trợ',
  },
];

export interface Incident {
  id: string;
  date: string;
  tripId: string;
  description: string;
  severity: 'Low' | 'Medium' | 'High';
  status: 'Open' | 'Resolved';
}

export const mockIncidents: Incident[] = [
  {
    id: '1',
    date: '2025-05-15',
    tripId: '2',
    description: 'Xe đến muộn 15 phút do tắc đường.',
    severity: 'Low',
    status: 'Resolved',
  },
];
