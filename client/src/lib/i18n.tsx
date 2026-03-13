import React, { createContext, useContext, useState, ReactNode } from 'react';

export type Language = 'th' | 'la' | 'en';

interface Translations {
  [key: string]: {
    th: string;
    la: string;
    en: string;
  };
}

export const translations: Translations = {
  // Navigation
  home: { th: 'หน้าแรก', la: 'ໜ້າຫຼັກ', en: 'Home' },
  courses: { th: 'คอร์สเรียน', la: 'ຫຼักສູດ', en: 'Courses' },
  instructors: { th: 'ผู้สอน', la: 'ຜູ້ສອນ', en: 'Instructors' },
  blog: { th: 'บทความ', la: 'ບົດຄວາມ', en: 'Blog' },
  login: { th: 'เข้าสู่ระบบ', la: 'ເຂົ້າສູ່ລະບົບ', en: 'Login' },
  searchPlaceholder: { th: 'ค้นหาคอร์สเรียน...', la: 'ຄົ້ນຫາຫຼັກສູດ...', en: 'Search courses...' },
  
  // Hero
  platformBadge: { th: '🚀 แพลตฟอร์มการเรียนรู้อันดับ 1', la: '🚀 ແພລດຟອມການຮຽນຮູ້ອັນດັບ 1', en: '🚀 #1 Learning Platform' },
  heroTitle1: { th: 'ปลดล็อกศักยภาพ', la: 'ປົດລັອກສັກກະຍະພາບ', en: 'Unlock Your' },
  heroTitle2: { th: 'ไร้ขีดจำกัดของคุณ', la: 'ບໍ່ມີຂີດຈຳກັດຂອງທ່ານ', en: 'Limitless Potential' },
  heroDesc: { 
    th: 'เรียนรู้ทักษะแห่งอนาคตกับคอร์สเรียนระดับพรีเมียม จากผู้เชี่ยวชาญตัวจริง พร้อมใบรับรองเพื่อก้าวสู่ความสำเร็จในอาชีพ', 
    la: 'ຮຽນຮູ້ທັກສະແຫ່ງອະນາຄົດກັບຫຼັກສູດລະດັບພຣີມຽມ ຈາກຜູ້ຊ່ຽວຊານຕົວຈິງ ພ້ອມໃບຢັ້ງຢືນເພື່ອກ້າວສູ່ຄວາມສຳເລັດໃນອາຊີບ', 
    en: 'Learn future skills with premium courses from real experts, complete with certificates to advance your career success.' 
  },
  startLearning: { th: 'เริ่มเรียนทันที', la: 'ເລີ່ມຮຽນທັນທີ', en: 'Start Learning' },
  viewRecommended: { th: 'ดูคอร์สแนะนำ', la: 'ເບິ່ງຫຼັກສູດແນະນຳ', en: 'View Recommended' },
  trustedBy: { th: 'ผู้เรียนกว่า 50,000+ คนไว้วางใจ', la: 'ຜູ້ຮຽນກວ່າ 50,000+ ຄົນໄວ້ວາງໃຈ', en: 'Trusted by 50,000+ learners' },

  // Features
  whyUs: { th: 'ทำไมต้องเรียนกับเรา?', la: 'ເປັນຫຍັງຕ້ອງຮຽນກັບພວກເຮົາ?', en: 'Why Learn With Us?' },
  whyUsDesc: { 
    th: 'เรามุ่งมั่นที่จะมอบประสบการณ์การเรียนรู้ที่ดีที่สุด เพื่อให้คุณบรรลุเป้าหมายได้อย่างรวดเร็วและมีประสิทธิภาพ', 
    la: 'ພວກເຮົາມຸ່ງຫມັ້ນທີ່ຈະມອບປະສົບການການຮຽນຮູ້ທີ່ດີທີ່ສຸດ ເພື່ອໃຫ້ທ່ານບັນລຸເປົ້າຫມາຍໄດ້ຢ່າງວ່ອງໄວແລະມີປະສິດທິພາບ', 
    en: 'We are committed to providing the best learning experience to help you achieve your goals quickly and efficiently.' 
  },
  feature1Title: { th: 'อัปสกิลให้ทันโลก', la: 'ອັບສະກິວໃຫ້ທັນໂລກ', en: 'Upskill Globally' },
  feature1Desc: { th: 'เนื้อหาอัปเดตใหม่ล่าสุด ตามเทรนด์ตลาดงานโลก เรียนจบพร้อมทำงานจริงทันที', la: 'ເນື້ອຫາອັບເດດໃຫມ່ລ່າສຸດ ຕາມເທຣນຕະຫຼາດວຽກໂລກ ຮຽນຈົບພ້ອມເຮັດວຽກຈິງທັນທີ', en: 'Latest updated content following global market trends. Ready to work immediately after completion.' },
  feature2Title: { th: 'เรียนรู้ได้ยืดหยุ่น', la: 'ຮຽນຮູ້ໄດ້ຢືດຢຸ່ນ', en: 'Flexible Learning' },
  feature2Desc: { th: 'จัดสรรเวลาเรียนได้เอง เรียนซ้ำได้ตลอดชีพ ไม่มีวันหมดอายุ รองรับทุกอุปกรณ์', la: 'ຈັດສັນເວລາຮຽນໄດ້ເອງ ຮຽນຊ້ຳໄດ້ຕະຫຼອດຊີບ ບໍ່ມີວັນຫມົດອາຍຸ ຮອງຮັບທຸກອຸປະກອນ', en: 'Manage your own study time. Lifetime access, no expiration. Supports all devices.' },
  feature3Title: { th: 'ใบรับรองมาตรฐาน', la: 'ໃບຢັ້ງຢືນມາດຕະຖານ', en: 'Standard Certificate' },
  feature3Desc: { th: 'ได้รับ Certificate เมื่อเรียนจบ สามารถนำไปแนบ Resume สมัครงานได้จริง', la: 'ໄດ້ຮັບ Certificate ເມື່ອຮຽນຈົບ ສາມາດນຳໄປແນບ Resume ສະໝັກວຽກໄດ້ຈິງ', en: 'Get a certificate upon completion. Can be attached to Resume for real job applications.' },

  // Courses
  popularCourses: { th: 'คอร์สเรียนยอดนิยม', la: 'ຫຼັກສູດຍອດນິຍົມ', en: 'Popular Courses' },
  popularCoursesDesc: { th: 'เลือกเรียนคอร์สที่ใช่ เพื่ออนาคตที่ชอบ', la: 'ເລືອກຮຽນຫຼັກສູດທີ່ແມ່ນ ເພື່ອອະນາຄົດທີ່ມັກ', en: 'Choose the right course for your preferred future' },
  viewAllCourses: { th: 'ดูคอร์สทั้งหมด', la: 'ເບິ່ງຫຼັກສູດທັງຫມົດ', en: 'View All Courses' },
  viewDetails: { th: 'ดูรายละเอียด', la: 'ເບິ່ງລາຍລະອຽດ', en: 'View Details' },
  allCategories: { th: 'ทั้งหมด', la: 'ທັງຫມົດ', en: 'All' },

  // Stats
  statStudents: { th: 'ผู้เรียนทั้งหมด', la: 'ຜູ້ຮຽນທັງຫມົດ', en: 'Total Learners' },
  statCourses: { th: 'คอร์สเรียน', la: 'ຫຼັກສູດ', en: 'Courses' },
  statInstructors: { th: 'ผู้สอนผู้เชี่ยวชาญ', la: 'ຜູ້ສອນຜູ້ຊ່ຽວຊານ', en: 'Expert Instructors' },
  statRating: { th: 'คะแนนเฉลี่ย', la: 'ຄະແນນສະເລ່ຍ', en: 'Average Rating' },

  // CTA
  readyToStart: { th: 'พร้อมที่จะเริ่มต้นเรียนรู้หรือยัง?', la: 'ພ້ອມທີ່ຈະເລີ່ມຕົ້ນຮຽນຮູ້ຫຼືຍັງ?', en: 'Ready to start learning?' },
  ctaDesc: { 
    th: 'สมัครสมาชิกวันนี้ รับสิทธิพิเศษและส่วนลดมากมาย เริ่มต้นลงทุนในความรู้เพื่ออนาคตของคุณ', 
    la: 'ສະໝັກສະມາຊິກມື້ນີ້ ຮັບສິດພິເສດແລະສ່ວນຫຼຸດຫລາຍມາຍ ເລີ່ມຕົ້ນລົງທຶນໃນຄວາມຮູ້ເພື່ອອະນາຄົດຂອງທ່ານ', 
    en: 'Sign up today for special privileges and discounts. Start investing in knowledge for your future.' 
  },
  signUpFree: { th: 'สมัครสมาชิกฟรี', la: 'ສະໝັກສະມາຊິກຟຣີ', en: 'Sign Up Free' },
  inquireMore: { th: 'สอบถามข้อมูลเพิ่มเติม', la: 'ສອບຖາມຂໍ້ມູນເພີ່ມຕື່ມ', en: 'Inquire More' },

  // Footer
  aboutUs: { th: 'เกี่ยวกับเรา', la: 'ກ່ຽວກັບພວກເຮົາ', en: 'About Us' },
  contactUs: { th: 'ติดต่อเรา', la: 'ຕິດຕໍ່ພວກເຮົາ', en: 'Contact Us' },
  subscribe: { th: 'รับข่าวสาร', la: 'ຮັບຂ່າວສານ', en: 'Subscribe' },
  emailPlaceholder: { th: 'อีเมลของคุณ', la: 'ອີເມວຂອງທ່ານ', en: 'Your email' },
  send: { th: 'ส่ง', la: 'ສົ່ງ', en: 'Send' },
  rightsReserved: { th: 'สงวนลิขสิทธิ์', la: 'ສະຫງວນລິຂະສິດ', en: 'All rights reserved' },

  // Booking / Details
  buyNow: { th: 'ซื้อเลย', la: 'ຊື້ເລີຍ', en: 'Buy Now' },
  addToCart: { th: 'เพิ่มลงตะกร้า', la: 'ເພີ່ມລົງກະຕ່າ', en: 'Add to Cart' },
  courseContent: { th: 'เนื้อหาบทเรียน', la: 'ເນື້ອຫາບົດຮຽນ', en: 'Course Content' },
  instructor: { th: 'ผู้สอน', la: 'ຜູ້ສອນ', en: 'Instructor' },
  reviews: { th: 'รีวิว', la: 'ຣີວິວ', en: 'Reviews' },
  students: { th: 'ผู้เรียน', la: 'ຜູ້ຮຽນ', en: 'Students' },
  duration: { th: 'ระยะเวลา', la: 'ໄລຍະເວລາ', en: 'Duration' },
  certificate: { th: 'ใบรับรอง', la: 'ໃບຢັ້ງຢືນ', en: 'Certificate' },
  lifetimeAccess: { th: 'เข้าถึงตลอดชีพ', la: 'ເຂົ້າເຖິງຕະຫຼອດຊີບ', en: 'Lifetime Access' },
  checkout: { th: 'ชำระเงิน', la: 'ຊຳລະເງິນ', en: 'Checkout' },
  paymentMethod: { th: 'วิธีการชำระเงิน', la: 'ວິທີການຊຳລະເງິນ', en: 'Payment Method' },
  confirmPayment: { th: 'ยืนยันการชำระเงิน', la: 'ຢືນຢັນການຊຳລະເງິນ', en: 'Confirm Payment' },
  success: { th: 'ทำรายการสำเร็จ!', la: 'ເຮັດລາຍການສຳເລັດ!', en: 'Success!' },
  successDesc: { th: 'คุณสามารถเริ่มเรียนได้ทันที', la: 'ທ່ານສາມາດເລີ່ມຮຽນໄດ້ທັນທີ', en: 'You can start learning immediately' },
};

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>('th');

  const t = (key: string) => {
    if (!translations[key]) {
      console.warn(`Translation key "${key}" not found.`);
      return key;
    }
    return translations[key][language];
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
