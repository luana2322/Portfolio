export interface UiContent {
  sectionOverview: string;
  sectionSkills: string;
  sectionCareer: string;
  sectionProjects: string;
  sectionContact: string;
  keyHighlights: string;
  allCategories: string;
  featured: string;
  sourceCode: string;
  liveDemo: string;
  projectCategories: {
    fullstack: string;
    mobile: string;
    backend: string;
    ai: string;
  };
  profile: {
    role: string;
    location: string;
    ageBirthday: string;
    education: string;
    languages: string;
    languagesList: string;
    githubProfile: string;
    connect: string;
    headline: string;
    summary: string;
    competencies: { title: string; description: string }[];
    viewExperience: string;
    discussResume: string;
  };
  contact: {
    responseTime: string;
    copyEmail: string;
    copyPhone: string;
    address: string;
    directChannels: string;
  };
  hero: {
    hackathon: string;
    certification: string;
    currentRole: string;
    scrollDown: string;
  };
  experience: {
    verifyCredential: string;
    credentialAria: string;
  };
  footer: {
    tagline: string;
    builtWith: string;
    scrollToTop: string;
  };
  common: {
    home: string;
    loading: string;
    changeLanguage: string;
    toggleTheme: string;
    toggleMenu: string;
    email: string;
    phone: string;
  };
  terminal: {
    status: string;
    stack: string;
    location: string;
    availableCommands: string;
    commandDescriptions: {
      about: string;
      skills: string;
      projects: string;
      experience: string;
      contact: string;
      clear: string;
    };
    coreSkills: string;
    backend: string;
    frontend: string;
    dataCloud: string;
    highlightedProjects: string;
    projectsHint: string;
    email: string;
    phone: string;
    github: string;
    sudoReply: string;
    commandNotFound: string;
    commandHelpHint: string;
    interactive: string;
    commandPlaceholder: string;
    quickRun: string;
  };
}

export const uiTranslations: Record<"vi" | "en" | "ja", UiContent> = {
  vi: {
    sectionOverview: "Tổng quan & Hồ sơ",
    sectionSkills: "Công nghệ & Công cụ",
    sectionCareer: "Hành trình sự nghiệp",
    sectionProjects: "Dự án tiêu biểu",
    sectionContact: "Kết nối với tôi",
    keyHighlights: "Điểm nổi bật",
    allCategories: "Tất cả danh mục",
    featured: "Tiêu biểu",
    sourceCode: "Mã nguồn",
    liveDemo: "Bản dùng thử",
    projectCategories: {
      fullstack: "Fullstack",
      mobile: "Ứng dụng di động",
      backend: "Backend",
      ai: "AI & Máy học",
    },
    profile: {
      role: "Kỹ sư phần mềm tại VKU",
      location: "Địa điểm",
      ageBirthday: "Tuổi & ngày sinh",
      education: "Học vấn",
      languages: "Ngôn ngữ",
      languagesList: "Tiếng Việt, tiếng Anh, tiếng Nhật",
      githubProfile: "Hồ sơ GitHub",
      connect: "Kết nối",
      headline: "Đam mê biến bài toán phức tạp thành hệ thống phần mềm tối ưu và đáng tin cậy",
      summary: "Với nền tảng vững chắc về khoa học máy tính và kinh nghiệm tại các doanh nghiệp công nghệ, tôi tập trung viết mã sạch, xây dựng microservices, chuẩn hóa REST API và tối ưu cơ sở dữ liệu.",
      competencies: [
        { title: "Backend & Microservices", description: "Thiết kế API an toàn, xử lý bất đồng bộ và phân tán dữ liệu với Spring Boot, FastAPI, MySQL, MongoDB và Docker." },
        { title: "Ứng dụng đa nền tảng", description: "Xây dựng ứng dụng di động mượt mà trên iOS và Android bằng React Native, Flutter cùng giao diện hiện đại." },
        { title: "Tích hợp AI & Tự động hóa", description: "Tích hợp mô hình học máy như XGBoost và API AI tạo sinh vào quy trình thực tế." },
        { title: "Kiến trúc sạch", description: "Áp dụng SOLID, mẫu thiết kế, CI/CD tự động và quy trình kiểm thử kỹ lưỡng." },
      ],
      viewExperience: "Xem kinh nghiệm chi tiết",
      discussResume: "Trao đổi CV qua Email",
    },
    contact: {
      responseTime: "Phản hồi trong vòng 24 giờ",
      copyEmail: "Sao chép email",
      copyPhone: "Sao chép số điện thoại",
      address: "Địa chỉ",
      directChannels: "Kênh trao đổi trực tiếp",
    },
    hero: {
      hackathon: "Tetote Hackathon 2024 (Hạng 4)",
      certification: "Đạt chứng nhận HackerRank",
      currentRole: "Lập trình viên AI tại GTM MEDIA",
      scrollDown: "Cuộn xuống",
    },
    experience: {
      verifyCredential: "Xác minh Credly",
      credentialAria: "Chứng chỉ số đã xác minh trên Credly",
    },
    footer: {
      tagline: "Kỹ sư phần mềm chuyên về Java, Spring Boot, React Native, Microservices và tích hợp AI.",
      builtWith: "Xây dựng với Next.js 15, React 19, Tailwind CSS và Framer Motion",
      scrollToTop: "Lên đầu trang",
    },
    common: {
      home: "Trang chủ",
      loading: "Đang tải danh mục...",
      changeLanguage: "Đổi ngôn ngữ",
      toggleTheme: "Đổi giao diện sáng/tối",
      toggleMenu: "Mở hoặc đóng menu",
      email: "Email",
      phone: "Điện thoại",
    },
    terminal: {
      status: "Trạng thái: Sẵn sàng xây dựng phần mềm tin cậy, có khả năng mở rộng.",
      stack: "Công nghệ",
      location: "Địa điểm",
      availableCommands: "Các lệnh có sẵn:",
      commandDescriptions: {
        about: "Giới thiệu và hồ sơ",
        skills: "Công nghệ và kỹ năng",
        projects: "Các dự án tiêu biểu",
        experience: "Kinh nghiệm làm việc",
        contact: "Thông tin liên hệ",
        clear: "Xóa màn hình terminal",
      },
      coreSkills: "Năng lực chính:",
      backend: "Backend:",
      frontend: "Frontend & Di động:",
      dataCloud: "Dữ liệu & Cloud:",
      highlightedProjects: "Dự án nổi bật:",
      projectsHint: "Cuộn xuống mục Dự án để xem chi tiết!",
      email: "Email",
      phone: "Điện thoại",
      github: "GitHub",
      sudoReply: "Hay đấy! Bạn đã có đầy đủ quyền truy cập ở chế độ khách 🎉",
      commandNotFound: "zsh: không tìm thấy lệnh:",
      commandHelpHint: "Gõ help để xem danh sách lệnh.",
      interactive: "Tương tác",
      commandPlaceholder: "Nhập lệnh...",
      quickRun: "Chạy nhanh:",
    },
  },
  en: {
    sectionOverview: "Overview & Profile",
    sectionSkills: "Tech Stack & Tools",
    sectionCareer: "Career Path",
    sectionProjects: "Showcase & Portfolio",
    sectionContact: "Get in Touch",
    keyHighlights: "Key Highlights",
    allCategories: "All categories",
    featured: "Featured",
    sourceCode: "Source Code",
    liveDemo: "Live Demo",
    projectCategories: {
      fullstack: "Fullstack",
      mobile: "Mobile Apps",
      backend: "Backend",
      ai: "AI & ML",
    },
    profile: {
      role: "Software Engineer at VKU",
      location: "Location",
      ageBirthday: "Age & Birthday",
      education: "Education",
      languages: "Languages",
      languagesList: "Vietnamese, English, Japanese",
      githubProfile: "GitHub Profile",
      connect: "Connect",
      headline: "I enjoy turning complex problems into reliable, high-performing software systems",
      summary: "With a strong computer science foundation and industry experience, I focus on clean code, distributed microservices, well-designed REST APIs, and efficient database systems.",
      competencies: [
        { title: "Backend & Microservices", description: "Design secure APIs, asynchronous workflows, and distributed data systems with Spring Boot, FastAPI, MySQL, MongoDB, and Docker." },
        { title: "Cross-platform Apps", description: "Build smooth iOS and Android apps with React Native and Flutter, paired with modern interfaces." },
        { title: "AI Integration & Automation", description: "Bring machine learning models such as XGBoost and generative AI APIs into practical workflows." },
        { title: "Clean Architecture", description: "Apply SOLID principles, design patterns, automated CI/CD, and thorough testing practices." },
      ],
      viewExperience: "View experience",
      discussResume: "Discuss my resume by email",
    },
    contact: {
      responseTime: "Replies within 24 hours",
      copyEmail: "Copy email",
      copyPhone: "Copy phone number",
      address: "Address",
      directChannels: "Direct contact channels",
    },
    hero: {
      hackathon: "Tetote Hackathon 2024 (4th place)",
      certification: "HackerRank Certified",
      currentRole: "AI Developer at GTM MEDIA",
      scrollDown: "Scroll Down",
    },
    experience: {
      verifyCredential: "Verify on Credly",
      credentialAria: "Credly verified digital credential",
    },
    footer: {
      tagline: "Software Engineer specializing in Java, Spring Boot, React Native, Microservices, and AI integrations.",
      builtWith: "Built with Next.js 15, React 19, Tailwind CSS, and Framer Motion",
      scrollToTop: "Scroll to Top",
    },
    common: {
      home: "Home",
      loading: "Loading portfolio...",
      changeLanguage: "Change language",
      toggleTheme: "Toggle light or dark mode",
      toggleMenu: "Toggle menu",
      email: "Email",
      phone: "Phone",
    },
    terminal: {
      status: "Status: Ready to build scalable, resilient software.",
      stack: "Stack",
      location: "Location",
      availableCommands: "Available commands:",
      commandDescriptions: {
        about: "Short bio and background",
        skills: "Tech stack and skills",
        projects: "Featured projects",
        experience: "Work history",
        contact: "Contact details",
        clear: "Clear the terminal",
      },
      coreSkills: "Core proficiencies:",
      backend: "Backend:",
      frontend: "Frontend & Mobile:",
      dataCloud: "Data & Cloud:",
      highlightedProjects: "Highlighted projects:",
      projectsHint: "Scroll down to the Projects section for details!",
      email: "Email",
      phone: "Phone",
      github: "GitHub",
      sudoReply: "Nice try! You already have full visitor privileges 🎉",
      commandNotFound: "zsh: command not found:",
      commandHelpHint: "Type help to list commands.",
      interactive: "Interactive",
      commandPlaceholder: "Type a command...",
      quickRun: "Quick run:",
    },
  },
  ja: {
    sectionOverview: "プロフィール概要",
    sectionSkills: "技術スタックとツール",
    sectionCareer: "キャリアの歩み",
    sectionProjects: "実績とポートフォリオ",
    sectionContact: "お問い合わせ",
    keyHighlights: "主な実績",
    allCategories: "すべてのカテゴリー",
    featured: "注目",
    sourceCode: "ソースコード",
    liveDemo: "デモを見る",
    projectCategories: {
      fullstack: "フルスタック",
      mobile: "モバイルアプリ",
      backend: "バックエンド",
      ai: "AI・機械学習",
    },
    profile: {
      role: "VKU ソフトウェアエンジニア",
      location: "所在地",
      ageBirthday: "年齢・生年月日",
      education: "学歴",
      languages: "使用言語",
      languagesList: "ベトナム語、英語、日本語",
      githubProfile: "GitHub プロフィール",
      connect: "連絡する",
      headline: "複雑な課題を、信頼性と性能に優れたソフトウェアシステムへ変えることに取り組んでいます",
      summary: "コンピューターサイエンスの基礎と企業での実務経験を活かし、クリーンコード、分散マイクロサービス、REST APIの設計、大規模データベースの最適化に取り組んでいます。",
      competencies: [
        { title: "バックエンド・マイクロサービス", description: "Spring Boot、FastAPI、MySQL、MongoDB、Dockerを使い、安全なAPI、非同期処理、分散データシステムを設計します。" },
        { title: "クロスプラットフォームアプリ", description: "React NativeとFlutterで、iOS・Android向けの快適なアプリと現代的なUIを開発します。" },
        { title: "AI連携・自動化", description: "XGBoostなどの機械学習モデルや生成AI APIを実際の業務フローに取り入れます。" },
        { title: "クリーンアーキテクチャ", description: "SOLID原則、デザインパターン、自動化されたCI/CD、丁寧なテストを実践します。" },
      ],
      viewExperience: "職務経験を見る",
      discussResume: "メールで経歴書について相談",
    },
    contact: {
      responseTime: "24時間以内に返信します",
      copyEmail: "メールアドレスをコピー",
      copyPhone: "電話番号をコピー",
      address: "住所",
      directChannels: "連絡方法",
    },
    hero: {
      hackathon: "Tetote Hackathon 2024（4位）",
      certification: "HackerRank 認定",
      currentRole: "GTM MEDIA AI開発者",
      scrollDown: "下へスクロール",
    },
    experience: {
      verifyCredential: "Credlyで確認",
      credentialAria: "Credlyで認証済みのデジタル資格",
    },
    footer: {
      tagline: "Java、Spring Boot、React Native、マイクロサービス、AI連携を専門とするソフトウェアエンジニアです。",
      builtWith: "Next.js 15、React 19、Tailwind CSS、Framer Motionで構築",
      scrollToTop: "ページ上部へ",
    },
    common: {
      home: "ホーム",
      loading: "ポートフォリオを読み込み中...",
      changeLanguage: "言語を変更",
      toggleTheme: "ライト・ダークモードを切り替え",
      toggleMenu: "メニューを開閉",
      email: "メール",
      phone: "電話",
    },
    terminal: {
      status: "ステータス：拡張性と信頼性に優れたソフトウェアを構築できます。",
      stack: "技術スタック",
      location: "所在地",
      availableCommands: "使用できるコマンド：",
      commandDescriptions: {
        about: "プロフィールと経歴",
        skills: "技術スタックとスキル",
        projects: "主なプロジェクト",
        experience: "職務経歴",
        contact: "連絡先",
        clear: "ターミナルを消去",
      },
      coreSkills: "主なスキル：",
      backend: "バックエンド：",
      frontend: "フロントエンド・モバイル：",
      dataCloud: "データ・クラウド：",
      highlightedProjects: "主なプロジェクト：",
      projectsHint: "下へスクロールしてプロジェクトの詳細をご覧ください！",
      email: "メール",
      phone: "電話",
      github: "GitHub",
      sudoReply: "残念！訪問者として利用できる機能はすべて使えます 🎉",
      commandNotFound: "zsh: コマンドが見つかりません：",
      commandHelpHint: "help と入力するとコマンド一覧が表示されます。",
      interactive: "操作可能",
      commandPlaceholder: "コマンドを入力...",
      quickRun: "クイック実行：",
    },
  },
};
