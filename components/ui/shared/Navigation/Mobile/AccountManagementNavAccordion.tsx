// import { auth } from "@/auth";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { ChevronDown, LogIn, Package, User, UserPlus } from "lucide-react";
import { Session } from "next-auth";
import Link from "next/link";

export default async function AccountManagementNavAccordion({
  session,
}: {
  session: Session | null;
}) {
  if (!session) {
    return (
      <div className="space-y-4 px-4">
        <div className="flex items-center gap-2">
          <User className="h-5 w-5 text-primary" />
          <h3 className="text-lg font-semibold text-right">الحساب</h3>
        </div>

        <Card className="border-dashed border-2 border-gray-300">
          <CardContent className="p-4 text-center space-y-3">
            <div className="text-gray-600 text-sm">
              يرجى تسجيل الدخول للوصول إلى حسابك
            </div>
            <div className="flex flex-col gap-2">
              <Button asChild className="w-full">
                <Link href="/auth/signin" className="flex items-center gap-2">
                  <LogIn className="h-4 w-4" />
                  <span>تسجيل الدخول</span>
                </Link>
              </Button>
              <Button asChild variant="outline" className="w-full">
                <Link href="/auth/signup" className="flex items-center gap-2">
                  <UserPlus className="h-4 w-4" />
                  <span>إنشاء حساب جديد</span>
                </Link>
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4 px-4">
      <div className="flex items-center gap-2">
        <User className="h-5 w-5 text-primary" />
        <h3 className="text-lg font-semibold text-right">إدارة حسابك</h3>
      </div>

      <div className="space-y-2">
        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link href="/user/orders">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 text-right">
                <div className="p-2 bg-blue-100 rounded-lg">
                  <Package className="h-5 w-5 text-blue-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">
                    رؤية طلباتك السابقة
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    تتبع حالة طلباتك وتاريخ الشراء
                  </p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 transform -rotate-90" />
              </div>
            </CardContent>
          </Link>
        </Card>

        <Card className="hover:shadow-md transition-shadow cursor-pointer">
          <Link href="/user/profile">
            <CardContent className="p-4">
              <div className="flex items-center gap-3 text-right">
                <div className="p-2 bg-green-100 rounded-lg">
                  <User className="h-5 w-5 text-green-600" />
                </div>
                <div className="flex-1">
                  <h4 className="font-medium text-gray-900">
                    تغيير بياناتك الشخصية
                  </h4>
                  <p className="text-sm text-gray-500 mt-1">
                    تحديث المعلومات وكلمة المرور
                  </p>
                </div>
                <ChevronDown className="h-4 w-4 text-gray-400 transform -rotate-90" />
              </div>
            </CardContent>
          </Link>
        </Card>
      </div>
    </div>
  );
}
