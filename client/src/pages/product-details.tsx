import { useParams, Link } from "wouter";
import { useStore } from "@/lib/store";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Star, Truck, ShieldCheck, ShoppingCart, Check } from "lucide-react";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import NotFound from "@/pages/not-found";
import { useToast } from "@/hooks/use-toast";

export default function ProductDetails() {
  const { id } = useParams();
  const { products, addToCart } = useStore();
  const { toast } = useToast();
  const product = products.find(p => p.id === id);

  if (!product) return <NotFound />;

  const handleAddToCart = () => {
    addToCart(product);
    toast({
      title: "Added to Cart",
      description: `${product.name} has been added to your cart.`,
    });
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-8 lg:gap-12">
          {/* Image Gallery */}
          <div className="space-y-4">
            <div className="aspect-square rounded-xl overflow-hidden border bg-white shadow-sm">
              <img 
                src={product.image_url} 
                alt={product.name} 
                className="w-full h-full object-contain p-4 hover:scale-105 transition-transform duration-500"
              />
            </div>
            <div className="grid grid-cols-4 gap-4">
               {[1,2,3,4].map((i) => (
                 <div key={i} className="aspect-square rounded-lg border overflow-hidden cursor-pointer hover:border-primary">
                    <img src={product.image_url} className="w-full h-full object-cover opacity-70 hover:opacity-100" />
                 </div>
               ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Badge variant="secondary">{product.category}</Badge>
                {product.ad_class === 'CLA_3' && <Badge className="bg-accent text-accent-foreground">Premium Choice</Badge>}
              </div>
              <h1 className="text-3xl md:text-4xl font-bold font-heading text-foreground mb-2">
                {product.name}
              </h1>
              <div className="flex items-center gap-4">
                <div className="flex items-center text-amber-500">
                  <Star className="fill-current w-5 h-5" />
                  <span className="font-bold ml-1 text-foreground">{product.rating}</span>
                  <span className="text-muted-foreground text-sm ml-1">({product.reviews} reviews)</span>
                </div>
                <Separator orientation="vertical" className="h-4" />
                <span className="text-sm text-muted-foreground">Sold by <span className="text-primary font-medium underline">Seller {product.seller_id}</span></span>
              </div>
            </div>

            <div className="text-4xl font-bold text-primary">
              ${product.price.toFixed(2)}
            </div>

            <p className="text-muted-foreground leading-relaxed text-lg">
              {product.description}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 pt-4">
              <Button size="lg" className="flex-1 gap-2 text-lg h-14" onClick={handleAddToCart}>
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </Button>
              <Button size="lg" variant="outline" className="h-14">
                Buy Now
              </Button>
            </div>

            <div className="grid grid-cols-2 gap-4 pt-8">
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium">Free Shipping</h4>
                  <p className="text-sm text-muted-foreground">On orders over $100</p>
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center text-primary shrink-0">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <div>
                  <h4 className="font-medium">Buyer Protection</h4>
                  <p className="text-sm text-muted-foreground">30-day money back guarantee</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
