export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  priority: 'normal' | 'important';
}

export const mockAnnouncements: Announcement[] = [
  {
    id: '1',
    title: 'Lịch khám định kỳ tháng 5',
    content: 'Cư dân sẽ được khám định kỳ từ ngày 20 đến 25/5. Gia đình vui lòng đặt lịch thăm nếu cần.',
    date: '2025-05-15',
    priority: 'important',
  },
  {
    id: '2',
    title: 'Hoạt động ngày Hội người cao tuổi',
    content: 'Chương trình văn nghệ và giao lưu vào 14:00 ngày 21/5 tại phòng sinh hoạt chung.',
    date: '2025-05-14',
    priority: 'normal',
  },
  {
    id: '3',
    title: 'Cập nhật quy định thăm cư dân',
    content: 'Giờ thăm cư dân: 8:00 - 17:00 hàng ngày. Vui lòng đăng ký trước qua portal.',
    date: '2025-05-10',
    priority: 'normal',
  },
];

export const mockNews = [
  {
    id: '1',
    title: 'Diên Hồng mở rộng khu vực phục hồi chức năng',
    excerpt: 'Khu vực mới với thiết bị hiện đại giúp cư dân tập luyện an toàn và hiệu quả hơn.',
    date: '2025-05-18',
    image: '/news/news-1.jpg',
  },
  {
    id: '2',
    title: 'Unified Portal chính thức triển khai thử nghiệm',
    excerpt: 'Gia đình và đối tác có thể truy cập thông tin chăm sóc qua một nền tảng duy nhất.',
    date: '2025-05-12',
    image: '/news/news-2.jpg',
  },
  {
    id: '3',
    title: 'Chương trình âm nhạc trị liệu cho cư dân',
    excerpt: 'Hoạt động âm nhạc hàng tuần giúp cải thiện tinh thần và kết nối cộng đồng.',
    date: '2025-05-08',
    image: '/news/news-3.jpg',
  },
  {
    id: '4',
    title: 'Đào tạo đội ngũ điều dưỡng cập nhật kỹ thuật mới',
    excerpt: '100% nhân viên chăm sóc đã hoàn thành khóa đào tạo kỹ năng giao tiếp với người cao tuổi.',
    date: '2025-05-05',
    image: '/news/news-4.jpg',
  },
  {
    id: '5',
    title: 'Hợp tác với Bệnh viện Đa Khoa khu vực',
    excerpt: 'Tăng cường phối hợp y tế khẩn cấp và chuyển tuyến cho cư dân cần hỗ trợ đặc biệt.',
    date: '2025-04-28',
    image: '/news/news-5.jpg',
  },
  {
    id: '6',
    title: 'Ngày hội sức khỏe cộng đồng 2025',
    excerpt: 'Sự kiện miễn phí với khám sức khỏe cơ bản và tư vấn dinh dưỡng cho người cao tuổi.',
    date: '2025-04-20',
    image: '/news/news-6.jpg',
  },
];
