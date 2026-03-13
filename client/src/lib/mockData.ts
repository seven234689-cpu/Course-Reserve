import webDevThumb from '@assets/generated_images/web_development_course_thumbnail.png';
import uiUxThumb from '@assets/generated_images/ui/ux_design_course_thumbnail.png';
import digitalMarketingThumb from '@assets/generated_images/digital_marketing_course_thumbnail.png';
import dataScienceThumb from '@assets/generated_images/data_science_course_thumbnail.png';
import businessThumb from '@assets/generated_images/business_course_thumbnail.png';
import photographyThumb from '@assets/generated_images/photography_course_thumbnail.png';
import japaneseThumb from '@assets/generated_images/japanese_language_course_thumbnail.png';
import cookingThumb from '@assets/generated_images/cooking_course_thumbnail.png';
import musicThumb from '@assets/generated_images/music_production_course_thumbnail.png';

export interface LocalizedString {
  th: string;
  la: string;
  en: string;
}

export interface Course {
  id: number;
  title: LocalizedString;
  description: LocalizedString;
  instructor: LocalizedString;
  price: number;
  rating: number;
  students: number;
  image: string;
  category: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: LocalizedString;
  syllabus: LocalizedString[];
}

export const courses: Course[] = [
  {
    id: 1,
    title: { th: "Full Stack Web Development 2025", la: "ພັດທະນາເວັບໄຊ Full Stack 2025", en: "Full Stack Web Development 2025" },
    description: { 
      th: "เรียนรู้การเขียนเว็บตั้งแต่พื้นฐานจนถึงระดับสูง ครอบคลุมทั้ง Frontend และ Backend ด้วย React, Node.js และ Tailwind CSS", 
      la: "ຮຽນຮູ້ການຂຽນເວັບຕັ້ງແຕ່ພື້ນຖານຈົນເຖິງລະດັບສູງ ກວມເອົາທັງ Frontend ແລະ Backend ດ້ວຍ React, Node.js ແລະ Tailwind CSS", 
      en: "Learn web development from basic to advanced, covering both Frontend and Backend with React, Node.js and Tailwind CSS" 
    },
    instructor: { th: "อ. สมชาย ใจดี", la: "ອ. ສົມຊາຍ ໃຈດີ", en: "Mr. Somchai Jaidee" },
    price: 3900,
    rating: 4.8,
    students: 1250,
    image: webDevThumb,
    category: "Development",
    level: "Beginner",
    duration: { th: "40 ชั่วโมง", la: "40 ຊົ່ວໂມງ", en: "40 Hours" },
    syllabus: [
      { th: "Introduction to HTML, CSS & JavaScript", la: "ແນະນຳ HTML, CSS & JavaScript", en: "Introduction to HTML, CSS & JavaScript" },
      { th: "Modern React & Hooks", la: "React & Hooks ທັນສະໄໝ", en: "Modern React & Hooks" },
      { th: "Backend with Node.js & Express", la: "Backend ດ້ວຍ Node.js & Express", en: "Backend with Node.js & Express" },
      { th: "Database Design with PostgreSQL", la: "ອອກແບບຖານຂໍ້ມູນດ້ວຍ PostgreSQL", en: "Database Design with PostgreSQL" },
      { th: "Deployment & DevOps Basics", la: "ການ Deployment & DevOps ພື້ນຖານ", en: "Deployment & DevOps Basics" }
    ]
  },
  {
    id: 2,
    title: { th: "UI/UX Design Masterclass", la: "UI/UX Design Masterclass", en: "UI/UX Design Masterclass" },
    description: { 
      th: "ออกแบบประสบการณ์ผู้ใช้ให้โดดเด่น เรียนรู้กระบวนการ Design Thinking และการใช้ Figma อย่างมืออาชีพ", 
      la: "ອອກແບບປະສົບການຜູ້ໃຊ້ໃຫ້ໂດດເດັ່ນ ຮຽນຮູ້ຂະບວນການ Design Thinking ແລະ ການໃຊ້ Figma ຢ່າງມືອາຊີບ", 
      en: "Design outstanding user experiences. Learn Design Thinking process and professional Figma usage." 
    },
    instructor: { th: "อ. มารี สวยงาม", la: "ອ. ມາລີ ສວຍງາມ", en: "Ms. Marie Suayngam" },
    price: 4500,
    rating: 4.9,
    students: 890,
    image: uiUxThumb,
    category: "Design",
    level: "Intermediate",
    duration: { th: "30 ชั่วโมง", la: "30 ຊົ່ວໂມງ", en: "30 Hours" },
    syllabus: [
      { th: "User Research & Personas", la: "ການວິໄຈຜູ້ໃຊ້ & Personas", en: "User Research & Personas" },
      { th: "Wireframing & Prototyping", la: "Wireframing & Prototyping", en: "Wireframing & Prototyping" },
      { th: "Visual Design Principles", la: "ຫຼັກການອອກແບບ Visual", en: "Visual Design Principles" },
      { th: "Design Systems in Figma", la: "Design Systems ໃນ Figma", en: "Design Systems in Figma" },
      { th: "Usability Testing", la: "ການທົດສອບ Usability", en: "Usability Testing" }
    ]
  },
  {
    id: 3,
    title: { th: "Digital Marketing Strategy", la: "ກົນລະຍຸດການຕະຫຼາດດິຈິຕອນ", en: "Digital Marketing Strategy" },
    description: { 
      th: "วางกลยุทธ์การตลาดออนไลน์ให้ประสบความสำเร็จ เรียนรู้ SEO, SEM, Social Media และ Analytics", 
      la: "ວາງກົນລະຍຸດການຕະຫຼາດອອນໄລນ໌ໃຫ້ປະສົບຄວາມສຳເລັດ ຮຽນຮູ້ SEO, SEM, Social Media ແລະ Analytics", 
      en: "Plan successful online marketing strategies. Learn SEO, SEM, Social Media and Analytics." 
    },
    instructor: { th: "โค้ช ก้อง การตลาด", la: "ໂຄ້ດ ກ້ອງ ການຕະຫຼາດ", en: "Coach Kong Marketing" },
    price: 2900,
    rating: 4.7,
    students: 2100,
    image: digitalMarketingThumb,
    category: "Marketing",
    level: "Beginner",
    duration: { th: "25 ชั่วโมง", la: "25 ຊົ່ວໂມງ", en: "25 Hours" },
    syllabus: [
      { th: "Marketing Funnels", la: "Marketing Funnels", en: "Marketing Funnels" },
      { th: "Content Strategy", la: "ກົນລະຍຸດ Content", en: "Content Strategy" },
      { th: "Facebook & Google Ads", la: "ໂຄສະນາ Facebook & Google", en: "Facebook & Google Ads" },
      { th: "SEO Fundamentals", la: "ພື້ນຖານ SEO", en: "SEO Fundamentals" },
      { th: "Data Analytics for Marketers", la: "ການວິເຄາະຂໍ້ມູນສຳລັບນັກການຕະຫຼາດ", en: "Data Analytics for Marketers" }
    ]
  },
  {
    id: 4,
    title: { th: "Data Science & Machine Learning", la: "ວິທະຍາສາດຂໍ້ມູນ & Machine Learning", en: "Data Science & Machine Learning" },
    description: { 
      th: "ก้าวสู่สายงานข้อมูลด้วย Python เรียนรู้การวิเคราะห์ข้อมูล การสร้างโมเดล Machine Learning และ AI", 
      la: "ກ້າວສູ່ສາຍງານຂໍ້ມູນດ້ວຍ Python ຮຽນຮູ້ການວິເຄາະຂໍ້ມູນ ການສ້າງໂມເດລ Machine Learning ແລະ AI", 
      en: "Step into data career with Python. Learn data analysis, Machine Learning model creation and AI." 
    },
    instructor: { th: "ดร. วิทยา ข้อมูล", la: "ດຣ. ວິທະຍາ ຂໍ້ມູນ", en: "Dr. Wittaya Data" },
    price: 5500,
    rating: 4.9,
    students: 650,
    image: dataScienceThumb,
    category: "Data Science",
    level: "Advanced",
    duration: { th: "50 ชั่วโมง", la: "50 ຊົ່ວໂມງ", en: "50 Hours" },
    syllabus: [
      { th: "Python for Data Science", la: "Python ສຳລັບ Data Science", en: "Python for Data Science" },
      { th: "Data Analysis with Pandas", la: "ການວິເຄາະຂໍ້ມູນດ້ວຍ Pandas", en: "Data Analysis with Pandas" },
      { th: "Data Visualization", la: "ການສະແດງພາບຂໍ້ມູນ", en: "Data Visualization" },
      { th: "Machine Learning Algorithms", la: "ອັນກໍລິທຶມ Machine Learning", en: "Machine Learning Algorithms" },
      { th: "Deep Learning Basics", la: "ພື້ນຖານ Deep Learning", en: "Deep Learning Basics" }
    ]
  },
  {
    id: 5,
    title: { th: "Modern Business Strategy", la: "ກົນລະຍຸດທຸລະກິດສະໄໝໃໝ່", en: "Modern Business Strategy" },
    description: { 
      th: "สร้างธุรกิจให้เติบโตในยุคดิจิทัล เรียนรู้การวางแผนกลยุทธ์ การบริหารทีม และการจัดการนวัตกรรม", 
      la: "ສ້າງທຸລະກິດໃຫ້ເຕີບໂຕໃນຍຸກດິຈິຕອນ ຮຽນຮູ້ການວາງແຜນກົນລະຍຸດ ການບໍລິຫານທີມ ແລະ ການຈັດການນະວັດຕະກໍາ", 
      en: "Grow business in digital age. Learn strategic planning, team management, and innovation management." 
    },
    instructor: { th: "CEO ธนา ธุรกิจ", la: "CEO ທະນາ ທຸລະກິດ", en: "CEO Thana Business" },
    price: 4900,
    rating: 4.6,
    students: 1500,
    image: businessThumb,
    category: "Business",
    level: "Intermediate",
    duration: { th: "35 ชั่วโมง", la: "35 ຊົ່ວໂມງ", en: "35 Hours" },
    syllabus: [
      { th: "Business Model Canvas", la: "Business Model Canvas", en: "Business Model Canvas" },
      { th: "Lean Startup Methodology", la: "ວິທີການ Lean Startup", en: "Lean Startup Methodology" },
      { th: "Team Management", la: "ການບໍລິຫານທີມ", en: "Team Management" },
      { th: "Financial Planning", la: "ການວາງແຜນການເງິນ", en: "Financial Planning" },
      { th: "Innovation Strategy", la: "ກົນລະຍຸດນະວັດຕະກໍາ", en: "Innovation Strategy" }
    ]
  },
  {
    id: 6,
    title: { th: "Mastering Photography", la: "ການຖ່າຍຮູບແບບມືອາຊີບ", en: "Mastering Photography" },
    description: { 
      th: "ถ่ายภาพให้สวยระดับโปร เรียนรู้เทคนิคการจัดองค์ประกอบภาพ การใช้แสง และการแต่งภาพด้วย Lightroom", 
      la: "ຖ່າຍຮູບໃຫ້ງາມລະດັບໂປຣ ຮຽນຮູ້ເຕັກນິກການຈັດອົງປະກອບພາບ ການໃຊ້ແສງ ແລະ ການແຕ່ງພາບດ້ວຍ Lightroom", 
      en: "Shoot pro-level photos. Learn composition techniques, lighting, and photo editing with Lightroom." 
    },
    instructor: { th: "ช่างภาพ เอก มุมมอง", la: "ຊ່າງພາບ ເອກ ມຸມມອງ", en: "Photographer Ek Mummong" },
    price: 3500,
    rating: 4.8,
    students: 980,
    image: photographyThumb,
    category: "Photography",
    level: "Beginner",
    duration: { th: "20 ชั่วโมง", la: "20 ຊົ່ວໂມງ", en: "20 Hours" },
    syllabus: [
      { th: "Camera Basics", la: "ພື້ນຖານກ້ອງຖ່າຍຮູບ", en: "Camera Basics" },
      { th: "Composition Rules", la: "ກົດການຈັດອົງປະກອບ", en: "Composition Rules" },
      { th: "Lighting Techniques", la: "ເຕັກນິກການຈັດແສງ", en: "Lighting Techniques" },
      { th: "Portrait Photography", la: "ການຖ່າຍຮູບ Portrait", en: "Portrait Photography" },
      { th: "Photo Editing with Lightroom", la: "ການແຕ່ງຮູບດ້ວຍ Lightroom", en: "Photo Editing with Lightroom" }
    ]
  },
  {
    id: 7,
    title: { th: "Japanese for Beginners", la: "ພາສາຍີ່ປຸ່ນສຳລັບຜູ້ເລີ່ມຕົ້ນ", en: "Japanese for Beginners" },
    description: { 
      th: "เรียนภาษาญี่ปุ่นขั้นพื้นฐาน อ่าน เขียน พูด ได้อย่างมั่นใจ พร้อมเรียนรู้วัฒนธรรมญี่ปุ่น", 
      la: "ຮຽນພາສາຍີ່ປຸ່ນຂັ້ນພື້ນຖານ ອ່ານ ຂຽນ ເວົ້າ ໄດ້ຢ່າງໝັ້ນໃຈ ພ້ອມຮຽນຮູ້ວັດທະນະທຳຍີ່ປຸ່ນ", 
      en: "Learn basic Japanese. Read, write, speak confidently. Learn Japanese culture." 
    },
    instructor: { th: "Sensei Yumi", la: "Sensei Yumi", en: "Sensei Yumi" },
    price: 2500,
    rating: 4.9,
    students: 3200,
    image: japaneseThumb,
    category: "Language",
    level: "Beginner",
    duration: { th: "45 ชั่วโมง", la: "45 ຊົ່ວໂມງ", en: "45 Hours" },
    syllabus: [
      { th: "Hiragana & Katakana", la: "Hiragana & Katakana", en: "Hiragana & Katakana" },
      { th: "Basic Grammar & Sentence Structure", la: "ໄວຍາກອນພື້ນຖານ & ໂຄງສ້າງປະໂຫຍກ", en: "Basic Grammar & Sentence Structure" },
      { th: "Daily Conversation", la: "ການສົນທະນາປະຈຳວັນ", en: "Daily Conversation" },
      { th: "Kanji Basics", la: "Kanji ພື້ນຖານ", en: "Kanji Basics" },
      { th: "Japanese Culture & Etiquette", la: "ວັດທະນະທຳ & ມາລະຍາທຍີ່ປຸ່ນ", en: "Japanese Culture & Etiquette" }
    ]
  },
  {
    id: 8,
    title: { th: "Gourmet Cooking at Home", la: "ການເຮັດອາຫານ Gourmet ຢູ່ເຮືອນ", en: "Gourmet Cooking at Home" },
    description: { 
      th: "ทำอาหารระดับภัตตาคารได้ที่บ้าน เรียนรู้เทคนิคการเลือกวัตถุดิบ การปรุงรส และการจัดจาน", 
      la: "ເຮັດອາຫານລະດັບພັດຕະຄານໄດ້ຢູ່ເຮືອນ ຮຽນຮູ້ເຕັກນິກການເລືອກວັດຖຸດິບ ການປຸງລົດ ແລະ ການຈັດຈານ", 
      en: "Cook restaurant-quality meals at home. Learn ingredient selection, seasoning, and plating." 
    },
    instructor: { th: "Chef Gordon", la: "Chef Gordon", en: "Chef Gordon" },
    price: 3200,
    rating: 4.7,
    students: 1100,
    image: cookingThumb,
    category: "Cooking",
    level: "Beginner",
    duration: { th: "15 ชั่วโมง", la: "15 ຊົ່ວໂມງ", en: "15 Hours" },
    syllabus: [
      { th: "Knife Skills", la: "ທັກສະການໃຊ້ມີດ", en: "Knife Skills" },
      { th: "Sauces & Stocks", la: "ຊອດ & ນ້ຳສະຕັອກ", en: "Sauces & Stocks" },
      { th: "Meat & Poultry Techniques", la: "ເຕັກນິກການປຸງຊີ້ນ & ສັດປີກ", en: "Meat & Poultry Techniques" },
      { th: "Seafood Preparation", la: "ການກຽມອາຫານທະເລ", en: "Seafood Preparation" },
      { th: "Plating & Presentation", la: "ການຈັດຈານ & ການນຳສະເໜີ", en: "Plating & Presentation" }
    ]
  },
  {
    id: 9,
    title: { th: "Music Production with Ableton", la: "ການຜະລິດດົນຕີດ້ວຍ Ableton", en: "Music Production with Ableton" },
    description: { 
      th: "สร้างสรรค์ผลงานเพลงของคุณเอง เรียนรู้การมิกซ์เสียง การใช้ Effect และการทำ Mastering", 
      la: "ສ້າງສັນຜົນງານເພງຂອງທ່ານເອງ ຮຽນຮູ້ການມິກສຽງ ການໃຊ້ Effect ແລະ ການເຮັດ Mastering", 
      en: "Create your own music. Learn mixing, effects usage, and mastering." 
    },
    instructor: { th: "DJ Sonic", la: "DJ Sonic", en: "DJ Sonic" },
    price: 4200,
    rating: 4.8,
    students: 750,
    image: musicThumb,
    category: "Music",
    level: "Intermediate",
    duration: { th: "28 ชั่วโมง", la: "28 ຊົ່ວໂມງ", en: "28 Hours" },
    syllabus: [
      { th: "Ableton Live Basics", la: "ພື້ນຖານ Ableton Live", en: "Ableton Live Basics" },
      { th: "Beat Making & Drum Programming", la: "ການສ້າງຈັງຫວະ & ກອງ", en: "Beat Making & Drum Programming" },
      { th: "Synthesizers & Sound Design", la: "Synthesizers & ການອອກແບບສຽງ", en: "Synthesizers & Sound Design" },
      { th: "Mixing Techniques", la: "ເຕັກນິກການມິກສຽງ", en: "Mixing Techniques" },
      { th: "Mastering Your Track", la: "ການ Mastering ເພງຂອງທ່ານ", en: "Mastering Your Track" }
    ]
  }
];
