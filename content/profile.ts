/* ============================================================
   Nội dung portfolio — ĐIỂM DUY NHẤT để chỉnh sửa.
   Thay các giá trị mẫu dưới đây bằng nội dung thật của bạn.
   Lottie: đặt file .json vào public/lottie/ và trỏ đường dẫn.
   ============================================================ */

export type Social = { label: string; href: string; handle: string };
export type Stat = { value: string; label: string };
export type Service = { title: string; items: string[]; lottie: string };
export type Project = {
  name: string;
  period: string;
  role: string;
  teamSize: string;
  platforms: string[];
  tech: string[];
  context: {
    purpose: string;
    users: string;
    problem: string;
  };
  myRole: string[];
  links: { label: string; href: string }[];
};
export type Post = {
  title: string;
  date: string;
  readMins: number;
  href: string;
};
export type Repo = {
  name: string;
  desc: string;
  language: string;
  stars: number;
  forks: number;
  href: string;
};
export type TimelineItem = {
  year: string;
  role: string;
  company: string;
  desc?: string;
  items?: string[];
};

export const profile = {
  name: "Đinh Quốc Trưởng",
  role: "Mobile Developer",
  tagline:
    "Tôi là một Mobile Developer với niềm đam mê tạo ra các ứng dụng di động chất lượng cao. Tập trung vào hiệu năng, kiến trúc sạch và có khả năng mở rộng.",
  intro:
    "Với hơn 4 năm kinh nghiệm phát triển ứng dụng di động với React Native, Flutter và Unity, tôi đã tham gia phát triển các sản phẩm EdTech với quy mô hơn 16 triệu người dùng. Không chỉ phát triển tính năng mà còn tham gia kiến trúc hệ thống, tối ưu hiệu năng, analytics, CI/CD, monitor và vận hành sản phẩm trên môi trường production.",
  email: "email@domain.com",
  cv: { href: "/cv.pdf", viewHref: "/cv.pdf" },
  socials: [
    {
      label: "Email",
      href: "mailto:quoctruong141298@gmail.com",
      handle: "quoctruong141298@gmail.com",
    },
    {
      label: "GitHub",
      href: "https://github.com/quoctruongpt",
      handle: "github.com/quoctruongpt",
    },
    {
      label: "Zalo",
      href: "https://zalo.me/0964878794",
      handle: "Zalo: 0964878794",
    },
  ] satisfies Social[],
  coreChips: ["React Native", "Flutter", "Unity", "Android", "iOS"],
};

export const stats: Stat[] = [
  { value: "4+", label: "Năm kinh nghiệm" },
  { value: "6+", label: "App đã phát hành" },
  { value: "6M+", label: "Lượt tải" },
  { value: "4.8★", label: "Đánh giá trung bình" },
];

export const services: Service[] = [
  {
    title: "Phát triển ứng dụng Mobile",
    items: [
      "React Native",
      "Flutter",
      "Unity",
      "Android",
      "iOS",
      "Native Module",
      "Phát hành ứng dụng",
      "Tối ưu hiệu năng",
    ],
    lottie: "/lottie/mobile.json",
  },
  {
    title: "Thiết kế kiến trúc",
    items: [
      "Feature-based Architecture",
      "Clean Architecture",
      "Repository Pattern",
      "MVVM",
      "Dependency Injection",
      "Offline-first",
    ],
    lottie: "/lottie/Backend Icon.json",
  },
  {
    title: "Kỹ thuật cho sản phẩm",
    items: [
      "Unity Intergration",
      "In-app Purchase",
      "Analytics",
      "Crash Monitoring",
      "CI/CD",
      "Firebase",
      "Remote Config",
      "Push Notification",
      "Deep Link",
    ],
    lottie: "/lottie/Error 404.json",
  },
];

export type SkillGroup = { label: string; items: string[] };

export const skills: SkillGroup[] = [
  {
    label: "Ngôn ngữ lập trình",
    items: ["JavaScript / TypeScript", "Dart", "C#"],
  },
  {
    label: "Frameworks",
    items: ["React Native", "Flutter", "Unity"],
  },
  {
    label: "Phát triển Mobile",
    items: [
      "Phát triển ứng dụng / game đa nền tảng",
      "Tích hợp Unity vào mobile app",
      "Tối ưu hiệu năng",
      "Tích hợp Native Module",
      "In-App Purchase",
    ],
  },
  {
    label: "State Management",
    items: [
      "Redux Toolkit",
      "Bloc (Flutter)",
      "React Query",
      "Caching",
      "Synchronization",
    ],
  },
  {
    label: "Backend & Services",
    items: [
      "Firebase (Firestore, Cloud Messaging, Functions, Remote Config)",
      "REST API integration",
      "WebSocket",
    ],
  },
  {
    label: "DevOps",
    items: ["GitHub Actions, Xcode Cloud", "CI/CD automation", "Fastlane", "Jenkins"],
  },
  {
    label: "Analytics",
    items: [
      "Firebase: A/B Testing, Remote Config",
      "CleverTap",
      "Airbridge",
      "Facebook SDK",
      "DataDog",
    ],
  },
  {
    label: "Others",
    items: [
      "Kỹ năng sử dụng AI tối ưu công việc",
      "Kỹ năng quản lý đội nhóm",
      "Kỹ năng xử lý vấn đề khó",
      "Kỹ năng giao tiếp và làm việc đa team",
    ],
  },
];

export type Principle = { title: string; desc?: string; items?: string[] };

export const principles: Principle[] = [
  {
    title: "Clean Code",
    desc: "Viết code rõ ràng, dễ đọc và dễ bảo trì.",
  },
  {
    title: "Khả năng mở rộng",
    desc: "Thiết kế hệ thống có thể đáp ứng sự phát triển của sản phẩm trong tương lai.",
  },
  {
    title: "Hiệu năng",
    desc: "Luôn chú trọng:",
    items: [
      "Thời gian khởi động ứng dụng",
      "Bộ nhớ",
      "FPS",
      "Trải nghiệm người dùng",
      "Độ ổn định",
    ],
  },
  {
    title: "Ưu tiên",
    desc: "Ưu tiên:",
    items: [
      "Crash thấp",
      "Analytics chính xác",
      "Hoạt động tốt khi mất mạng",
      "Hạn chế lỗi trên môi trường Production",
    ],
  },
  {
    title: "Đơn giản",
    desc: "Luôn ưu tiên giải pháp đơn giản nhưng hiệu quả thay vì phức tạp không cần thiết.",
  },
];

export const philosophyQuote =
  "Phần mềm tốt không chỉ chạy được — nó phải khiến người dùng cảm thấy dễ chịu.";

export const projects: Project[] = [
  {
    name: "Monkey Stories V2",
    period: "2025 – Nay",
    role: "Mobile Developer / PIC",
    teamSize: "8 dev",
    platforms: ["iOS", "Android"],
    tech: ["Flutter", "Bloc Cubit", "Unity", "Firebase", "IAP", "Airbridge", "DataDog"],
    context: {
      purpose: "Ứng dụng đọc sách tiếng Anh tương tác cho trẻ em, tích hợp nội dung game/3D học tập.",
      users: "Trẻ em và phụ huynh trong hệ sinh thái Monkey EdTech.",
      problem: "Rebuild hoàn toàn từ React Native sang Flutter để cải thiện hiệu năng, tích hợp Unity và mở rộng tính năng học tập.",
    },
    myRole: [
      "Đánh giá & ra quyết định chuyển đổi từ React Native sang Flutter",
      "Thiết kế kiến trúc Clean Architecture từ đầu",
      "Tích hợp Unity vào Flutter với cơ chế giao tiếp 2 chiều",
      "Triển khai IAP, authentication và analytics tracking",
      "Xây dựng hệ thống logging & debug production — giảm ~30% ticket CSKH",
      "Xây dựng & duy trì CI/CD pipeline với Jenkins/Fastlane",
    ],
    links: [],
  },
  {
    name: "Monkey Junior",
    period: "2023 – 2024",
    role: "Mobile Developer / PIC",
    teamSize: "12 dev",
    platforms: ["iOS", "Android"],
    tech: ["React Native", "Redux", "React Navigation", "Firebase"],
    context: {
      purpose: "Ứng dụng học tiếng Anh toàn diện cho trẻ em với nội dung tương tác phong phú.",
      users: "Trẻ em 2–10 tuổi và phụ huynh, hàng triệu người dùng.",
      problem: "Đảm bảo hiệu năng ổn định trên đa dạng thiết bị, tích hợp game Unity và triển khai thanh toán in-app.",
    },
    myRole: [
      "Tích hợp Unity vào React Native",
      "Tối ưu & đảm bảo hiệu năng trên nhiều thiết bị",
      "Triển khai thanh toán in-app, deeplink, A/B testing",
      "Viết Native Module khi cần",
      "Phối hợp với BE, QA, PM trong team 12 người",
    ],
    links: [],
  },
  {
    name: "Blue AI",
    period: "2026 – Nay",
    role: "Game Developer",
    teamSize: "2 dev",
    platforms: ["iOS", "Android"],
    tech: ["Unity", "Speech To Text", "AI Integration"],
    context: {
      purpose: "Game học tập 3D tích hợp AI conversation, giúp trẻ em học ngôn ngữ qua tương tác thực tế.",
      users: "Học sinh, trẻ em học ngôn ngữ qua trải nghiệm game.",
      problem: "Tạo ra trải nghiệm học tập hấp dẫn kết hợp AI speech/conversation ngay từ giai đoạn MVP.",
    },
    myRole: [
      "Tham gia xây dựng hệ thống từ giai đoạn MVP",
      "Phát triển nội dung 3D trong Unity",
      "Xây dựng gameplay & tương tác học tập",
      "Tích hợp AI (speech / conversation)",
      "Thiết kế model data đảm bảo khả năng mở rộng",
    ],
    links: [],
  },
  {
    name: "Monkey Class",
    period: "2024",
    role: "React Native Developer",
    teamSize: "3 dev",
    platforms: ["iOS", "Android"],
    tech: ["React Native", "Zustand", "MMKV", "Firebase", "GitHub Actions", "Xcode Cloud"],
    context: {
      purpose: "Nền tảng học trực tuyến realtime kết nối học sinh và giáo viên.",
      users: "Học sinh và giáo viên trong hệ sinh thái Monkey EdTech.",
      problem: "Xây dựng toàn bộ hệ thống từ đầu với yêu cầu realtime và CI/CD tự động.",
    },
    myRole: [
      "Xây dựng kiến trúc codebase từ đầu",
      "Phát triển hệ thống realtime với Firebase",
      "Thiết lập CI/CD pipeline (GitHub Actions + Xcode Cloud)",
      "Mentoring team",
    ],
    links: [],
  },
];

export type CaseStudy = {
  name: string;
  problem: string;
  solution: string;
  result: string;
  lottie: string;
  metrics: { value: string; label: string }[];
};

export const caseStudies: CaseStudy[] = [
  {
    name: "Monkey Stories — Phân tích & tối ưu tỷ lệ refund",
    problem:
      "Tỷ lệ refund tăng đột biến lên ~80% sau khi release phiên bản mới, không có crash hay complaint rõ ràng từ người dùng.",
    solution:
      "Phân tích tracking data phát hiện pattern: toàn bộ refund xảy ra đúng ngày thứ 3 sau giao dịch — dấu hiệu của lỗi thiếu gọi acknowledgePurchase() trên Android. Vá lỗi và bổ sung alert tự động khi chỉ số refund vượt ngưỡng bất thường.",
    result:
      "Tỷ lệ refund giảm từ ~80% xuống dưới 5%, doanh thu IAP phục hồi hoàn toàn.",
    lottie: "/lottie/Payment Success.json",
    metrics: [
      { value: "~80%", label: "Refund rate ban đầu" },
      { value: "<5%", label: "Refund rate sau fix" },
      { value: "-94%", label: "Giảm refund" },
    ],
  },
  {
    name: "Vận hành — Chủ động phát hiện lỗi kỹ thuật",
    problem:
      "Không có cơ chế giám sát chủ động — lỗi chỉ được phát hiện khi người dùng phản ánh qua CSKH, khiến thời gian phản ứng luôn bị trễ.",
    solution:
      "Tích hợp Firebase Crashlytics với alert tự động khi xuất hiện crash mới hoặc tỷ lệ đột biến. Xây dựng dashboard theo dõi error rate và API response time theo thời gian thực. Thiết lập ngưỡng cảnh báo cho các metric quan trọng để phát hiện bất thường sớm.",
    result:
      "Đội kỹ thuật chủ động phát hiện và xử lý sự cố trước khi ảnh hưởng đến người dùng, giảm 30% lượng ticket CSKH.",
    lottie: "/lottie/Study discussion.json",
    metrics: [
      { value: "-30%", label: "Ticket CSKH" },
      { value: "Proactive", label: "Phát hiện lỗi" },
      { value: "Real-time", label: "Alert & Dashboard" },
    ],
  },
  {
    name: "Hiệu năng — Tối ưu app size & thời gian khởi động",
    problem:
      "App tích hợp Unity nặng ~250MB và mất 6 giây để khởi động — người dùng bỏ cài đặt giữa chừng, trải nghiệm lần đầu kém, đặc biệt rõ trên thiết bị tầm trung.",
    solution:
      "Chuyển Unity assets sang on-demand download thay vì bundle cùng app. Nén và chuyển đổi toàn bộ ảnh sang WebP, audio sang AAC với bitrate tối ưu. Áp dụng lazy initialization cho các module ít dùng khi khởi động, tách biệt critical path khỏi non-essential resources.",
    result:
      "Dung lượng app giảm từ ~250MB xuống còn ~100MB. Cold start time rút ngắn từ 6s xuống 3.5s, cải thiện đáng kể trải nghiệm người dùng trên thiết bị tầm trung.",
    lottie: "/lottie/apps.json",
    metrics: [
      { value: "-60%", label: "App size" },
      { value: "-42%", label: "Cold start time" },
      { value: "6s→3.5s", label: "Khởi động" },
    ],
  },
  {
    name: "Quy trình — Review giải pháp trước khi implement",
    problem:
      "Team chỉ review code sau khi đã implement xong — vấn đề về thiết kế, kiến trúc hay hướng tiếp cận phát hiện quá muộn, dẫn đến sửa đi sửa lại tốn kém thời gian.",
    solution:
      "Bổ sung bước solution review trước khi viết code: developer trình bày hướng tiếp cận, data flow và các edge case dự kiến. Team cùng nhau phát hiện vấn đề và thống nhất giải pháp ngay từ đầu, code review sau đó chỉ còn là bước kiểm tra chất lượng implementation.",
    result:
      "Giảm đáng kể số lần phải rework, tăng tính nhất quán trong codebase và rút ngắn thời gian review tổng thể.",
    lottie: "/lottie/solution.json",
    metrics: [
      { value: "↓ Rework", label: "Ít sửa lại hơn" },
      { value: "↑ Quality", label: "Chất lượng code" },
      { value: "↓ Time", label: "Thời gian review" },
    ],
  },
];

export const architectureLayers = [
  { title: "UI Layer", sub: "Views / Compose" },
  { title: "Domain", sub: "UseCases" },
  { title: "Data", sub: "Repository" },
  { title: "API / DB", sub: "Remote / Local" },
];

export const architectureNote = "MVVM · Clean Architecture · Modularization";

export const timeline: TimelineItem[] = [
  {
    year: "08/2025 – Nay",
    role: "PIC / Tech Lead",
    company: "Early Start (Monkey)",
  },
  {
    year: "09/2022 – 07/2025",
    role: "Mobile Developer",
    company: "Early Start (Monkey)",
  },
  {
    year: "02/2022 – 08/2022",
    role: "Front-end Developer",
    company: "One Percent (Hoc10)",
  },
  {
    year: "11/2021 – 01/2022",
    role: "Frontend Intern",
    company: "Just-In-Time Solutions",
  },
];

export const posts: Post[] = [
  {
    title: "Tối ưu hiệu năng cuộn trong SwiftUI",
    date: "12/06/2026",
    readMins: 5,
    href: "#",
  },
  {
    title: "Clean Architecture cho app Android",
    date: "02/05/2026",
    readMins: 8,
    href: "#",
  },
  {
    title: "Mẹo debug crash production",
    date: "18/04/2026",
    readMins: 3,
    href: "#",
  },
];

export const repos: Repo[] = [
  {
    name: "awesome-swift-utils",
    desc: "Bộ tiện ích Swift dùng lại trong nhiều dự án.",
    language: "Swift",
    stars: 120,
    forks: 30,
    href: "#",
  },
  {
    name: "compose-components",
    desc: "Thư viện UI component cho Jetpack Compose.",
    language: "Kotlin",
    stars: 80,
    forks: 12,
    href: "#",
  },
];
