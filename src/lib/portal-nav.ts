import {
  Activity,
  Bell,
  BookOpen,
  Calendar,
  ClipboardList,
  FileText,
  LayoutDashboard,
  MessageSquare,
  Stethoscope,
  Truck,
  User,
  Users,
  Video,
  Heart,
  BarChart3,
  Shield,
  FileCheck,
} from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

export type PortalRole =
  | 'family'
  | 'medical'
  | 'rehab'
  | 'community'
  | 'transport'
  | 'admin';

export interface NavItem {
  href: string;
  labelVi: string;
  labelEn: string;
  icon: LucideIcon;
}

export const portalNavConfig: Record<PortalRole, NavItem[]> = {
  family: [
    { href: '/family', labelVi: 'Tổng quan', labelEn: 'Dashboard', icon: LayoutDashboard },
    { href: '/family/resident', labelVi: 'Cư dân', labelEn: 'Resident', icon: User },
    { href: '/family/care-journal', labelVi: 'Nhật ký chăm sóc', labelEn: 'Care journal', icon: BookOpen },
    { href: '/family/visits', labelVi: 'Lịch thăm', labelEn: 'Visits', icon: Calendar },
    { href: '/family/video-calls', labelVi: 'Gọi video', labelEn: 'Video calls', icon: Video },
    { href: '/family/activities', labelVi: 'Hoạt động', labelEn: 'Activities', icon: Activity },
    { href: '/family/announcements', labelVi: 'Thông báo', labelEn: 'Announcements', icon: Bell },
    { href: '/family/messages', labelVi: 'Tin nhắn', labelEn: 'Messages', icon: MessageSquare },
    { href: '/family/documents', labelVi: 'Tài liệu', labelEn: 'Documents', icon: FileText },
  ],
  medical: [
    { href: '/medical', labelVi: 'Tổng quan', labelEn: 'Dashboard', icon: LayoutDashboard },
    { href: '/medical/residents', labelVi: 'Cư dân', labelEn: 'Residents', icon: Users },
    { href: '/medical/health-profiles', labelVi: 'Hồ sơ sức khỏe', labelEn: 'Health profiles', icon: Stethoscope },
    { href: '/medical/referrals', labelVi: 'Chuyển gửi', labelEn: 'Referrals', icon: ClipboardList },
    { href: '/medical/documents', labelVi: 'Tài liệu', labelEn: 'Documents', icon: FileText },
  ],
  rehab: [
    { href: '/rehab', labelVi: 'Tổng quan', labelEn: 'Dashboard', icon: LayoutDashboard },
    { href: '/rehab/schedule', labelVi: 'Lịch trình', labelEn: 'Schedule', icon: Calendar },
    { href: '/rehab/progress', labelVi: 'Tiến độ', labelEn: 'Progress', icon: Heart },
  ],
  community: [
    { href: '/community', labelVi: 'Tổng quan', labelEn: 'Dashboard', icon: LayoutDashboard },
    { href: '/community/activities', labelVi: 'Hoạt động', labelEn: 'Activities', icon: Activity },
    { href: '/community/feedback', labelVi: 'Phản hồi', labelEn: 'Feedback', icon: MessageSquare },
  ],
  transport: [
    { href: '/transport', labelVi: 'Tổng quan', labelEn: 'Dashboard', icon: LayoutDashboard },
    { href: '/transport/trips', labelVi: 'Chuyến đi', labelEn: 'Trips', icon: Truck },
    { href: '/transport/incidents', labelVi: 'Sự cố', labelEn: 'Incidents', icon: Shield },
  ],
  admin: [
    { href: '/admin', labelVi: 'Tổng quan', labelEn: 'Dashboard', icon: LayoutDashboard },
    { href: '/admin/users', labelVi: 'Người dùng', labelEn: 'Users', icon: Users },
    { href: '/admin/content', labelVi: 'Phê duyệt nội dung', labelEn: 'Content approval', icon: FileCheck },
    { href: '/admin/audit-log', labelVi: 'Nhật ký hệ thống', labelEn: 'Audit log', icon: ClipboardList },
    { href: '/admin/reports', labelVi: 'Báo cáo', labelEn: 'Reports', icon: BarChart3 },
  ],
};

export function getRoleFromPath(pathname: string): PortalRole {
  if (pathname.startsWith('/medical')) return 'medical';
  if (pathname.startsWith('/rehab')) return 'rehab';
  if (pathname.startsWith('/community')) return 'community';
  if (pathname.startsWith('/transport')) return 'transport';
  if (pathname.startsWith('/admin')) return 'admin';
  return 'family';
}

export const roleDisplayNames: Record<PortalRole, { vi: string; en: string }> = {
  family: { vi: 'Gia đình', en: 'Family' },
  medical: { vi: 'Đối tác y tế', en: 'Medical partner' },
  rehab: { vi: 'Phục hồi', en: 'Rehabilitation' },
  community: { vi: 'Cộng đồng', en: 'Community' },
  transport: { vi: 'Vận chuyển', en: 'Transport' },
  admin: { vi: 'Quản trị', en: 'Administration' },
};

export const roleUserNames: Record<PortalRole, string> = {
  family: 'Nguyễn Văn Minh',
  medical: 'Bs. Trần Minh',
  rehab: 'PT. Hoàng Anh',
  community: 'Cô Lan Hương',
  transport: 'Tài xế Đức Anh',
  admin: 'Lê Thị Admin',
};
