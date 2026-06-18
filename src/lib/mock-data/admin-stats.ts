export const mockAdminStats = {
  activeResidents: 720,
  activeUsers: 1248,
  infoAccuracy: 96,
  requestsHandled: 342,
  trends: {
    residents: 12,
    users: 28,
    accuracy: 4,
    requests: 18,
  },
  platformActivity: [
    { date: 'Th5 12', logins: 820, requests: 340 },
    { date: 'Th5 13', logins: 790, requests: 310 },
    { date: 'Th5 14', logins: 850, requests: 360 },
    { date: 'Th5 15', logins: 880, requests: 380 },
    { date: 'Th5 16', logins: 810, requests: 320 },
    { date: 'Th5 17', logins: 760, requests: 290 },
    { date: 'Th5 18', logins: 900, requests: 400 },
  ],
  topPartners: [
    { name: 'Đối tác y tế', count: 156 },
    { name: 'Trung tâm phục hồi', count: 98 },
    { name: 'Trung tâm cộng đồng', count: 74 },
    { name: 'Đơn vị vận chuyển', count: 62 },
  ],
  contentApproval: {
    total: 28,
    breakdown: [
      { label: 'Ghi chú chăm sóc', value: 12 },
      { label: 'Thông báo', value: 9 },
      { label: 'Tài liệu', value: 7 },
    ],
  },
  alerts: [
    {
      id: '1',
      level: 'High' as const,
      message: '3 yêu cầu khẩn cấp chưa được xử lý',
      time: '08:15',
    },
    {
      id: '2',
      level: 'Medium' as const,
      message: '12 tài khoản chưa xác minh email',
      time: '07:45',
    },
    {
      id: '3',
      level: 'Low' as const,
      message: 'Cập nhật hệ thống dự kiến lúc 22:00',
      time: '06:30',
    },
  ],
};

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  role: string;
  status: 'Active' | 'Locked';
  lastActive: string;
}

export const mockAdminUsers: AdminUser[] = [
  {
    id: '1',
    name: 'Nguyễn Văn Minh',
    email: 'minh.nguyen@email.com',
    role: 'Gia đình',
    status: 'Active',
    lastActive: '2025-05-20 09:30',
  },
  {
    id: '2',
    name: 'Bs. Trần Minh',
    email: 'bs.tran@yte.vn',
    role: 'Đối tác y tế',
    status: 'Active',
    lastActive: '2025-05-20 08:45',
  },
  {
    id: '3',
    name: 'Lê Thị Admin',
    email: 'admin@dienhong.vn',
    role: 'Quản trị',
    status: 'Active',
    lastActive: '2025-05-20 08:30',
  },
  {
    id: '4',
    name: 'Phạm Văn Locked',
    email: 'locked@email.com',
    role: 'Gia đình',
    status: 'Locked',
    lastActive: '2025-05-10 14:00',
  },
];

export interface AuditLogEntry {
  id: string;
  timestamp: string;
  user: string;
  action: string;
  resource: string;
}

export const mockAuditLog: AuditLogEntry[] = [
  {
    id: '1',
    timestamp: '2025-05-20 08:30:15',
    user: 'Lê Thị Admin',
    action: 'Phê duyệt nội dung',
    resource: 'Ghi chú chăm sóc #4521',
  },
  {
    id: '2',
    timestamp: '2025-05-20 08:15:42',
    user: 'Bs. Trần Minh',
    action: 'Cập nhật hồ sơ',
    resource: 'Hồ sơ sức khỏe - Phạm Văn Sơn',
  },
  {
    id: '3',
    timestamp: '2025-05-20 07:58:03',
    user: 'Nguyễn Văn Minh',
    action: 'Đặt lịch thăm',
    resource: 'Lịch thăm - Nguyễn Thị Lan',
  },
  {
    id: '4',
    timestamp: '2025-05-19 17:22:11',
    user: 'Lê Thị Admin',
    action: 'Khóa tài khoản',
    resource: 'Phạm Văn Locked',
  },
];

export interface ContentApprovalItem {
  id: string;
  type: string;
  title: string;
  submittedBy: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

export const mockContentApproval: ContentApprovalItem[] = [
  {
    id: '1',
    type: 'Ghi chú chăm sóc',
    title: 'Nhật ký ngày 20/5 - Nguyễn Thị Lan',
    submittedBy: 'Điều dưỡng Linh',
    date: '2025-05-20',
    status: 'Pending',
  },
  {
    id: '2',
    type: 'Thông báo',
    title: 'Lịch khám định kỳ tháng 6',
    submittedBy: 'Phòng y tế',
    date: '2025-05-19',
    status: 'Pending',
  },
  {
    id: '3',
    type: 'Tài liệu',
    title: 'Báo cáo phục hồi tháng 5',
    submittedBy: 'Trung tâm phục hồi',
    date: '2025-05-18',
    status: 'Pending',
  },
];

export const mockReportsData = {
  requestsByMonth: [
    { month: 'T1', count: 280 },
    { month: 'T2', count: 310 },
    { month: 'T3', count: 295 },
    { month: 'T4', count: 330 },
    { month: 'T5', count: 342 },
  ],
  responseTimes: [
    { category: 'Y tế', hours: 2.1 },
    { category: 'Phục hồi', hours: 4.5 },
    { category: 'Cộng đồng', hours: 6.2 },
    { category: 'Vận chuyển', hours: 1.8 },
  ],
};

export interface Referral {
  id: string;
  resident: string;
  service: string;
  date: string;
  status: 'Pending' | 'Approved' | 'Completed';
  notes: string;
}

export const mockReferrals: Referral[] = [
  {
    id: '1',
    resident: 'Phạm Văn Sơn',
    service: 'Chuyên khoa tim mạch',
    date: '2025-05-18',
    status: 'Approved',
    notes: 'Cần khám chuyên sâu về nhịp tim.',
  },
  {
    id: '2',
    resident: 'Trần Văn Hậu',
    service: 'Khám mắt định kỳ',
    date: '2025-05-19',
    status: 'Pending',
    notes: 'Cư dân phản ánh nhìn mờ.',
  },
];

export interface RehabProgress {
  residentId: string;
  name: string;
  mobilityScore: number;
  sessionsCompleted: number;
  sessionsTotal: number;
  notes: string;
}

export const mockRehabProgress: RehabProgress[] = [
  {
    residentId: '1',
    name: 'Nguyễn Thị Lan',
    mobilityScore: 75,
    sessionsCompleted: 12,
    sessionsTotal: 16,
    notes: 'Đi lại ổn định với hỗ trợ nhẹ.',
  },
  {
    residentId: '2',
    name: 'Trần Văn Hậu',
    mobilityScore: 60,
    sessionsCompleted: 8,
    sessionsTotal: 14,
    notes: 'Cần tiếp tục tập đi lại có hỗ trợ.',
  },
  {
    residentId: '4',
    name: 'Phạm Văn Sơn',
    mobilityScore: 40,
    sessionsCompleted: 5,
    sessionsTotal: 20,
    notes: 'Phục hồi chậm do tình trạng tim mạch.',
  },
];
