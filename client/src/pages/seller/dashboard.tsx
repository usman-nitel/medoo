import SellerLayout from "./layout";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { DollarSign, Package, Megaphone, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export default function SellerDashboard() {
  const { products } = useStore();
  const { user } = useAuth();

  // Filter products for this seller (mock logic: all products are "mine" for demo if not strictly filtered, but let's filter by ID for realism if we had it. 
  // Since mockData uses 'sell_1' etc, and our auth user is 'sell_1', let's filter.
  const myProducts = products.filter(p => p.seller_id === user?.id);
  const activeAds = myProducts.filter(p => p.ad_class !== null).length;
  
  // Mock sales data
  const totalSales = 12450.00;
  const totalOrders = 45;

  return (
    <SellerLayout>
      <div className="space-y-8">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold font-heading">Dashboard</h1>
            <p className="text-muted-foreground">Welcome back, {user?.name}. Here's what's happening today.</p>
          </div>
          <div className="flex gap-2">
            <Link href="/seller/products/new">
              <Button>Add New Product</Button>
            </Link>
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">${totalSales.toLocaleString()}</div>
              <p className="text-xs text-muted-foreground">+20.1% from last month</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Products</CardTitle>
              <Package className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{myProducts.length}</div>
              <p className="text-xs text-muted-foreground">+2 new this week</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Active Ads</CardTitle>
              <Megaphone className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-accent-foreground">{activeAds}</div>
              <p className="text-xs text-muted-foreground">Generating 45% more views</p>
            </CardContent>
          </Card>
          
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Pending Orders</CardTitle>
              <TrendingUp className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">12</div>
              <p className="text-xs text-muted-foreground">Needs shipping</p>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity / Tables can go here */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
          <Card className="col-span-4">
            <CardHeader>
              <CardTitle>Recent Sales</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] flex items-center justify-center border rounded border-dashed text-muted-foreground">
                Chart Placeholder
              </div>
            </CardContent>
          </Card>
          
          <Card className="col-span-3">
             <CardHeader>
              <CardTitle>Top Products</CardTitle>
            </CardHeader>
            <CardContent>
               <div className="space-y-4">
                 {myProducts.slice(0, 3).map(product => (
                   <div key={product.id} className="flex items-center gap-4">
                     <div className="h-10 w-10 rounded bg-secondary overflow-hidden">
                       <img src={product.image_url} className="h-full w-full object-cover" />
                     </div>
                     <div className="flex-1 overflow-hidden">
                       <p className="text-sm font-medium truncate">{product.name}</p>
                       <p className="text-xs text-muted-foreground">${product.price}</p>
                     </div>
                     <div className="text-sm font-bold ml-auto">
                       {product.stock_quantity > 0 ? 'In Stock' : 'Out'}
                     </div>
                   </div>
                 ))}
               </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </SellerLayout>
  );
}
