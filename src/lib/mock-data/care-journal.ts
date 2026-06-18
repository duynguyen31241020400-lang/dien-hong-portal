export interface CareJournalEntry {
  date: string;
  residentId: string;
  meals: string;
  medication: string;
  sleep: string;
  exercise: string;
  activities: string;
  notes: string;
  recordedBy: string;
  approved: boolean;
}

export const mockCareJournal: CareJournalEntry[] = [
  {
    date: '2025-05-20',
    residentId: '1',
    meals: '100% hoàn thành',
    medication: 'Đã uống đầy đủ',
    sleep: 'Tốt',
    exercise: 'Đi bộ nhẹ 15 phút',
    activities: '2 hoạt động',
    notes: 'Tinh thần tốt, ăn ngon, ngủ đủ giấc.',
    recordedBy: 'Điều dưỡng Linh',
    approved: true,
  },
  {
    date: '2025-05-19',
    residentId: '1',
    meals: '90% hoàn thành',
    medication: 'Đã uống đầy đủ',
    sleep: 'Tốt',
    exercise: 'Tập thở 10 phút',
    activities: '1 hoạt động',
    notes: 'Thích thú tham gia hát karaoke.',
    recordedBy: 'Điều dưỡng Mai',
    approved: true,
  },
  {
    date: '2025-05-18',
    residentId: '1',
    meals: '100% hoàn thành',
    medication: 'Đã uống đầy đủ',
    sleep: 'Bình thường',
    exercise: 'Đi bộ nhẹ 10 phút',
    activities: '2 hoạt động',
    notes: 'Gặp con trai qua video call.',
    recordedBy: 'Điều dưỡng Linh',
    approved: true,
  },
  {
    date: '2025-05-17',
    residentId: '1',
    meals: '85% hoàn thành',
    medication: 'Đã uống đầy đủ',
    sleep: 'Tốt',
    exercise: 'Không',
    activities: '1 hoạt động',
    notes: 'Nghỉ trong phòng do trời mưa.',
    recordedBy: 'Điều dưỡng Hoa',
    approved: true,
  },
  {
    date: '2025-05-16',
    residentId: '1',
    meals: '100% hoàn thành',
    medication: 'Đã uống đầy đủ',
    sleep: 'Tốt',
    exercise: 'Đi bộ nhẹ 20 phút',
    activities: '3 hoạt động',
    notes: 'Tham gia tích cực hoạt động cộng đồng.',
    recordedBy: 'Điều dưỡng Linh',
    approved: true,
  },
  {
    date: '2025-05-15',
    residentId: '1',
    meals: '95% hoàn thành',
    medication: 'Đã uống đầy đủ',
    sleep: 'Tốt',
    exercise: 'Tập thở 15 phút',
    activities: '2 hoạt động',
    notes: 'Được bác sĩ khám định kỳ, tình trạng ổn định.',
    recordedBy: 'Điều dưỡng Mai',
    approved: true,
  },
  {
    date: '2025-05-14',
    residentId: '1',
    meals: '100% hoàn thành',
    medication: 'Đã uống đầy đủ',
    sleep: 'Tốt',
    exercise: 'Đi bộ nhẹ 15 phút',
    activities: '1 hoạt động',
    notes: 'Ăn sáng ngon miệng, tinh thần vui vẻ.',
    recordedBy: 'Điều dưỡng Linh',
    approved: true,
  },
];
