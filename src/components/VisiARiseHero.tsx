import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import arCharacter from "@/assets/ar-character.png";

const VisiARiseHero = () => {
  return (
    <section className="min-h-screen bg-gradient-to-br from-background via-secondary/30 to-background relative overflow-hidden">
      {/* Background Grid */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(139,69,255,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(139,69,255,0.1)_1px,transparent_1px)] bg-[size:50px_50px]" />
      
      {/* Main Content */}
      <div className="container mx-auto px-6 pt-20 pb-10 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
          
          {/* Left Content */}
          <motion.div 
            className="space-y-8"
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
            >
              <h1 className="text-7xl lg:text-8xl font-black leading-[0.9] tracking-tight">
                <span className="text-foreground">ADVANCED</span>
                <br />
                <span className="gradient-text glow-effect">AR</span>
                <br />
                <span className="text-foreground">TECHNOLOGIES</span>
              </h1>
            </motion.div>

            <motion.p 
              className="text-xl text-muted-foreground max-w-lg leading-relaxed"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
            >
              DEVELOPING SUSTAINABLE INNOVATIVE 
              TECHNOLOGIES AND ENSURING RAPID DELIVERY
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="pt-4"
            >
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 text-lg font-semibold rounded-none uppercase tracking-wider transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,69,255,0.5)]"
              >
                OUR MISSION
              </Button>
            </motion.div>
          </motion.div>

          {/* Right Content - AR Character */}
          <motion.div 
            className="relative"
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.3, duration: 1, ease: "easeOut" }}
          >
            <div className="relative">
              {/* Glow Effect Background */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/20 via-transparent to-primary/10 blur-3xl transform scale-110" />
              
              {/* AR Character */}
              <motion.img
                src={arCharacter}
                alt="VisiARise AR Technology"
                className="relative z-10 w-full max-w-2xl mx-auto drop-shadow-2xl"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.3 }}
              />
              
              {/* Floating Elements */}
              <motion.div
                className="absolute top-1/4 -left-10 w-4 h-4 bg-primary rounded-full opacity-80"
                animate={{ 
                  y: [0, -20, 0],
                  opacity: [0.8, 1, 0.8]
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              />
              <motion.div
                className="absolute bottom-1/3 -right-8 w-3 h-3 bg-accent rounded-full opacity-60"
                animate={{ 
                  y: [0, 15, 0],
                  opacity: [0.6, 1, 0.6]
                }}
                transition={{ 
                  duration: 2.5,
                  repeat: Infinity,
                  ease: "easeInOut",
                  delay: 1
                }}
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default VisiARiseHero;