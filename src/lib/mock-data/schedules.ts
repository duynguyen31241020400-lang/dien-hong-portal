export type ScheduleStatus = 'Pending' | 'Approved' | 'Completed';

export interface Visit {
  id: string;
  resident: string;
  residentId: string;
  date: string;
  time: string;
  status: ScheduleStatus;
  bookedBy: string;
}

export interface VideoCall {
  id: string;
  resident: string;
  residentId: string;
  date: string;
  time: string;
  status: ScheduleStatus;
  bookedBy: string;
}

export interface UpcomingEvent {
  id: string;
  title: string;
  date: string;
  time: string;
  type: 'visit' | 'activity' | 'medical';
}

export const mockVisits: Visit[] = [
  {
    id: '1',
    resident: 'Nguyễn Thị Lan',
    residentId: '1',
    date: '2025-05-20',
    time: '10:00',
    status: 'Approved',
    bookedBy: 'Nguyễn Văn Minh',
  },
  {
    id: '2',
    resident: 'Trần Văn Hậu',
    residentId: '2',
    date: '2025-05-21',
    time: '14:00',
    status: 'Pending',
    bookedBy: 'Trần Thị Mai',
  },
  {
    id: '3',
    resident: 'Nguyễn Thị Lan',
    residentId: '1',
    date: '2025-05-25',
    time: '09:00',
    status: 'Pending',
    bookedBy: 'Nguyễn Văn Minh',
  },
];

export const mockVideoCalls: VideoCall[] = [
  {
    id: '1',
    resident: 'Nguyễn Thị Lan',
    residentId: '1',
    date: '2025-05-22',
    time: '15:00',
    status: 'Approved',
    bookedBy: 'Nguyễn Văn Minh',
  },
  {
    id: '2',
    resident: 'Lê Thị Hồng',
    residentId: '3',
    date: '2025-05-23',
    time: '11:00',
    status: 'Pending',
    bookedBy: 'Lê Văn Đức',
  },
];

export const mockUpcomingEvents: UpcomingEvent[] = [
  {
    id: '1',
    title: 'Lịch thăm gia đình',
    date: '2025-05-20',
    time: '10:00',
    type: 'visit',
  },
  {
    id: '2',
    title: 'Hoạt động hát karaoke',
    date: '2025-05-21',
    time: '14:30',
    type: 'activity',
  },
  {
    id: '3',
    title: 'Khám định kỳ với bác sĩ',
    date: '2025-05-23',
    time: '09:00',
    type: 'medical',
  },
];

export interface TherapySession {
  id: string;
  time: string;
  resident: string;
  sessionType: string;
  status: ScheduleStatus;
}

export const mockTherapySessions: TherapySession[] = [
  {
    id: '1',
    time: '08:00',
    resident: 'Nguyễn Thị Lan',
    sessionType: 'Vật lý trị liệu chân',
    status: 'Approved',
  },
  {
    id: '2',
    time: '10:30',
    resident: 'Trần Văn Hậu',
    sessionType: 'Tập đi lại có hỗ trợ',
    status: 'Approved',
  },
  {
    id: '3',
    time: '14:00',
    resident: 'Phạm Văn Sơn',
    sessionType: 'Phục hồi vận động tay',
    status: 'Pending',
  },
];

export interface MedicalAppointment {
  id: string;
  time: string;
  resident: string;
  room: string;
  status: ScheduleStatus;
  type: string;
}

export const mockMedicalAppointments: MedicalAppointment[] = [
  {
    id: '1',
    time: '09:00',
    resident: 'Nguyễn Thị Lan',
    room: 'Phòng 201',
    status: 'Approved',
    type: 'Khám định kỳ',
  },
  {
    id: '2',
    time: '11:00',
    resident: 'Phạm Văn Sơn',
    room: 'Phòng 208',
    status: 'Pending',
    type: 'Theo dõi huyết áp',
  },
  {
    id: '3',
    time: '15:30',
    resident: 'Võ Thị Ngọc',
    room: 'Phòng 115',
    status: 'Pending',
    type: 'Tư vấn dinh dưỡng',
  },
];
