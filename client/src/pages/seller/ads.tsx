import SellerLayout from "./layout";
import { useStore } from "@/lib/store";
import { useAuth } from "@/lib/auth";
import { AdClass } from "@/lib/mockData";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Check, Star, Zap, Search } from "lucide-react";

const AD_PLANS = [
  {
    id: "CLA_1",
    title: "Basic Boost",
    price: 9.99,
    duration: "7 Days",
    features: ["Search Result Priority", "Category Listing Boost"],
    icon: Search,
    color: "text-blue-500",
    bg: "bg-blue-500/10"
  },
  {
    id: "CLA_2",
    title: "Featured Product",
    price: 24.99,
    duration: "14 Days",
    features: ["Homepage Featured Section", "High Priority Search", "Category Top Placement"],
    icon: Star,
    color: "text-purple-500",
    bg: "bg-purple-500/10"
  },
  {
    id: "CLA_3",
    title: "Premium Spotlight",
    price: 99.99,
    duration: "30 Days",
    features: ["Homepage Hero Banner", "Highest Search Priority", "Premium Badge", "Large Product Card"],
    icon: Zap,
    color: "text-amber-500",
    bg: "bg-amber-500/10"
  }
];

export default function SellerAds() {
  const { products, promoteProduct } = useStore();
  const { user } = useAuth();
  const { toast } = useToast();
  const [selectedPlan, setSelectedPlan] = useState<typeof AD_PLANS[0] | null>(null);
  const [selectedProductId, setSelectedProductId] = useState<string>("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);

  const myProducts = products.filter(p => p.seller_id === user?.id);

  const handlePromote = () => {
    if (!selectedProductId || !selectedPlan) return;
    
    setIsProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      promoteProduct(selectedProductId, selectedPlan.id as AdClass);
      setIsProcessing(false);
      setIsDialogOpen(false);
      setSelectedProductId("");
      setSelectedPlan(null);
      
      toast({
        title: "Promotion Active!",
        description: `Your product is now promoted with ${selectedPlan.title}.`,
      });
    }, 1500);
  };

  return (
    <SellerLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold font-heading">Ads & Promotion</h1>
          <p className="text-muted-foreground">Boost your sales with our targeted advertising plans.</p>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {AD_PLANS.map((plan) => (
            <Card key={plan.id} className={`relative overflow-hidden transition-all hover:shadow-lg ${selectedPlan?.id === plan.id ? 'ring-2 ring-primary' : ''}`}>
              <CardHeader>
                <div className={`w-12 h-12 rounded-lg ${plan.bg} ${plan.color} flex items-center justify-center mb-4`}>
                  <plan.icon className="h-6 w-6" />
                </div>
                <CardTitle>{plan.title}</CardTitle>
                <CardDescription>{plan.duration} Duration</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="text-3xl font-bold">
                  ${plan.price}
                </div>
                <ul className="space-y-2">
                  {plan.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </CardContent>
              <CardFooter>
                <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
                  <DialogTrigger asChild>
                    <Button 
                      className="w-full" 
                      onClick={() => setSelectedPlan(plan)}
                      variant={plan.id === 'CLA_3' ? 'default' : 'outline'}
                    >
                      Select {plan.title}
                    </Button>
                  </DialogTrigger>
                  <DialogContent>
                    <DialogHeader>
                      <DialogTitle>Promote Product</DialogTitle>
                      <DialogDescription>
                        Select a product to promote with the {selectedPlan?.title} plan.
                      </DialogDescription>
                    </DialogHeader>
                    
                    <div className="py-4 space-y-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Select Product</label>
                        <Select value={selectedProductId} onValueChange={setSelectedProductId}>
                          <SelectTrigger>
                            <SelectValue placeholder="Choose a product..." />
                          </SelectTrigger>
                          <SelectContent>
                            {myProducts.map(p => (
                              <SelectItem key={p.id} value={p.id}>
                                {p.name} (${p.price})
                              </SelectItem>
                            ))}
                          </SelectContent>
                        </Select>
                      </div>
                      
                      {selectedProductId && (
                        <div className="rounded-lg bg-secondary/50 p-4 flex items-center justify-between">
                          <div>
                            <p className="font-medium">Total to Pay</p>
                            <p className="text-xs text-muted-foreground">Includes taxes</p>
                          </div>
                          <div className="text-xl font-bold">
                            ${selectedPlan?.price}
                          </div>
                        </div>
                      )}
                    </div>

                    <DialogFooter>
                      <Button variant="outline" onClick={() => setIsDialogOpen(false)}>Cancel</Button>
                      <Button onClick={handlePromote} disabled={!selectedProductId || isProcessing}>
                        {isProcessing ? "Processing Payment..." : "Pay & Activate"}
                      </Button>
                    </DialogFooter>
                  </DialogContent>
                </Dialog>
              </CardFooter>
            </Card>
          ))}
        </div>

        {/* Active Ads Section */}
        <div className="space-y-4">
          <h2 className="text-xl font-bold">Your Active Promotions</h2>
          <div className="grid gap-4">
            {myProducts.filter(p => p.ad_class).length > 0 ? (
              myProducts.filter(p => p.ad_class).map(product => {
                const plan = AD_PLANS.find(p => p.id === product.ad_class);
                return (
                  <Card key={product.id} className="flex flex-col sm:flex-row items-center p-4 gap-4">
                    <div className="h-16 w-16 bg-secondary rounded overflow-hidden shrink-0">
                      <img src={product.image_url} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-1 text-center sm:text-left">
                      <h3 className="font-medium">{product.name}</h3>
                      <p className="text-sm text-muted-foreground">Promoted with {plan?.title}</p>
                    </div>
                    <Badge className={`${plan?.bg} ${plan?.color} border-0`}>
                      Active
                    </Badge>
                    <Button variant="ghost" size="sm" onClick={() => promoteProduct(product.id, null)}>
                      Cancel
                    </Button>
                  </Card>
                );
              })
            ) : (
              <p className="text-muted-foreground text-sm">No active promotions running.</p>
            )}
          </div>
        </div>
      </div>
    </SellerLayout>
  );
}
