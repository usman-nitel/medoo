import { PRODUCTS, CATEGORIES } from "@/lib/mockData";
import ProductCard from "@/components/ui/product-card";
import { Button } from "@/components/ui/button";
import { ArrowRight, TrendingUp, ShieldCheck, Zap } from "lucide-react";
import { motion } from "framer-motion";
import { Link } from "wouter";

export default function Home() {
  const heroProduct = PRODUCTS.find(p => p.ad_class === 'CLA_3');
  const featuredProducts = PRODUCTS.filter(p => p.ad_class === 'CLA_2');
  const regularProducts = PRODUCTS.filter(p => !p.ad_class || p.ad_class === 'CLA_1');

  return (
    <div className="flex flex-col gap-12 pb-20">
      
      {/* Hero Section (CLA_3 Spot) */}
      {heroProduct && (
        <section className="relative w-full bg-slate-900 text-white overflow-hidden">
          {/* Abstract Background */}
          <div className="absolute inset-0 opacity-20 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-indigo-500 via-purple-500 to-transparent" />
          
          <div className="container mx-auto px-4 py-20 md:py-32 relative z-10">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <motion.div 
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6 }}
                className="space-y-6"
              >
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-accent text-accent-foreground text-xs font-bold uppercase tracking-wider">
                  <Zap className="h-3 w-3" /> Premium Spotlight
                </div>
                <h1 className="text-4xl md:text-6xl font-bold leading-tight font-heading">
                  {heroProduct.name}
                </h1>
                <p className="text-lg text-gray-300 max-w-lg line-clamp-3">
                  {heroProduct.description}
                </p>
                <div className="flex items-center gap-4 pt-4">
                  <Link href={`/products/${heroProduct.id}`}>
                    <Button size="lg" className="rounded-full px-8 text-base">
                      Buy Now - ${heroProduct.price}
                    </Button>
                  </Link>
                  <Button variant="outline" size="lg" className="rounded-full px-8 text-base bg-transparent text-white border-white/20 hover:bg-white/10">
                    View Details
                  </Button>
                </div>
              </motion.div>

              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="relative hidden md:block"
              >
                <div className="aspect-square rounded-3xl overflow-hidden shadow-2xl border border-white/10 relative z-10 bg-white/5 backdrop-blur-sm p-4">
                  <img 
                    src={heroProduct.image_url} 
                    alt={heroProduct.name} 
                    className="w-full h-full object-cover rounded-2xl"
                  />
                </div>
                {/* Decor elements */}
                <div className="absolute -bottom-10 -left-10 w-40 h-40 bg-accent rounded-full blur-[80px] opacity-40" />
                <div className="absolute -top-10 -right-10 w-40 h-40 bg-primary rounded-full blur-[80px] opacity-40" />
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* Categories Strip */}
      <div className="container mx-auto px-4 -mt-8 relative z-20">
        <div className="bg-card shadow-xl rounded-xl p-6 border flex items-center justify-between gap-4 overflow-x-auto scrollbar-hide">
          {CATEGORIES.map((cat, i) => (
            <Button key={i} variant="ghost" className="whitespace-nowrap rounded-full hover:bg-secondary">
              {cat}
            </Button>
          ))}
        </div>
      </div>

      {/* Featured Section (CLA_2) */}
      <section className="container mx-auto px-4 space-y-8">
        <div className="flex items-center justify-between">
          <div className="space-y-1">
            <h2 className="text-2xl font-bold font-heading">Featured Collections</h2>
            <p className="text-muted-foreground">Handpicked items just for you</p>
          </div>
          <Button variant="ghost" className="gap-2">
            View all <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} featured />
          ))}
        </div>
      </section>

      {/* Trust Banner */}
      <section className="bg-secondary/50 py-16">
        <div className="container mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-8 text-center">
            <div className="flex flex-col items-center gap-4 p-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <ShieldCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Secure Payments</h3>
                <p className="text-muted-foreground text-sm">Protected by industry leading encryption</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 p-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <TrendingUp className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Quality Sellers</h3>
                <p className="text-muted-foreground text-sm">Vetted merchants and authentic products</p>
              </div>
            </div>
            <div className="flex flex-col items-center gap-4 p-4">
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Zap className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Fast Delivery</h3>
                <p className="text-muted-foreground text-sm">Tracked shipping on all orders</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* All Products */}
      <section className="container mx-auto px-4 space-y-8">
        <div className="flex items-center justify-between">
          <h2 className="text-2xl font-bold font-heading">Popular Arrivals</h2>
        </div>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {regularProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
        
        <div className="flex justify-center pt-8">
          <Button variant="outline" size="lg" className="min-w-[200px]">
            Load More Products
          </Button>
        </div>
      </section>

    </div>
  );
}
