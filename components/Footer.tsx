"use client";

import {
  Facebook,
  Instagram,
  Youtube,
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  Truck,
  Star,
  Award,
  Users,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";

// Custom TikTok Icon Component
function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-.04-.1z" />
    </svg>
  );
}

export default function YellowThemedFooter() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Main Footer Content */}
      <div className="bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 py-12 px-6">
        <div className=" mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info & Logo */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <Image
                src="/images/shawky_logo.png"
                alt="Shawky Group Logo"
                width={160}
                height={50}
                className="object-contain mb-4"
              />
              <p className="text-gray-400 text-sm leading-relaxed">
                شوقي جروب – نمنحك لمسة فندقية بمعايير لا تُضاهى
              </p>
            </div>

            {/* Social Media */}
            <div>
              <h3 className="text-white font-semibold mb-4 text-lg">
                تابعنا على
              </h3>
              <div className="flex gap-3">
                <SocialIcon
                  href="https://youtube.com/@shawky_group?si=mNqc4ocHz33c_nzc"
                  label="YouTube"
                >
                  <Youtube className="w-5 h-5" />
                </SocialIcon>
                <SocialIcon
                  href="https://www.instagram.com/shawkygroup01?igsh=MW84MDExNmZxaXJqYQ=="
                  label="Instagram"
                >
                  <Instagram className="w-5 h-5" />
                </SocialIcon>
                <SocialIcon
                  href="https://www.tiktok.com/@shawkygroup10?_t=ZS-8yb6Ga7DP0a&_r=1"
                  label="TikTok"
                >
                  <TikTokIcon className="w-5 h-5" />
                </SocialIcon>
                <SocialIcon
                  href="https://www.facebook.com/share/1HhG6MejBp/?mibextid=wwXIfr"
                  label="Facebook"
                >
                  <Facebook className="w-5 h-5" />
                </SocialIcon>
              </div>
            </div>
          </div>

          {/* Why Choose Us - Creative Section */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg border-b border-primary/30 pb-2">
              لماذا نحن؟
            </h3>
            <div className="space-y-4">
              <FeatureItem icon={<Shield className="w-5 h-5" />}>
                ضمان الجودة العالية
              </FeatureItem>
              <FeatureItem icon={<Truck className="w-5 h-5" />}>
                توصيل سريع ومجاني
              </FeatureItem>
              <FeatureItem icon={<Star className="w-5 h-5" />}>
                خدمة عملاء متميزة
              </FeatureItem>
              <FeatureItem icon={<Award className="w-5 h-5" />}>
                أفضل الأسعار في السوق
              </FeatureItem>
              <FeatureItem icon={<Users className="w-5 h-5" />}>
                فريق خبراء متخصص
              </FeatureItem>
              <FeatureItem icon={<Clock className="w-5 h-5" />}>
                متاح 24/7 لخدمتكم
              </FeatureItem>
            </div>
          </div>

          {/* Popular Categories */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg border-b border-primary/30 pb-2">
              الأكثر طلباً
            </h3>
            <ul className="space-y-3">
              <CategoryLink href="/category/building-materials">
                مواد البناء
              </CategoryLink>
              <CategoryLink href="/category/mixers">الخلاطات</CategoryLink>
              <CategoryLink href="/category/sanitaryware">
                الأدوات الصحية
              </CategoryLink>
              <CategoryLink href="/category/electrical-supplies">
                مستلزمات الكهرباء
              </CategoryLink>
              <CategoryLink href="/category/tools">
                الأدوات والمعدات
              </CategoryLink>
              <CategoryLink href="/category/paints">
                الدهانات والطلاء
              </CategoryLink>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-semibold mb-6 text-lg border-b border-primary/30 pb-2">
              تواصل معنا
            </h3>
            <div className="space-y-4">
              <ContactItem icon={<Phone className="w-5 h-5" />}>
                <div>
                  <p className="font-medium text-white">رقم الشركة</p>
                  <a
                    href="tel:+201212239999"
                    className="text-primary font-semibold hover:text-primary-hover transition-colors cursor-pointer"
                    dir="ltr"
                  >
                    01212239999
                  </a>
                </div>
              </ContactItem>

              <ContactItem icon={<Phone className="w-5 h-5" />}>
                <div>
                  <p className="font-medium text-white">الخط الساخن</p>
                  <a
                    href="tel:19425"
                    className="text-primary font-semibold hover:text-primary-hover transition-colors cursor-pointer"
                    dir="ltr"
                  >
                    19425
                  </a>
                </div>
              </ContactItem>

              <ContactItem icon={<Mail className="w-5 h-5" />}>
                <div>
                  <p className="font-medium text-white">البريد الإلكتروني</p>
                  <a
                    href="mailto:admin@shawkygroup.com"
                    className="text-primary font-semibold hover:text-primary-hover transition-colors cursor-pointer break-all"
                  >
                    admin@shawkygroup.com
                  </a>
                </div>
              </ContactItem>

              <ContactItem icon={<MapPin className="w-5 h-5" />}>
                <div>
                  <p className="font-medium text-white">العنوان</p>
                  <a
                    href="https://maps.google.com/?q=المقطم+الهضبه+الوسطى+الحى+الخامس+شارع+كليه+صيدله+شركه+مهندسين+مصر+Cairo+Egypt"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-400 hover:text-primary text-sm transition-colors cursor-pointer leading-relaxed"
                  >
                    المقطم - الهضبه الوسطى - الحى الخامس
                    <br />
                    شارع كليه صيدله - شركه مهندسين مصر
                    <br />
                    القاهرة، مصر
                  </a>
                </div>
              </ContactItem>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="bg-gray-950 border-t border-gray-800 py-6 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 bg-primary rounded-full flex items-center justify-center shadow-lg">
              <span className="text-black font-bold text-lg">ش</span>
            </div>
            <div>
              <p className="text-white font-semibold">مجموعة شوقي</p>
              <p className="text-primary text-xs font-medium">جودة تثق بها</p>
            </div>
          </div>

          <div className="text-center">
            <p className="text-gray-400 text-sm">
              جميع الحقوق محفوظة &copy; {new Date().getFullYear()} مجموعة شوقي
            </p>
          </div>

          <div className="text-sm text-gray-400">
            شوقي جروب في خدمتك منذ أكثر من 8 سنوات
          </div>
        </div>
      </div>
    </footer>
  );
}

// Social Media Icon Component with Yellow Theme
function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <Link
      href={href}
      aria-label={label}
      target="_blank"
      rel="noopener noreferrer"
      className="
        p-3 rounded-full transition-all duration-300 transform hover:scale-110 hover:shadow-lg
        bg-gray-700 text-gray-300 hover:bg-primary hover:text-black
      "
    >
      {children}
    </Link>
  );
}

// Contact Item Component
function ContactItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-3">
      <div className="text-primary mt-1 flex-shrink-0">{icon}</div>
      <div className="flex-1">{children}</div>
    </div>
  );
}

// Feature Item Component (for Why Choose Us section)
function FeatureItem({
  icon,
  children,
}: {
  icon: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 group">
      <div className="text-primary flex-shrink-0 p-2 bg-primary/10 rounded-lg group-hover:bg-primary/20 transition-colors">
        {icon}
      </div>
      <span className="text-gray-300 text-sm group-hover:text-white transition-colors">
        {children}
      </span>
    </div>
  );
}

// Category Link Component
function CategoryLink({
  href,
  children,
}: {
  href: string;
  children: React.ReactNode;
}) {
  return (
    <li>
      <Link
        href={href}
        className="text-gray-400 hover:text-primary transition-colors duration-200 text-sm flex items-center gap-2 group"
      >
        <span className="w-2 h-2 bg-primary rounded-full opacity-60 group-hover:opacity-100 transition-opacity"></span>
        {children}
        <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-primary">
          →
        </span>
      </Link>
    </li>
  );
}
