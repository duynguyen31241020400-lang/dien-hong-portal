export interface Activity {
  id: string;
  title: string;
  description: string;
  date: string;
  time: string;
  location: string;
  participants: number;
  image: string;
}

export const mockActivities: Activity[] = [
  {
    id: '1',
    title: 'Hát karaoke cộng đồng',
    description: 'Buổi hát giao lưu với bài hát quen thuộc và trò chơi âm nhạc nhẹ.',
    date: '2025-05-21',
    time: '14:00',
    location: 'Phòng sinh hoạt chung',
    participants: 18,
    image: '/activities/activity-1.jpg',
  },
  {
    id: '2',
    title: 'Tập thể dục buổi sáng',
    description: 'Bài tập nhẹ nhàng phù hợp người cao tuổi, có hướng dẫn viên.',
    date: '2025-05-22',
    time: '07:30',
    location: 'Sân vườn',
    participants: 24,
    image: '/activities/activity-2.jpg',
  },
  {
    id: '3',
    title: 'Lớp vẽ tranh thủy màu',
    description: 'Sáng tạo và thư giãn qua nghệ thuật, vật liệu được cung cấp sẵn.',
    date: '2025-05-23',
    time: '10:00',
    location: 'Phòng nghệ thuật',
    participants: 12,
    image: '/activities/activity-3.jpg',
  },
  {
    id: '4',
    title: 'Xem phim tại phòng chiếu',
    description: 'Chiếu phim lịch sử và phim Việt Nam kinh điển.',
    date: '2025-05-24',
    time: '15:00',
    location: 'Phòng chiếu phim',
    participants: 20,
    image: '/activities/activity-4.jpg',
  },
];

export interface CommunityActivity {
  id: string;
  day: string;
  title: string;
  time: string;
  participants: string[];
  supportNeeds: string;
}

export const mockCommunityActivities: CommunityActivity[] = [
  {
    id: '1',
    day: 'Thứ 2',
    title: 'Tập thể dục nhóm',
    time: '07:30',
    participants: ['Nguyễn Thị Lan', 'Võ Thị Ngọc', 'Lê Thị Hồng'],
    supportNeeds: 'Hỗ trợ di chuyển nhẹ',
  },
  {
    id: '2',
    day: 'Thứ 4',
    title: 'Giao lưu văn nghệ',
    time: '14:00',
    participants: ['Trần Văn Hậu', 'Phạm Văn Sơn'],
    supportNeeds: 'Cần ghế có tay vịn',
  },
  {
    id: '3',
    day: 'Thứ 6',
    title: 'Lớp làm vườn',
    time: '09:00',
    participants: ['Nguyễn Thị Lan', 'Võ Thị Ngọc'],
    supportNeeds: 'Không',
  },
];

export interface FeedbackItem {
  id: string;
  resident: string;
  rating: number;
  comment: string;
  date: string;
}

export const mockFeedback: FeedbackItem[] = [
  {
    id: '1',
    resident: 'Nguyễn Thị Lan',
    rating: 5,
    comment: 'Rất thích hoạt động hát karaoke, mong có thêm buổi như vậy.',
    date: '2025-05-19',
  },
  {
    id: '2',
    resident: 'Trần Văn Hậu',
    rating: 4,
    comment: 'Buổi tập thể dục tốt nhưng cần thêm ghế nghỉ.',
    date: '2025-05-17',
  },
];
