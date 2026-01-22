import { Link, useLocation } from "wouter";
import { useAuth } from "@/lib/auth";
import { cn } from "@/lib/utils";
import { 
  LayoutDashboard, 
  Package, 
  Megaphone, 
  ShoppingBag, 
  Settings, 
  LogOut,
  Store
} from "lucide-react";
import { Button } from "@/components/ui/button";

export default function SellerLayout({ children }: { children: React.ReactNode }) {
  const [location, setLocation] = useLocation();
  const { logout, user } = useAuth();

  const sidebarItems = [
    { icon: LayoutDashboard, label: "Overview", href: "/seller/dashboard" },
    { icon: Package, label: "Products", href: "/seller/products" },
    { icon: Megaphone, label: "Ads & Promotion", href: "/seller/ads" },
    { icon: ShoppingBag, label: "Orders", href: "/seller/orders" },
    { icon: Settings, label: "Settings", href: "/seller/settings" },
  ];

  return (
    <div className="min-h-screen flex bg-muted/20">
      {/* Sidebar */}
      <aside className="w-64 bg-card border-r fixed h-full hidden md:flex flex-col">
        <div className="h-16 flex items-center px-6 border-b">
          <Link href="/" className="flex items-center gap-2 font-bold text-xl text-primary font-heading">
            <Store className="h-6 w-6" />
            <span>Seller Center</span>
          </Link>
        </div>

        <div className="flex-1 py-6 px-3 space-y-1">
          {sidebarItems.map((item) => {
            const isActive = location === item.href;
            return (
              <Button
                key={item.href}
                variant={isActive ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start gap-3", 
                  isActive && "bg-primary/10 text-primary hover:bg-primary/15"
                )}
                onClick={() => setLocation(item.href)}
              >
                <item.icon className="h-4 w-4" />
                {item.label}
              </Button>
            );
          })}
        </div>

        <div className="p-4 border-t">
          <div className="flex items-center gap-3 mb-4 px-2">
            <div className="h-8 w-8 rounded-full bg-primary/20 overflow-hidden">
               <img src={user?.avatar} alt="User" className="h-full w-full object-cover" />
            </div>
            <div className="overflow-hidden">
              <p className="text-sm font-medium truncate">{user?.name}</p>
              <p className="text-xs text-muted-foreground truncate">{user?.email}</p>
            </div>
          </div>
          <Button variant="outline" className="w-full justify-start gap-2 text-destructive hover:text-destructive" onClick={() => logout()}>
            <LogOut className="h-4 w-4" />
            Log out
          </Button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 md:ml-64 p-8">
        {children}
      </main>
    </div>
  );
}
