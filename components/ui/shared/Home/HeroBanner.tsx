// import { Button } from "@/components/ui/button";
// import Link from "next/link";
// import { ArrowLeft } from "lucide-react";
import heroImage from "@/public/images/Hero-Banner.jpg";
import Image from "next/image";

const HeroBanner = () => {
  return (
    <section className="relative h-screen min-h-[400px] flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <Image
        src={heroImage}
        alt="صورة بانر الحمام"
        fill
        className="object-cover object-center z-0"
        priority
      />

      {/* Dark Overlay - Much stronger for better text visibility */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-16 leading-tight drop-shadow-lg">
            <span className="block">عيش الحياة الفندقية</span>
            <span className="block text-primary">برفاهية في منزلك</span>
          </h1>

          <p className="text-xl md:text-2xl text-gray-100 mb-8 max-w-2xl mx-auto drop-shadow-md">
            اكتشف أفضل خامات السباكة، الكهرباء، ومواد البناء مع شوقي جروب
          </p>

          {/* <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link href="/inspiration">
              <Button size="lg" className="text-lg px-8 py-6 shadow-luxury  ">
                اكتشف مشاريعنا
                <ArrowLeft className="mr-2 h-5 w-5" />
              </Button>
            </Link>

            <Link href="/projects">
              <Button
                variant="outline"
                size="lg"
                className="text-lg px-8 py-6 "
              >
                تصفح المعرض
              </Button>
            </Link>
          </div> */}
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce z-20">
        <div className="w-6 h-10 border-2 border-white rounded-full flex justify-center">
          <div className="w-1 h-3 bg-white rounded-full mt-2 animate-pulse"></div>
        </div>
      </div>
    </section>
  );
};

export default HeroBanner;
