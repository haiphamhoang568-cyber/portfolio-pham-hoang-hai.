export type Lang = 'vi' | 'en';
export type LText = Readonly<Record<Lang, string>>;

const l = (vi: string, en: string): LText => ({ vi, en });

export const profile = {
  name: 'Phạm Hoàng Hải',
  email: "haiphamhoang568@gmail.com",
  github: 'https://github.com/haiphamhoang568-cyber',
  school: l('HCMUS · Vật lý kỹ thuật', 'HCMUS · Technical Physics'),
  field: l('Thiết kế máy & tự động hóa', 'Machine Design & Automation'),
  bio: l(
    'Mình quan tâm đến thiết kế cơ khí, điều khiển và tích hợp robot. Mình đang tìm cơ hội thực tập cơ điện tử và tự động hóa.',
    'My interests include mechanical design, controls, and robot integration. I am looking for a mechatronics and automation internship.',
  ),
};

export const navigation = [
  { id: 'telemetry', label: l('Mô phỏng', 'Demo') },
  { id: 'about', label: l('Giới thiệu', 'About') },
  { id: 'skills', label: l('Kỹ năng', 'Skills') },
  { id: 'projects', label: l('Dự án', 'Projects') },
  { id: 'experience', label: l('Học tập', 'Education') },
  { id: 'blog', label: l('Ghi chú', 'Notes') },
  { id: 'contact', label: l('Liên hệ', 'Contact') },
] as const;

export const ui = {
  skip: l('Đến nội dung chính', 'Skip to main content'),
  home: l('Về đầu trang', 'Back to top'),
  menu: l('Menu điều hướng', 'Navigation menu'),
  light: l('Chuyển sang giao diện sáng', 'Switch to light theme'),
  dark: l('Chuyển sang giao diện tối', 'Switch to dark theme'),
  viewProjects: l('Xem dự án', 'View projects'),
  contact: l('Liên hệ', 'Contact'),
  robotAlt: l('Hình minh họa tay robot công nghiệp trong studio xanh đậm', 'Illustration of an industrial robot arm in a dark blue studio'),
  robotCaption: l('Minh họa tay robot công nghiệp', 'Industrial robot arm illustration'),
  about: l('Từ cơ cấu đến điều khiển', 'From mechanisms to controls'),
  aboutText: l(
    'Mình học chuyên ngành Vật lý – Tin học tại Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM. Khi tìm hiểu một máy, mình bắt đầu từ sản phẩm đi vào và đi ra, rồi xác định phần cơ khí, cảm biến và logic điều khiển ở giữa.',
    'I study Technical Physics with an informatics focus at the University of Science, VNU-HCM. When studying a machine, I start with its material input and output, then work through the mechanism, sensors, and control logic in between.',
  ),
  projectCount: l('Dự án và bài thực hành', 'Projects and lab exercises'),
  skillCount: l('Kỹ năng và công cụ', 'Skills and tools'),
  skills: l('Kỹ năng & công cụ', 'Skills & Tools'),
  projects: l('Dự án kỹ thuật', 'Engineering Projects'),
  projectSearch: l('Tìm dự án', 'Search projects'),
  projectFilter: l('Lọc theo lĩnh vực', 'Filter by field'),
  plcDemo: l('Thử mô phỏng PLC', 'Try the PLC demo'),
  liveProject: l('Xem bản đã triển khai', 'View live app'),
  projectDetails: l('Xem chi tiết', 'View details'),
  projectEmpty: l('Không tìm thấy dự án phù hợp.', 'No matching projects.'),
  all: l('Tất cả', 'All'),
  close: l('Đóng', 'Close'),
  education: l('Học tập & định hướng', 'Education & Direction'),
  notes: l('Ghi chú kỹ thuật', 'Engineering Notes'),
  noteSearch: l('Tìm ghi chú', 'Search notes'),
  noteDetails: l('Đọc ghi chú', 'Read note'),
  noteEmpty: l('Không tìm thấy ghi chú phù hợp.', 'No matching notes.'),
  contactHeading: l('Trao đổi với mình', 'Get in Touch'),
  contactText: l(
    'Mình muốn trao đổi về cơ hội thực tập thiết kế máy, cơ điện tử và tự động hóa.',
    'I am interested in internships in machine design, mechatronics, and industrial automation.',
  ),
  contactName: l('Tên của bạn', 'Your name'),
  contactEmail: l('Email của bạn', 'Your email'),
  contactMessage: l('Nội dung trao đổi', 'Message'),
  draftHint: l('Nút bên dưới mở bản nháp trong ứng dụng email của bạn.', 'The button below opens a draft in your email application.'),
  draftButton: l('Mở bản nháp email', 'Open email draft'),
  draftSubject: l('Trao đổi về portfolio', 'Portfolio inquiry'),
  copyEmail: l('Sao chép email', 'Copy email'),
  copied: l('Đã sao chép email.', 'Email address copied.'),
  copyError: l('Bạn có thể chọn và sao chép địa chỉ email ở trên.', 'Select and copy the email address above.'),
};

export const disciplines = {
  mechanical: l('Cơ khí', 'Mechanical'),
  controls: l('Điều khiển', 'Controls'),
  software: l('Phần mềm', 'Software'),
} satisfies Record<string, LText>;

export type Discipline = keyof typeof disciplines;

type Skill = {
  name: LText;
  description: LText;
  field: Discipline;
};

export const skills: Skill[] = [
  {
    name: l('SolidWorks', 'SolidWorks'),
    description: l('Dựng chi tiết, cụm lắp và bản vẽ cơ khí.', 'Mechanical parts, assemblies, and drawings.'),
    field: 'mechanical',
  },
  {
    name: l('UltiMaker Cura', 'UltiMaker Cura'),
    description: l('Chuẩn bị mô hình và thông số in 3D FDM.', 'Preparing models and settings for FDM printing.'),
    field: 'mechanical',
  },
  {
    name: l('Arduino & ESP32', 'Arduino & ESP32'),
    description: l('Lập trình C/C++ và thử ngõ vào, ngõ ra.', 'C/C++ firmware and input/output testing.'),
    field: 'controls',
  },
  {
    name: l('MATLAB/Simulink', 'MATLAB/Simulink'),
    description: l('Mô phỏng điều khiển và phân tích đáp ứng khớp robot.', 'Control simulation and robot joint response analysis.'),
    field: 'controls',
  },
  {
    name: l('PLC Omron', 'Omron PLC'),
    description: l('GRAFCET, Ladder và kiểm tra chương trình trong CX-Programmer.', 'GRAFCET, ladder logic, and program checks in CX-Programmer.'),
    field: 'controls',
  },
  {
    name: l('Proteus & EasyEDA', 'Proteus & EasyEDA'),
    description: l('Mô phỏng mạch và vẽ sơ đồ nguyên lý.', 'Circuit simulation and schematic design.'),
    field: 'controls',
  },
  {
    name: l('Cảm biến & cơ cấu chấp hành', 'Sensors & Actuators'),
    description: l('Tìm hiểu cảm biến, động cơ, truyền động và phản hồi vị trí.', 'Working with sensors, motors, transmissions, and position feedback.'),
    field: 'mechanical',
  },
  {
    name: l('Thị giác máy & xử lý ảnh', 'Machine Vision & Image Processing'),
    description: l('Phân ngưỡng, hình thái học và đo kích thước chi tiết.', 'Thresholding, morphology, and part measurement.'),
    field: 'software',
  },
  {
    name: l('MS Office & báo cáo kỹ thuật', 'MS Office & Technical Reporting'),
    description: l('Trình bày kết quả, bảng so sánh và tài liệu dự án.', 'Presenting results, comparisons, and project documentation.'),
    field: 'software',
  },
];

export type Project = {
  id: string;
  title: LText;
  summary: LText;
  status: LText;
  details: readonly LText[];
  tags: readonly string[];
  field: Discipline;
  demo?: boolean;
  sourceUrl?: string;
  liveUrl?: string;
};

export const projects: Project[] = [
  {
    id: 'robot-6dof',
    title: l('Tay robot 6 bậc tự do', '6-DOF Robotic Arm'),
    summary: l(
      'Thiết kế cơ khí một tay robot sáu khớp với kẹp hai ngón, hướng tới tải 1 kg và tầm với 400 mm.',
      'Mechanical design of a six-joint arm with a two-finger gripper, targeting a 1 kg payload and a 400 mm reach.',
    ),
    status: l('Đang thiết kế', 'In design'),
    details: [
      l('Dựng cụm lắp trong SolidWorks để xem bố trí các khớp và cơ cấu kẹp.', 'Use a SolidWorks assembly to study the joint layout and gripper arrangement.'),
      l('Tính mô-men sơ bộ theo tải và tầm với. Khảo sát động cơ, bộ truyền, driver và encoder cho các khớp.', 'Estimate torque from payload and reach. Explore motors, transmissions, drivers, and encoders for the joints.'),
    ],
    field: 'mechanical',
    tags: ['SolidWorks', '6DOF', 'CAD'],
  },
  {
    id: 'control-6dof',
    title: l('Điều khiển tay máy 6DOF', '6-DOF Arm Control'),
    summary: l(
      'Mô phỏng các bộ điều khiển PID–SMC, Fuzzy SMC với PID và AFSMC với PID trên MATLAB/Simulink.',
      'Simulating PID–SMC, Fuzzy SMC with PID, and AFSMC with PID in MATLAB/Simulink.',
    ),
    status: l('Mô phỏng', 'Simulation'),
    details: [
      l('Đặt quỹ đạo tham chiếu cho sáu khớp và đối chiếu góc thực tế với góc đặt theo thời gian.', 'Follow a reference trajectory across six joints and compare measured and commanded angles over time.'),
      l('Khảo sát bước giải của mô hình và dùng RMSE, IAE để so sánh sai số bám.', 'Study the solver step size and use RMSE and IAE to compare tracking error.'),
    ],
    field: 'controls',
    tags: ['MATLAB', 'Simulink', 'SMC'],
  },
  {
    id: 'plc-shutter',
    title: l('Cửa cuốn tự động theo xe', 'Vehicle-Triggered Roller Door'),
    summary: l(
      'Điều khiển cửa theo cảm biến siêu âm, cảm biến quang và hai công tắc hành trình bằng PLC Omron.',
      'Control a roller door with an ultrasonic sensor, a photoelectric sensor, and two limit switches using an Omron PLC.',
    ),
    status: l('Bài thực hành', 'Lab exercise'),
    details: [
      l('Phân tách chu trình thành năm bước GRAFCET. Chuyển bước bằng trạng thái cảm biến và công tắc hành trình.', 'Divide the cycle into five GRAFCET steps. Use sensor and limit switch states to transition between them.'),
      l('Chuyển logic sang Ladder trong CX-Programmer. Bản mô phỏng trên trang cho thấy tín hiệu vào và ra theo từng bước.', 'Translate the sequence into ladder logic in CX-Programmer. The on-page demo exposes the inputs and outputs for each step.'),
    ],
    field: 'controls',
    tags: ['Omron', 'GRAFCET', 'Ladder'],
    demo: true,
  },
  {
    id: 'vision-measurement',
    title: l('Đo kích thước chi tiết từ ảnh', 'Part Measurement from Images'),
    summary: l(
      'Tách đối tượng để đo kích thước theo hệ số 0,20 mm/pixel rồi đối chiếu với dung sai của bài thực hành.',
      'Segment parts, convert pixel dimensions at 0.20 mm per pixel, and compare the results with the exercise tolerance.',
    ),
    status: l('Bài thực hành', 'Lab exercise'),
    details: [
      l('Khử nhiễu, phân ngưỡng Otsu và dùng phép hình thái học để làm sạch vùng đối tượng.', 'Denoise the image, apply Otsu thresholding, and clean the resulting regions with morphology.'),
      l('Đổi kích thước từ pixel sang milimét. Phân loại theo khoảng 5,5–8,5 mm và trạng thái lỗ.', 'Convert dimensions from pixels to millimeters. Classify parts using the 5.5–8.5 mm band and the hole condition.'),
    ],
    field: 'software',
    tags: ['Otsu', 'Morphology', 'Machine Vision'],
  },
  {
    id: 'robot-3dof',
    title: l('Cánh tay robot 3 bậc tự do', '3-DOF Robotic Arm'),
    summary: l(
      'Nghiên cứu tay máy kết hợp băng tải và xử lý ảnh để nhận dạng, phân loại sản phẩm.',
      'Studying an arm and conveyor setup that uses image processing to identify and sort products.',
    ),
    status: l('Đang nghiên cứu', 'In development'),
    details: [
      l('Tìm hiểu chuỗi thao tác từ khi chi tiết đến vùng nhận dạng đến khi tay máy đưa chi tiết sang vị trí phân loại.', 'Study the sequence from a part entering the inspection zone to the arm placing it at a sorting position.'),
      l('Mô phỏng điều khiển tay máy phẳng 3DOF và tìm hiểu bài toán gắp, đặt.', 'Simulate the control of a planar 3-DOF arm and study pick-and-place motion.'),
    ],
    field: 'mechanical',
    tags: ['3DOF', 'Robot Control', 'Pick & Place'],
  },
  {
    id: 'finance-planner',
    title: l('Robot 6DOF Finance Planner', 'Robot 6DOF Finance Planner'),
    summary: l(
      'Ứng dụng web theo dõi ngân sách linh kiện cho dự án tay robot 6DOF, đã triển khai trên Vercel.',
      'A web app for tracking the component budget of the 6-DOF arm project, deployed on Vercel.',
    ),
    status: l('Đã triển khai', 'Deployed'),
    details: [
      l('Điều chỉnh giao diện và danh mục của Finance Planner theo linh kiện cơ khí và điện cho tay robot.', 'Adapt the Finance Planner interface and categories to the arm’s mechanical and electrical components.'),
      l('Thực hành CRUD và kiểm tra dữ liệu đầu vào với Zod trên dự án Next.js dùng cơ sở dữ liệu Neon.', 'Practice CRUD operations and input validation with Zod in a Next.js project backed by Neon.'),
    ],
    field: 'software',
    tags: ['Next.js', 'Zod', 'Neon'],
    sourceUrl: 'https://github.com/haiphamhoang568-cyber/robot-6dof-finance-planner',
    liveUrl: 'https://robot-6dof-finance-planner.vercel.app/',
  },
];

export const education = [
  {
    label: l('Đào tạo', 'Education'),
    title: l('Vật lý kỹ thuật · HCMUS', 'Technical Physics · HCMUS'),
    body: l('Chuyên ngành Vật lý – Tin học tại Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM.', 'Informatics focus at the University of Science, VNU-HCM.'),
  },
  {
    label: l('Thực hành', 'Practice'),
    title: l('Thiết kế cơ khí và điều khiển', 'Mechanical Design and Controls'),
    body: l('Dựng cụm lắp bằng SolidWorks, mô phỏng tay máy bằng Simulink và lập trình Ladder cho PLC Omron.', 'Build assemblies in SolidWorks, simulate robot arms in Simulink, and program ladder logic for Omron PLCs.'),
  },
  {
    label: l('Định hướng', 'Career Direction'),
    title: l('Thiết kế máy tự động hóa và tích hợp robot', 'Machine Design and Robot Integration'),
    body: l('Bắt đầu từ thiết kế máy và hiểu luồng sản phẩm, sau đó đi sâu vào kết nối PLC, cảm biến và tay robot.', 'Start with machine design and product flow, then develop skills in integrating PLCs, sensors, and robot arms.'),
  },
];

export type Note = {
  id: string;
  topic: LText;
  title: LText;
  preview: LText;
  paragraphs: readonly LText[];
};

export const notes: Note[] = [
  {
    id: 'torque',
    topic: l('Cơ khí', 'Mechanical'),
    title: l('Ước tính mô-men từ tải của tay robot', 'Estimating Payload Torque for a Robot Arm'),
    preview: l('Một tải 1 kg cách khớp 400 mm tạo mô-men trọng lực khoảng 3,92 N·m khi tay vươn ngang.', 'A 1 kg payload 400 mm from a joint produces about 3.92 N·m of gravitational torque at horizontal reach.'),
    paragraphs: [
      l('Đổi 400 mm thành 0,4 m. Với tay vươn ngang, mô-men do tải là T = m × g × r = 1 × 9,81 × 0,4 ≈ 3,92 N·m.', 'Convert 400 mm to 0.4 m. At horizontal reach, the payload torque is T = m × g × r = 1 × 9.81 × 0.4 ≈ 3.92 N·m.'),
      l('Khi chọn động cơ và bộ truyền, cần tính thêm khối lượng các khâu, gia tốc, hiệu suất và hệ số dự phòng.', 'When selecting a motor and transmission, include link masses, acceleration, efficiency, and a design margin.'),
    ],
  },
  {
    id: 'sequence',
    topic: l('PLC', 'PLC'),
    title: l('Từ GRAFCET sang Ladder cho cửa cuốn', 'From GRAFCET to Ladder for a Roller Door'),
    preview: l('Mỗi bước có hành động riêng. Công tắc hành trình hoặc cảm biến xác định lúc chuyển bước.', 'Each step has an action. Limit switches and sensors determine when to advance.'),
    paragraphs: [
      l('Khi xe tới, cảm biến siêu âm kích hoạt bước mở cửa. Công tắc hành trình trên báo cửa mở hết để dừng động cơ.', 'When a vehicle approaches, the ultrasonic sensor triggers the opening step. The upper limit switch stops the motor at full opening.'),
      l('Sau khi xe đã che cảm biến quang, cạnh chuyển từ 1 về 0 cho biết đuôi xe đã qua tia. Lúc đó chu trình chuyển sang đóng cửa.', 'After the vehicle blocks the photoelectric beam, the falling edge indicates that the rear has cleared it. The cycle then proceeds to closing.'),
    ],
  },
  {
    id: 'pixels',
    topic: l('Thị giác máy', 'Machine Vision'),
    title: l('Đổi kích thước ảnh từ pixel sang milimét', 'Converting Image Measurements to Millimeters'),
    preview: l('Dùng hệ số mm/pixel từ bước hiệu chuẩn để đối chiếu kích thước chi tiết với dung sai.', 'Use the calibrated millimeters-per-pixel scale to compare part dimensions with the tolerance.'),
    paragraphs: [
      l('Tách vùng của chi tiết trước khi đo. Với hệ số của bài thực hành là 0,20 mm/pixel, chiều dài 30 pixel tương ứng 6,0 mm.', 'Segment the part before measuring. With the exercise scale of 0.20 mm per pixel, a length of 30 pixels corresponds to 6.0 mm.'),
      l('Giữ nguyên bố trí camera và mặt phẳng đo sau hiệu chuẩn để hệ số có thể dùng cho các ảnh tiếp theo.', 'Keep the camera and measurement plane fixed after calibration so the scale applies to later images.'),
    ],
  },
];
