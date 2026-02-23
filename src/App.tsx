/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion, useScroll, useTransform } from "motion/react";
import { 
  MapPin, 
  Phone, 
  Clock, 
  Star, 
  ChevronRight, 
  Menu as MenuIcon, 
  X,
  UtensilsCrossed,
  Award,
  Users
} from "lucide-react";
import { useState, useRef } from "react";
import { Logo } from "./components/Logo";

const MENU_CATEGORIES = [
  {
    name: "Mandi Specialties",
    items: [
      { name: "Mixed Platter Mandi", price: "₹1299", description: "Chicken (2), Mutton (1), Fish (1), Prawns (200gms) Platter Mandi", popular: true },
      { name: "Mandi Grills Spl Double Decker", price: "₹1299", description: "Tandoori Chicken (2), Chicken Tikka BC (4), Nawabi Kabab BC (4)" },
      { name: "Star Mandi", price: "₹1199", description: "Chicken (1), Mutton (1), Fish (1), Prawns (200gms) Platter Mandi" },
      { name: "Chicken Mixed Mandi (1+1)", price: "₹449", description: "1 PC Chicken Fry & 1 PC Juicy Chicken" },
      { name: "Mutton Mixed Mandi (1+1)", price: "₹729", description: "1 PC Mutton Fry & 1 PC Juicy Mutton" },
      { name: "Mixed Mandi (1+1)", price: "₹649", description: "1 PC Chicken Fry & 1 PC Mutton Fry Mandi" }
    ]
  },
  {
    name: "Mutton Mandi",
    items: [
      { name: "Mutton Mandi Jumbo (4Pcs) Juicy", price: "₹1449", description: "Large platter with 4 pieces of succulent juicy mutton." },
      { name: "Mutton Mandi Jumbo (4Pcs) Try", price: "₹1399", description: "Large platter with 4 pieces of crispy fried mutton." },
      { name: "Mutton Mandi Half (2Pcs) Juicy", price: "₹769", description: "Half platter with 2 pieces of succulent juicy mutton." },
      { name: "Mutton Mandi Half (2Pcs) Try", price: "₹699", description: "Half platter with 2 pieces of crispy fried mutton." },
      { name: "Mutton Mandi (1Pc) Juicy", price: "₹409", description: "Single piece of succulent juicy mutton with mandi rice." },
      { name: "Mutton Mandi (1Pc) Try", price: "₹379", description: "Single piece of crispy fried mutton with mandi rice." }
    ]
  },
  {
    name: "Chicken Mandi",
    items: [
      { name: "Chicken Mandi Half (2Pcs) Juicy", price: "₹479", description: "Half platter with 2 pieces of succulent juicy chicken." },
      { name: "Chicken Mandi Half (2Pcs) Try", price: "₹429", description: "Half platter with 2 pieces of crispy fried chicken." },
      { name: "Chicken Mandi (1Pc) Juicy", price: "₹279", description: "Single piece of succulent juicy chicken with mandi rice." },
      { name: "Chicken Mandi (1Pc) Try", price: "₹249", description: "Single piece of crispy fried chicken with mandi rice." },
      { name: "Chicken Al-Faham Mandi (1Pc)", price: "₹349", description: "Arabic grilled chicken with authentic spices." },
      { name: "Tandoori Chicken Mandi (1Pc)", price: "₹349", description: "Classic tandoori chicken served with mandi rice." }
    ]
  },
  {
    name: "Non-Veg Starters",
    items: [
      { name: "Hot Honey Chicken", price: "₹269", description: "Crispy chicken tossed in a spicy honey glaze.", popular: true },
      { name: "Madurai Chicken Pakoda", price: "₹269", description: "Traditional South Indian style chicken pakoda." },
      { name: "Chicken Lollipop (5pc)", price: "₹269", description: "Classic chicken lollipops served with spicy dip." },
      { name: "Chicken Wings (8pc)", price: "₹269", description: "Juicy chicken wings seasoned to perfection." },
      { name: "Tom Yum Chicken", price: "₹269", description: "Spicy and tangy Thai-inspired chicken starter." }
    ]
  },
  {
    name: "Veg Starters",
    items: [
      { name: "Paneer Manchuria", price: "₹249", description: "Cubes of paneer tossed in a tangy manchurian sauce." },
      { name: "Gobi 65", price: "₹239", description: "Spicy and crispy cauliflower florets." },
      { name: "Chilli Mushroom", price: "₹219", description: "Mushrooms sautéed with bell peppers and chillies." },
      { name: "Potato Wedges", price: "₹179", description: "Crispy golden potato wedges with seasoning." },
      { name: "Crispy Veg", price: "₹199", description: "Assorted vegetables fried to a perfect crunch." }
    ]
  },
  {
    name: "Curries",
    items: [
      { name: "Mutton Masala", price: "₹349", description: "Rich and spicy mutton curry cooked in traditional style." },
      { name: "Butter Chicken BC", price: "₹249", description: "Creamy and mildly spiced chicken curry." },
      { name: "Kaju Paneer", price: "₹249", description: "Paneer cubes cooked in a rich cashew-based gravy." },
      { name: "Dal Fry", price: "₹149", description: "Yellow lentils tempered with spices and ghee." }
    ]
  }
];

const REVIEWS = [
  { name: "Navya Reddy", rating: 5, text: "Hot honey chicken for starters is really gud! The ambience is fantastic for family gatherings.", date: "1 month ago" },
  { name: "Gulam Mohammad", rating: 4, text: "The Mandi flavors are authentic. Great place in Nalgonda for biryani lovers.", date: "3 months ago" },
  { name: "Local Guide", rating: 5, text: "Tasty food and good service with great ambience. Highly recommended!", date: "2 weeks ago" }
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [showFullMenu, setShowFullMenu] = useState(false);
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <div className="min-h-screen bg-[#0a0a0a] selection:bg-gold selection:text-black">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 glass-panel border-b border-white/5">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <Logo className="h-14" />
          
          <div className="hidden md:flex items-center space-x-10">
            {["Home", "Menu", "About", "Reviews", "Contact"].map((item) => (
              <a 
                key={item} 
                href={`#${item.toLowerCase()}`} 
                className="text-sm uppercase tracking-widest font-medium hover:text-gold transition-colors"
              >
                {item}
              </a>
            ))}
            <a 
              href="#menu"
              className="bg-gold text-black px-6 py-2 rounded-full text-sm font-bold uppercase tracking-wider hover:bg-white transition-all transform hover:scale-105 text-center"
            >
              Order Now
            </a>
          </div>

          <button 
            className="md:hidden text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={28} /> : <MenuIcon size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <motion.div 
        initial={false}
        animate={isMenuOpen ? { x: 0 } : { x: "100%" }}
        className="fixed inset-0 z-40 bg-black flex flex-col items-center justify-center space-y-8 md:hidden"
      >
        {["Home", "Menu", "About", "Reviews", "Contact"].map((item) => (
          <a 
            key={item} 
            href={`#${item.toLowerCase()}`} 
            onClick={() => setIsMenuOpen(false)}
            className="text-3xl font-serif italic text-white hover:text-gold"
          >
            {item}
          </a>
        ))}
        <a 
          href="#menu"
          onClick={() => setIsMenuOpen(false)}
          className="bg-gold text-black px-10 py-4 rounded-full text-lg font-bold uppercase tracking-wider text-center"
        >
          Order Now
        </a>
      </motion.div>

      {/* Hero Section */}
      <section id="home" ref={heroRef} className="relative h-screen flex items-center justify-center overflow-hidden">
        <motion.div style={{ y, opacity }} className="absolute inset-0 z-0">
          <img 
            src="https://picsum.photos/seed/restaurant-mandi/1920/1080?blur=2" 
            alt="Mandi Grills Background" 
            className="w-full h-full object-cover opacity-40"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-transparent to-[#0a0a0a]" />
        </motion.div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold uppercase tracking-[0.3em] text-sm font-semibold mb-4 block">
              Flavours of Royalty
            </span>
            <h1 className="text-6xl md:text-8xl font-serif italic mb-6 leading-tight">
              Experience the <br />
              <span className="text-gold">Art of Mandi</span>
            </h1>
            <p className="text-lg md:text-xl text-white/70 font-light max-w-2xl mx-auto mb-10 leading-relaxed">
              Discover the authentic taste of slow-cooked perfection in the heart of Nalgonda. 
              Where tradition meets luxury.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
              <a 
                href="#menu" 
                className="bg-gold text-black px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest hover:bg-white transition-all transform hover:scale-105 w-full sm:w-auto text-center"
              >
                View Our Menu
              </a>
              <a 
                href="#contact"
                className="border border-white/20 hover:border-gold px-10 py-4 rounded-full text-sm font-bold uppercase tracking-widest transition-all w-full sm:w-auto text-center"
              >
                Book a Table
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div 
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/30"
        >
          <div className="w-px h-20 bg-gradient-to-b from-gold to-transparent mx-auto" />
        </motion.div>
      </section>

      {/* Stats/Features */}
      <section className="py-20 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-12">
          {[
            { icon: <UtensilsCrossed className="text-gold" />, title: "Authentic Recipes", desc: "Traditional spices sourced directly from their origins." },
            { icon: <Award className="text-gold" />, title: "5-Star Ambience", desc: "A premium dining environment designed for comfort and elegance." },
            { icon: <Users className="text-gold" />, title: "Family Focused", desc: "The perfect destination for your special family gatherings." }
          ].map((feature, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.2 }}
              className="text-center"
            >
              <div className="mb-4 flex justify-center">{feature.icon}</div>
              <h3 className="text-xl font-serif italic mb-2">{feature.title}</h3>
              <p className="text-white/50 text-sm leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Menu Section */}
      <section id="menu" className="py-32 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-gold uppercase tracking-widest text-xs font-bold mb-4 block">Our Culinary Selection</span>
            <h2 className="text-5xl md:text-6xl font-serif italic">The Menu</h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
            {(showFullMenu 
              ? MENU_CATEGORIES 
              : MENU_CATEGORIES.map(cat => ({
                  ...cat,
                  items: cat.items.filter(item => item.popular)
                })).filter(cat => cat.items.length > 0)
            ).map((category, idx) => (
              <motion.div 
                key={category.name}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5 }}
                className="space-y-10"
              >
                <h3 className="text-2xl font-serif italic border-b border-gold/30 pb-4 flex items-center">
                  <span className="text-gold mr-4">0{idx + 1}</span>
                  {category.name}
                </h3>
                <div className="space-y-8">
                  {category.items.map((item) => (
                    <motion.div 
                      key={item.name} 
                      layout
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="group cursor-pointer"
                    >
                      <div className="flex justify-between items-end mb-2">
                        <h4 className="text-xl font-medium group-hover:text-gold transition-colors flex items-center">
                          {item.name}
                          {item.popular && (
                            <span className="ml-3 text-[10px] bg-gold/10 text-gold px-2 py-0.5 rounded-full uppercase tracking-tighter">Popular</span>
                          )}
                        </h4>
                        <div className="flex-grow border-b border-white/5 mx-4 mb-1.5" />
                        <span className="text-gold font-serif italic">{item.price}</span>
                      </div>
                      <p className="text-white/40 text-sm leading-relaxed max-w-md">{item.description}</p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-20 text-center">
            <button 
              onClick={() => setShowFullMenu(!showFullMenu)}
              className="group flex items-center mx-auto text-gold uppercase tracking-widest text-sm font-bold hover:text-white transition-colors"
            >
              {showFullMenu ? "Show Best Sellers" : "View Full Menu"} 
              <ChevronRight className={`ml-2 transition-transform ${showFullMenu ? '-rotate-90' : 'group-hover:translate-x-1'}`} />
            </button>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-32 relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden">
              <img 
                src="https://picsum.photos/seed/mandi-interior/800/1000" 
                alt="Restaurant Interior" 
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="absolute -bottom-10 -right-10 glass-panel p-8 rounded-2xl hidden md:block max-w-xs">
              <div className="flex text-gold mb-4">
                {[1, 2, 3, 4, 5].map((s) => <Star key={s} size={16} fill="currentColor" />)}
              </div>
              <p className="text-sm italic font-serif leading-relaxed">
                "The best Mandi experience in Nalgonda. The flavors are truly royal and the service is impeccable."
              </p>
              <p className="text-xs mt-4 uppercase tracking-widest font-bold text-gold">— Regular Customer</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <span className="text-gold uppercase tracking-widest text-xs font-bold block">Our Story</span>
            <h2 className="text-5xl md:text-6xl font-serif italic leading-tight">
              A Legacy of <br />
              <span className="text-gold">Taste & Tradition</span>
            </h2>
            <p className="text-white/60 leading-relaxed text-lg">
              Mandi Grills & Panchathantra was born from a passion for authentic Arabian and Indian fusion. 
              Located in the heart of Nalgonda, we bring the royal flavours of Mandi to your table, 
              prepared with time-honoured techniques and the freshest ingredients.
            </p>
            <p className="text-white/60 leading-relaxed">
              Our restaurant is more than just a place to eat; it's a destination for families to create 
              memories over shared platters of aromatic rice and succulent meats. We pride ourselves on 
              our 5-star service and an ambience that reflects the richness of our heritage.
            </p>
            <div className="grid grid-cols-2 gap-8 pt-6">
              <div>
                <h4 className="text-3xl font-serif italic text-gold mb-1">3.8</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Google Rating</p>
              </div>
              <div>
                <h4 className="text-3xl font-serif italic text-gold mb-1">478+</h4>
                <p className="text-xs uppercase tracking-widest text-white/40">Happy Guests</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Reviews Section */}
      <section id="reviews" className="py-32 bg-[#0d0d0d]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20">
            <span className="text-gold uppercase tracking-widest text-xs font-bold mb-4 block">Guest Experiences</span>
            <h2 className="text-5xl md:text-6xl font-serif italic">What People Say</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="glass-panel p-8 rounded-2xl flex flex-col h-full"
              >
                <div className="flex text-gold mb-6">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} size={14} fill="currentColor" />
                  ))}
                </div>
                <p className="text-white/70 italic mb-8 flex-grow leading-relaxed">"{review.text}"</p>
                <div className="flex justify-between items-center">
                  <span className="font-bold text-sm uppercase tracking-widest">{review.name}</span>
                  <span className="text-[10px] text-white/30 uppercase tracking-tighter">{review.date}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact & Footer */}
      <footer id="contact" className="pt-32 pb-10 bg-black border-t border-white/5">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-16 mb-20">
            <div className="lg:col-span-2 space-y-8">
              <Logo className="h-16 !items-start" />
              <p className="text-white/50 max-w-md leading-relaxed">
                Bringing the authentic taste of Mandi and Biryani to Nalgonda. 
                Visit us for a royal dining experience that you'll never forget.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-gold uppercase tracking-widest text-xs font-bold">Contact Us</h4>
              <ul className="space-y-4">
                <li className="flex items-start text-sm text-white/60">
                  <MapPin size={18} className="text-gold mr-3 shrink-0" />
                  <span>Ravinder Nagar Colony, Vivekananda Nagar Colony, Nalgonda, Telangana 508001</span>
                </li>
                <li className="flex items-center text-sm text-white/60">
                  <Phone size={18} className="text-gold mr-3 shrink-0" />
                  <a href="tel:+918885716762" className="hover:text-gold">+91 08885716762</a>
                </li>
                <li className="flex items-center text-sm text-white/60">
                  <Clock size={18} className="text-gold mr-3 shrink-0" />
                  <span>Open Daily: 11:00 AM - 12:00 AM</span>
                </li>
              </ul>
            </div>

            <div className="space-y-6">
              <h4 className="text-gold uppercase tracking-widest text-xs font-bold">Quick Links</h4>
              <ul className="space-y-3">
                {["Home", "Menu", "About", "Reviews", "Contact"].map((item) => (
                  <li key={item}>
                    <a href={`#${item.toLowerCase()}`} className="text-sm text-white/40 hover:text-gold transition-colors">
                      {item}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="border-t border-white/5 pt-10 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-[0.2em] text-white/20">
            <p>© 2024 Mandi Grills & Panchathantra. All Rights Reserved.</p>
            <div className="flex space-x-8 mt-4 md:mt-0">
              <a href="#" className="hover:text-gold">Privacy Policy</a>
              <a href="#" className="hover:text-gold">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
