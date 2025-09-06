import { motion } from "framer-motion";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const VisiARiseBlog = () => {
  const blogPosts = [
    {
      title: "THE FUTURE OF AR IN BUSINESS",
      category: "AR TRENDS",
      image: "/placeholder.svg",
      excerpt: "Exploring how augmented reality is revolutionizing business operations and customer experiences."
    },
    {
      title: "VR TRAINING SOLUTIONS",
      category: "INNOVATION",
      image: "/placeholder.svg", 
      excerpt: "Discover how virtual reality is transforming professional training across industries."
    }
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="mb-12"
        >
          <h2 className="text-6xl font-black text-foreground mb-4 tracking-tight">BLOG</h2>
          <div className="w-20 h-1 bg-primary mb-8"></div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {blogPosts.map((post, index) => (
            <motion.div
              key={post.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2, duration: 0.6 }}
              viewport={{ once: true }}
            >
              <Card className="bg-card border-border overflow-hidden group hover:shadow-[0_20px_60px_-10px_rgba(139,69,255,0.3)] transition-all duration-500">
                <div className="h-64 bg-gradient-to-br from-primary/20 to-primary/5 relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(45deg,rgba(139,69,255,0.1)_25%,transparent_25%),linear-gradient(-45deg,rgba(139,69,255,0.1)_25%,transparent_25%)] bg-[size:20px_20px]"></div>
                  <div className="absolute bottom-4 left-4">
                    <span className="bg-primary text-primary-foreground px-3 py-1 text-xs font-bold tracking-wider rounded">
                      {post.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-foreground mb-3 tracking-wide group-hover:text-primary transition-colors duration-300">
                    {post.title}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                    {post.excerpt}
                  </p>
                  <Button 
                    variant="ghost" 
                    className="text-primary hover:bg-primary/10 p-0 h-auto font-semibold tracking-wide"
                  >
                    READ MORE →
                  </Button>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
};

export default VisiARiseBlog;