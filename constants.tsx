
import { AIModel, UserSubscription } from './types';

export const MOCK_AIS: AIModel[] = [
  {
    id: 'chatgpt',
    name: 'ChatGPT',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/0/04/ChatGPT_logo.svg',
    description: 'Bậc thầy hội thoại và sáng tạo nội dung đa năng.',
    matchScore: 98,
    priceType: 'Freemium',
    monthlyPrice: 20,
    category: ['Content', 'Code', 'Study'],
    pros: ['Đa năng', 'Hỗ trợ tiếng Việt tốt', 'Plugin phong phú'],
    cons: ['Đôi khi ảo giác', 'Phí Pro hơi cao'],
    tags: ['Best for Writing']
  },
  {
    id: 'claude',
    name: 'Claude 3.5 Sonnet',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/d/d4/Claude_AI_logo.svg',
    description: 'Kỹ năng viết lách tự nhiên, tư duy logic cực cao.',
    matchScore: 95,
    priceType: 'Freemium',
    monthlyPrice: 20,
    category: ['Content', 'Code'],
    pros: ['Viết tự nhiên', 'Hiểu ngữ cảnh sâu', 'An toàn'],
    cons: ['Hạn chế số lượng tin nhắn'],
    tags: ['Best for Coding']
  },
  {
    id: 'midjourney',
    name: 'Midjourney',
    logo: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR6A7mY7R7y3zGqK4fP9Q-zR5VzVzVzVzVzVzV&s',
    description: 'AI tạo hình ảnh nghệ thuật hàng đầu thế giới.',
    matchScore: 92,
    priceType: 'Paid',
    monthlyPrice: 10,
    category: ['Design'],
    pros: ['Chất lượng ảnh cực cao', 'Phong cách đa dạng'],
    cons: ['Khó sử dụng qua Discord', 'Phí cố định'],
    tags: ['Best for Designers']
  },
  {
    id: 'gemini',
    name: 'Gemini Pro',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/8/8a/Google_Gemini_logo.svg',
    description: 'Tích hợp hệ sinh thái Google, xử lý dữ liệu lớn.',
    matchScore: 90,
    priceType: 'Freemium',
    monthlyPrice: 19,
    category: ['Study', 'Code'],
    pros: ['Tích hợp Google Workspace', 'Xử lý video/audio tốt'],
    cons: ['Chất lượng chưa ổn định'],
    tags: ['Best for Students']
  },
  {
    id: 'perplexity',
    name: 'Perplexity',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/e/e0/Perplexity_AI_logo.svg',
    description: 'Công cụ tìm kiếm thông minh với nguồn trích dẫn rõ ràng.',
    matchScore: 94,
    priceType: 'Freemium',
    monthlyPrice: 20,
    category: ['Study', 'Content'],
    pros: ['Trích dẫn nguồn thật', 'Cập nhật tin tức thực tế'],
    cons: ['Kém về sáng tạo hư cấu'],
    tags: ['Best for Research']
  },
  {
    id: 'github-copilot',
    name: 'GitHub Copilot',
    logo: 'https://upload.wikimedia.org/wikipedia/commons/9/91/Octicons-mark-github.svg',
    description: 'Trợ lý lập trình ngay trong trình soạn thảo của bạn.',
    matchScore: 97,
    priceType: 'Paid',
    monthlyPrice: 10,
    category: ['Code'],
    pros: ['Hiểu code nhanh', 'Hỗ trợ nhiều ngôn ngữ'],
    cons: ['Có thể gợi ý code không tối ưu'],
    tags: ['Best for Developers']
  }
];

export const MOCK_USER_SUBS: UserSubscription[] = [
  { aiId: 'chatgpt', plan: 'Pro', renewalDate: '2024-06-25', status: 'Healthy', price: 20, remindersEnabled: true },
  { aiId: 'midjourney', plan: 'Pro', renewalDate: '2024-05-30', status: 'Expiring', price: 10, remindersEnabled: true },
  { aiId: 'github-copilot', plan: 'Pro', renewalDate: '2024-05-15', status: 'Expired', price: 10, remindersEnabled: false },
];
