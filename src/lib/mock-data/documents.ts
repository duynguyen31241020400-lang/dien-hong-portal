export interface Document {
  id: string;
  name: string;
  type: string;
  date: string;
  size: string;
  residentId?: string;
}

export const mockDocuments: Document[] = [
  {
    id: '1',
    name: 'Hồ sơ sức khỏe - Nguyễn Thị Lan',
    type: 'PDF',
    date: '2025-05-15',
    size: '2.4 MB',
    residentId: '1',
  },
  {
    id: '2',
    name: 'Kế hoạch chăm sóc tháng 5',
    type: 'PDF',
    date: '2025-05-01',
    size: '1.1 MB',
    residentId: '1',
  },
  {
    id: '3',
    name: 'Đơn thuốc cập nhật',
    type: 'PDF',
    date: '2025-05-18',
    size: '856 KB',
    residentId: '1',
  },
  {
    id: '4',
    name: 'Báo cáo phục hồi chức năng',
    type: 'PDF',
    date: '2025-05-10',
    size: '1.8 MB',
    residentId: '2',
  },
  {
    id: '5',
    name: 'Giấy chuyển tuyến y tế',
    type: 'PDF',
    date: '2025-05-12',
    size: '640 KB',
    residentId: '4',
  },
];

export interface Message {
  id: string;
  from: string;
  subject: string;
  preview: string;
  date: string;
  read: boolean;
}

export const mockMessages: Message[] = [
  {
    id: '1',
    from: 'Điều dưỡng Linh',
    subject: 'Cập nhật tình trạng hôm nay',
    preview: 'Bà Lan ăn uống tốt và tham gia hoạt động sáng.',
    date: '2025-05-20',
    read: false,
  },
  {
    id: '2',
    from: 'Bs. Minh',
    subject: 'Kết quả khám định kỳ',
    preview: 'Tình trạng ổn định, tiếp tục theo dõi huyết áp.',
    date: '2025-05-19',
    read: true,
  },
  {
    id: '3',
    from: 'Phòng cộng đồng',
    subject: 'Lịch hoạt động tuần tới',
    preview: 'Mời gia đình xem lịch hoạt động và đăng ký tham gia.',
    date: '2025-05-18',
    read: true,
  },
];
