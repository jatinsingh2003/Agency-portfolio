import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";
import { ServiceCard } from "@/components/ServiceCard";
import { ArrowRight, Instagram, Globe, Calendar, TrendingUp } from "lucide-react";
import { Link } from "wouter";
import { motion } from "framer-motion";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-body selection:bg-accent/20">
      <Navigation />

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 md:pt-48 md:pb-32 overflow-hidden">
        <div className="absolute top-0 right-0 -z-10 w-1/2 h-full bg-secondary/30 rounded-l-[100px] hidden lg:block" />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-accent/10 text-accent text-sm font-semibold mb-6">
                <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
                <span>Specialized for Hospitality</span>
              </div>
              <h1 className="text-5xl md:text-7xl font-display font-semibold leading-tight text-primary mb-6">
                Helping <span className="text-accent italic">cafés</span> & restaurants grow online.
              </h1>
              <p className="text-xl text-muted-foreground mb-8 max-w-lg leading-relaxed">
                We craft beautiful websites and engaging monthly content so you can focus on serving great food and coffee.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/contact">
                  <button className="px-8 py-4 rounded-xl bg-primary text-primary-foreground font-semibold shadow-xl shadow-primary/25 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2">
                    <span>Book a Strategy Call</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </Link>
                <Link href="/services">
                  <button className="px-8 py-4 rounded-xl bg-white border border-border text-foreground font-semibold hover:bg-secondary hover:border-secondary transition-all duration-300">
                    View Our Services
                  </button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl shadow-primary/10 aspect-[4/3] md:aspect-[3/2] z-10">
                {/* latte art coffee shop counter */}
                <img 
                  src="https://images.unsplash.com/photo-1509042239860-f550ce710b93?auto=format&fit=crop&q=80&w=1600" 
                  alt="Modern coffee shop interior" 
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white max-w-xs">
                  <p className="font-display text-xl font-bold">The Daily Grind</p>
                  <p className="text-sm opacity-90">+45% customer growth in 3 months</p>
                </div>
              </div>
              
              {/* Decorative elements */}
              <div className="absolute -bottom-8 -left-8 w-24 h-24 bg-accent rounded-full -z-10 blur-2xl opacity-20" />
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary rounded-full -z-10 blur-3xl opacity-10" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Snapshot */}
      <section className="py-24 bg-white relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-4xl font-display font-bold mb-4">Everything you need to grow</h2>
            <p className="text-muted-foreground text-lg">
              A simple, powerful monthly package designed specifically for the hospitality industry.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <ServiceCard 
              icon={Globe}
              title="Custom Website"
              description="A stunning, mobile-optimized website that showcases your menu, location, and atmosphere perfectly."
              delay={0}
            />
            <ServiceCard 
              icon={Instagram}
              title="4 Reels Per Month"
              description="High-quality, engaging video content filmed on-site to keep your social media buzzing and growing."
              delay={0.1}
            />
            <ServiceCard 
              icon={TrendingUp}
              title="Growth Strategy"
              description="Monthly analytics reports and strategy sessions to ensure we're reaching your target customers."
              delay={0.2}
            />
          </div>
        </div>
      </section>

      {/* Demo Project */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-2 lg:order-1"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border-4 border-white transform rotate-2 hover:rotate-0 transition-transform duration-500">
                {/* minimalist restaurant website design */}
                <img 
                  src="https://images.unsplash.com/photo-1559339352-11d035aa65de?auto=format&fit=crop&q=80&w=1600" 
                  alt="Restaurant website demo" 
                  className="w-full h-auto"
                />
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="order-1 lg:order-2"
            >
              <h3 className="text-3xl font-display font-bold mb-6">See what's possible</h3>
              <p className="text-lg text-muted-foreground mb-6">
                This is "Lumina Café" — a concept brand we built to showcase our design philosophy. Clean lines, appetizing imagery, and seamless reservations.
              </p>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center space-x-3">
                  <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">✓</div>
                  <span className="font-medium">Mobile-first design</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">✓</div>
                  <span className="font-medium">Integrated reservation system</span>
                </li>
                <li className="flex items-center space-x-3">
                  <div className="h-6 w-6 rounded-full bg-accent/10 flex items-center justify-center text-accent">✓</div>
                  <span className="font-medium">SEO optimized for local search</span>
                </li>
              </ul>
              <button className="text-accent font-bold text-lg hover:underline decoration-2 underline-offset-4 flex items-center space-x-2">
                <span>View Live Demo</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary text-primary-foreground relative overflow-hidden">
        {/* Abstract shapes */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-white/5 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-accent/20 rounded-full blur-3xl translate-y-1/2 -translate-x-1/2" />

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Ready to transform your brand?</h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Book a free 15-minute discovery call. We'll discuss your goals and how we can help you fill more tables.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact">
              <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-accent text-white font-bold text-lg shadow-lg hover:bg-accent/90 transition-all duration-300 flex items-center justify-center space-x-2">
                <Calendar className="h-5 w-5" />
                <span>Book a Free Call</span>
              </button>
            </Link>
            <Link href="/services">
              <button className="w-full sm:w-auto px-8 py-4 rounded-xl bg-white/10 text-white font-bold text-lg hover:bg-white/20 backdrop-blur-sm transition-all duration-300">
                Learn More
              </button>
            </Link>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
