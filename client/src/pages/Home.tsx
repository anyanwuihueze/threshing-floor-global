import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import { Mail, MapPin, Phone, Instagram, Youtube, MessageCircle, ArrowRight, CheckCircle2, Heart, Users, Target, Send } from "lucide-react";
import { useEffect, useState } from "react";

/**
 * DESIGN PHILOSOPHY: Sacred Minimalism with African Earth Tones
 * - Deep charcoal (#1a1a1a) background with warm gold (#c9a961) accents
 * - Playfair Display for headlines (elegant, premium, spiritual)
 * - Inter for body text (clean, modern, readable)
 * - Gentle scroll animations and hover effects
 * - African textile-inspired geometric patterns
 * - Ample whitespace and breathing room
 */

// Countdown Timer Component
function CountdownTimer() {
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      // Calculate next Saturday at 7:00 PM WAT
      const now = new Date();
      const currentDay = now.getDay();
      const daysUntilSaturday = (6 - currentDay + 7) % 7 || 7;
      
      const nextSaturday = new Date(now);
      nextSaturday.setDate(nextSaturday.getDate() + daysUntilSaturday);
      nextSaturday.setHours(19, 0, 0, 0); // 7:00 PM

      const difference = nextSaturday.getTime() - now.getTime();

      if (difference > 0) {
        setTimeLeft({
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60),
        });
      }
    };

    calculateTimeLeft();
    const timer = setInterval(calculateTimeLeft, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4">
      {[
        { value: timeLeft.days, label: "Days" },
        { value: timeLeft.hours, label: "Hours" },
        { value: timeLeft.minutes, label: "Minutes" },
        { value: timeLeft.seconds, label: "Seconds" },
      ].map((item, i) => (
        <div key={i} className="text-center">
          <div className="bg-[#242424] border border-[#c9a961] rounded-lg p-3 md:p-4">
            <div className="text-2xl md:text-4xl font-bold text-[#c9a961]">
              {String(item.value).padStart(2, "0")}
            </div>
          </div>
          <p className="text-xs md:text-sm text-[#c9a961] mt-2 font-medium">{item.label}</p>
        </div>
      ))}
    </div>
  );
}

// Scroll Reveal Animation Hook
function useScrollReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("animate-in", "fade-in", "slide-in-from-bottom-4", "duration-700");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 }
    );

    document.querySelectorAll("[data-reveal]").forEach((el) => {
      observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);
}

// WhatsApp Chat Button Component
function WhatsAppButton() {
  const whatsappNumber = "234813945879";
  const whatsappMessage = "Hi! I'm interested in learning more about The Threshing Floor Global.";
  const whatsappURL = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`;

  return (
    <a
      href={whatsappURL}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-50 bg-[#25D366] hover:bg-[#20BA5A] text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all duration-300 flex items-center justify-center group"
      title="Chat with us on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="absolute right-16 bg-[#25D366] text-white px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity duration-300">
        Chat with us
      </span>
    </a>
  );
}

export default function Home() {
  useScrollReveal();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    whatsapp: "",
    category: "",
    message: "",
    followUp: false,
  });

  const handleFormChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Frontend form - would connect to backend in production
    console.log("Prayer request submitted:", formData);
    alert("Thank you for your prayer request. We will pray with you.");
    setFormData({ name: "", email: "", whatsapp: "", category: "", message: "", followUp: false });
  };

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#f5f1e8]">
      {/* SECTION 1: HERO */}
      <section
        className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20"
        style={{
          backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663595934803/Nj3cWgk4QQykBtT6SAyWvR/hero-background-cM86LVawbVC7vzmtMNMfEn.webp')",
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 container max-w-4xl mx-auto px-4 py-20 text-center">
          <div data-reveal className="mb-8">
            <p className="text-[#c9a961] text-sm md:text-base font-semibold tracking-widest uppercase mb-4">
              Welcome to a digital movement
            </p>
            <h1 className="text-4xl md:text-7xl font-bold text-[#f5f1e8] mb-6 leading-tight">
              A Digital Altar for a Generation Seeking God
            </h1>
            <p className="text-lg md:text-xl text-[#d4a574] max-w-2xl mx-auto mb-8 leading-relaxed">
              Join a growing online Christian community where young believers gather every Saturday for prayer, teaching, testimonies, and real spiritual growth.
            </p>
          </div>

          <div data-reveal className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <Button
              size="lg"
              className="bg-[#c9a961] hover:bg-[#d4a574] text-[#1a1a1a] font-semibold text-base px-8 py-6 rounded-lg transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a961]/50"
              onClick={() => window.location.href = "https://meet.google.com/placeholder"}
            >
              Join This Saturday
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961]/10 font-semibold text-base px-8 py-6 rounded-lg"
            >
              Submit a Prayer Request
            </Button>
          </div>

          <div data-reveal className="bg-black/40 backdrop-blur-sm border border-[#c9a961]/30 rounded-lg p-4 md:p-6 mb-12">
            <p className="text-sm md:text-base text-[#d4a574] mb-4">
              ✨ Live online gatherings every Saturday via Google Meet
            </p>
            <CountdownTimer />
          </div>

          <div data-reveal className="text-sm text-[#c9a961]/80">
            <p>Saturdays • 7:00 PM WAT • Google Meet</p>
          </div>
        </div>
      </section>

      {/* SECTION 2: MEANING / STORY */}
      <section className="py-20 md:py-32 bg-[#1a1a1a]">
        <div className="container max-w-5xl mx-auto px-4">
          <div data-reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
              What Happens on the Threshing Floor?
            </h2>
            <p className="text-lg text-[#d4a574] max-w-2xl mx-auto leading-relaxed">
              The threshing floor is a place of surrender, separation, refining, and harvest. It is where what is heavy is laid down, what is false is stripped away, and what is fruitful is revealed.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: "Refined Through Prayer",
                description: "Come with your burdens and leave strengthened. Our Saturday gatherings center on authentic prayer that transforms hearts and restores hope.",
              },
              {
                icon: Users,
                title: "Restored Through Community",
                description: "You are not alone. Find brothers and sisters who understand your journey, share your faith, and walk with you toward spiritual maturity.",
              },
              {
                icon: Target,
                title: "Sent With Purpose",
                description: "Spiritual growth is not just for you. Leave equipped and empowered to live out your faith, serve others, and make a difference in your world.",
              },
            ].map((card, i) => {
              const Icon = card.icon;
              return (
                <div
                  key={i}
                  data-reveal
                  className="bg-[#242424] border border-[#3a3a3a] rounded-lg p-8 hover:border-[#c9a961] transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a961]/20"
                >
                  <Icon className="h-12 w-12 text-[#c9a961] mb-4" />
                  <h3 className="text-2xl font-bold text-[#f5f1e8] mb-4">{card.title}</h3>
                  <p className="text-[#d4a574] leading-relaxed">{card.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION 3: SATURDAY GATHERING */}
      <section className="py-20 md:py-32 bg-[#242424]">
        <div className="container max-w-4xl mx-auto px-4">
          <div data-reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
              Every Saturday. One Link. One Encounter.
            </h2>
          </div>

          <div data-reveal className="bg-[#1a1a1a] border border-[#3a3a3a] rounded-lg p-8 md:p-12 mb-12">
            <div className="grid md:grid-cols-2 gap-8 mb-8">
              <div>
                <p className="text-[#c9a961] font-semibold text-sm uppercase tracking-widest mb-2">Meeting Details</p>
                <p className="text-2xl font-bold text-[#f5f1e8] mb-4">Saturdays, 7:00 PM WAT</p>
                <p className="text-lg text-[#d4a574]">Platform: Google Meet</p>
              </div>
              <div>
                <p className="text-[#c9a961] font-semibold text-sm uppercase tracking-widest mb-2">What to Expect</p>
                <ul className="space-y-2 text-[#d4a574]">
                  <li className="flex items-center"><CheckCircle2 className="h-4 w-4 text-[#c9a961] mr-3" /> Prayer</li>
                  <li className="flex items-center"><CheckCircle2 className="h-4 w-4 text-[#c9a961] mr-3" /> Worship moments</li>
                  <li className="flex items-center"><CheckCircle2 className="h-4 w-4 text-[#c9a961] mr-3" /> Teaching</li>
                  <li className="flex items-center"><CheckCircle2 className="h-4 w-4 text-[#c9a961] mr-3" /> Testimonies</li>
                  <li className="flex items-center"><CheckCircle2 className="h-4 w-4 text-[#c9a961] mr-3" /> Community check-in</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <Button
                size="lg"
                className="bg-[#c9a961] hover:bg-[#d4a574] text-[#1a1a1a] font-semibold px-8 py-6 rounded-lg flex-1"
                onClick={() => window.location.href = "https://meet.google.com/placeholder"}
              >
                Reserve My Spot
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961]/10 font-semibold px-8 py-6 rounded-lg flex-1"
              >
                Add to Calendar
              </Button>
            </div>

            <p className="text-center text-[#c9a961] text-sm italic">
              You do not need to be perfect to join. Come as you are.
            </p>
          </div>
        </div>
      </section>

      {/* SECTION 4: TESTIMONY WALL */}
      <section className="py-20 md:py-32 bg-[#1a1a1a]">
        <div className="container max-w-6xl mx-auto px-4">
          <div data-reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
              Stories of Transformation
            </h2>
            <p className="text-lg text-[#d4a574]">Real people. Real encounters. Real change.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { text: "I came tired and confused, but I left with peace and clarity.", tags: ["Healing", "Peace"] },
              { text: "This community helped me return to prayer.", tags: ["Prayer", "Faith Restored"] },
              { text: "Saturday gatherings became the reset my week needed.", tags: ["Breakthrough", "Community"] },
              { text: "I found young believers who were serious about growing in God.", tags: ["Community", "Purpose"] },
              { text: "The teaching felt personal, practical, and deeply needed.", tags: ["Purpose", "Spiritual Growth"] },
              { text: "I came for one meeting and stayed for the community.", tags: ["Community", "Breakthrough"] },
            ].map((testimony, i) => (
              <div
                key={i}
                data-reveal
                className="bg-[#242424] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c9a961] transition-all duration-300 hover:shadow-lg hover:shadow-[#c9a961]/20"
                style={{
                  backgroundImage: "url('https://d2xsxph8kpxj0f.cloudfront.net/310519663595934803/Nj3cWgk4QQykBtT6SAyWvR/testimony-card-bg-mAc2wTmcfWERFbTPSSCD8V.webp')",
                  backgroundSize: "cover",
                  backgroundPosition: "center",
                }}
              >
                <div className="bg-black/60 backdrop-blur-sm rounded-lg p-6">
                  <p className="text-[#f5f1e8] text-lg mb-4 italic leading-relaxed">"{testimony.text}"</p>
                  <div className="flex flex-wrap gap-2">
                    {testimony.tags.map((tag, j) => (
                      <span
                        key={j}
                        className="text-xs bg-[#c9a961]/20 text-[#c9a961] px-3 py-1 rounded-full font-medium"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: PRAYER REQUEST FORM */}
      <section className="py-20 md:py-32 bg-[#242424]">
        <div className="container max-w-2xl mx-auto px-4">
          <div data-reveal className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
              Need Prayer? You Are Not Alone.
            </h2>
            <p className="text-lg text-[#d4a574]">
              Share your prayer request and our community will stand with you in prayer.
            </p>
          </div>

          <form onSubmit={handleFormSubmit} className="bg-[#1a1a1a] border border-[#3a3a3a] rounded-lg p-8 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="block text-[#f5f1e8] font-medium mb-2">Name</label>
                <Input
                  placeholder="Your name"
                  value={formData.name}
                  onChange={(e) => handleFormChange("name", e.target.value)}
                  className="bg-[#2a2a2a] border-[#3a3a3a] text-[#f5f1e8] placeholder-[#3a3a3a]"
                  required
                />
              </div>
              <div>
                <label className="block text-[#f5f1e8] font-medium mb-2">Email</label>
                <Input
                  type="email"
                  placeholder="your@email.com"
                  value={formData.email}
                  onChange={(e) => handleFormChange("email", e.target.value)}
                  className="bg-[#2a2a2a] border-[#3a3a3a] text-[#f5f1e8] placeholder-[#3a3a3a]"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[#f5f1e8] font-medium mb-2">WhatsApp Number</label>
              <Input
                type="tel"
                placeholder="+234 XXX XXX XXXX"
                value={formData.whatsapp}
                onChange={(e) => handleFormChange("whatsapp", e.target.value)}
                className="bg-[#2a2a2a] border-[#3a3a3a] text-[#f5f1e8] placeholder-[#3a3a3a]"
              />
            </div>

            <div>
              <label className="block text-[#f5f1e8] font-medium mb-2">Prayer Category</label>
              <Select value={formData.category} onValueChange={(value) => handleFormChange("category", value)}>
                <SelectTrigger className="bg-[#2a2a2a] border-[#3a3a3a] text-[#f5f1e8]">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent className="bg-[#242424] border-[#3a3a3a]">
                  <SelectItem value="faith">Faith</SelectItem>
                  <SelectItem value="family">Family</SelectItem>
                  <SelectItem value="career">Career</SelectItem>
                  <SelectItem value="healing">Healing</SelectItem>
                  <SelectItem value="direction">Direction</SelectItem>
                  <SelectItem value="spiritual-growth">Spiritual Growth</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="block text-[#f5f1e8] font-medium mb-2">Prayer Request</label>
              <Textarea
                placeholder="Share your prayer request..."
                value={formData.message}
                onChange={(e) => handleFormChange("message", e.target.value)}
                className="bg-[#2a2a2a] border-[#3a3a3a] text-[#f5f1e8] placeholder-[#3a3a3a] min-h-32"
                required
              />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox
                id="followUp"
                checked={formData.followUp}
                onCheckedChange={(checked) => handleFormChange("followUp", checked)}
                className="border-[#3a3a3a]"
              />
              <label htmlFor="followUp" className="text-[#d4a574] cursor-pointer">
                You may contact me for follow-up
              </label>
            </div>

            <Button
              type="submit"
              size="lg"
              className="w-full bg-[#c9a961] hover:bg-[#d4a574] text-[#1a1a1a] font-semibold py-6 rounded-lg"
            >
              Send Prayer Request
            </Button>
          </form>
        </div>
      </section>

      {/* SECTION 6: GROWTH CIRCLES */}
      <section className="py-20 md:py-32 bg-[#1a1a1a]">
        <div className="container max-w-5xl mx-auto px-4">
          <div data-reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
              Find Your Circle
            </h2>
            <p className="text-lg text-[#d4a574] max-w-2xl mx-auto">
              Beyond the Saturday gathering, The Threshing Floor Global is building smaller circles for prayer, discipleship, accountability, and spiritual growth.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "Young Adults Circle", description: "For young professionals and students seeking to grow in faith while navigating life's challenges." },
              { title: "New Believers Circle", description: "A welcoming space for those new to faith to learn, ask questions, and build a strong foundation." },
              { title: "Prayer & Intercession Circle", description: "Dedicated to deep intercessory prayer and standing in the gap for others." },
              { title: "Career & Purpose Circle", description: "Explore how your faith intersects with your calling and career aspirations." },
              { title: "Women's Circle", description: "A safe space for women to share, pray, and grow together in their spiritual journey." },
              { title: "Evangelism & Outreach Team", description: "For those called to share the gospel and reach others with the message of transformation." },
            ].map((circle, i) => (
              <div
                key={i}
                data-reveal
                className="bg-[#242424] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c9a961] transition-all duration-300"
              >
                <h3 className="text-xl font-bold text-[#f5f1e8] mb-3">{circle.title}</h3>
                <p className="text-[#d4a574] mb-6 leading-relaxed">{circle.description}</p>
                <Button
                  variant="outline"
                  className="w-full border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961]/10"
                >
                  Join Interest List
                </Button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 7: FOUNDER / MINISTRY LEADER */}
      <section className="py-20 md:py-32 bg-[#242424]">
        <div className="container max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div data-reveal>
              <img
                src="https://d2xsxph8kpxj0f.cloudfront.net/310519663595934803/Nj3cWgk4QQykBtT6SAyWvR/founder-placeholder-3tXmPiaEfVokhQzDbp7tFG.webp"
                alt="Ministry Leader"
                className="rounded-lg w-full"
              />
            </div>
            <div data-reveal>
              <p className="text-[#c9a961] font-semibold text-sm uppercase tracking-widest mb-4">
                Our Leadership
              </p>
              <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
                Led by a Life of Evangelism and Discipleship
              </h2>
              <p className="text-lg text-[#d4a574] mb-6 leading-relaxed">
                Our lead minister has spent years in evangelism, prayer, teaching, and helping people grow in their walk with Christ. The Threshing Floor Global was created to bring that same depth of ministry into a digital space where young people can be reached, restored, and discipled.
              </p>
              <Button className="bg-[#c9a961] hover:bg-[#d4a574] text-[#1a1a1a] font-semibold px-8 py-6 rounded-lg">
                Read the Ministry Story
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 8: DISCIPLESHIP PATHWAY */}
      <section className="py-20 md:py-32 bg-[#1a1a1a]">
        <div className="container max-w-5xl mx-auto px-4">
          <div data-reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
              Your First 4 Weeks on The Threshing Floor
            </h2>
            <p className="text-lg text-[#d4a574]">A clear pathway to spiritual growth and transformation</p>
          </div>

          <div className="grid md:grid-cols-4 gap-6">
            {[
              { week: "Week 1", title: "Return to God", description: "Begin your journey by reconnecting with God and understanding His love for you." },
              { week: "Week 2", title: "Build a Prayer Life", description: "Learn foundational prayer practices that will sustain your spiritual growth." },
              { week: "Week 3", title: "Understand the Word", description: "Dive into Scripture and discover how God's Word speaks to your life." },
              { week: "Week 4", title: "Find Your Circle", description: "Connect with your growth circle and commit to ongoing discipleship." },
            ].map((step, i) => (
              <div key={i} data-reveal className="relative">
                <div className="bg-[#242424] border border-[#3a3a3a] rounded-lg p-6 h-full">
                  <div className="text-[#c9a961] font-bold text-sm uppercase tracking-widest mb-2">
                    {step.week}
                  </div>
                  <h3 className="text-xl font-bold text-[#f5f1e8] mb-3">{step.title}</h3>
                  <p className="text-[#d4a574] text-sm leading-relaxed">{step.description}</p>
                </div>
                {i < 3 && (
                  <div className="hidden md:block absolute top-1/2 -right-3 transform -translate-y-1/2">
                    <ArrowRight className="h-6 w-6 text-[#c9a961]" />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 9: RESOURCES / CONTENT HUB */}
      <section className="py-20 md:py-32 bg-[#242424]">
        <div className="container max-w-5xl mx-auto px-4">
          <div data-reveal className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-6">
              Resources for Your Walk With God
            </h2>
            <p className="text-lg text-[#d4a574]">Deepen your faith with our collection of articles and teachings</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { title: "How to Grow Spiritually as a Young Christian", category: "Spiritual Growth" },
              { title: "How to Build a Consistent Prayer Life", category: "Prayer" },
              { title: "Why Online Christian Fellowship Matters", category: "Community" },
              { title: "What Is a Threshing Floor in the Bible?", category: "Scripture" },
              { title: "How to Find Christian Community Online", category: "Community" },
              { title: "The Power of Testimonies in Faith", category: "Encouragement" },
            ].map((article, i) => (
              <div
                key={i}
                data-reveal
                className="bg-[#1a1a1a] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c9a961] transition-all duration-300 group cursor-pointer"
              >
                <p className="text-[#c9a961] text-xs font-semibold uppercase tracking-widest mb-3">
                  {article.category}
                </p>
                <h3 className="text-lg font-bold text-[#f5f1e8] mb-4 group-hover:text-[#c9a961] transition-colors">
                  {article.title}
                </h3>
                <a href="/blog" className="inline-block">
                  <Button
                    variant="ghost"
                    className="text-[#c9a961] hover:text-[#d4a574] p-0 h-auto"
                  >
                    Read More →
                  </Button>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 10: FINAL CTA */}
      <section className="py-20 md:py-32 bg-[#1a1a1a]">
        <div className="container max-w-3xl mx-auto px-4 text-center">
          <div data-reveal>
            <h2 className="text-4xl md:text-6xl font-bold text-[#f5f1e8] mb-6">
              You Are One Saturday Away From a Different Kind of Reset
            </h2>
            <p className="text-xl text-[#d4a574] mb-12 leading-relaxed">
              Join us this Saturday for prayer, teaching, testimony, and community. No pressure. No performance. Just a space to seek God honestly.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button
                size="lg"
                className="bg-[#c9a961] hover:bg-[#d4a574] text-[#1a1a1a] font-semibold text-base px-8 py-6 rounded-lg"
                onClick={() => window.location.href = "https://meet.google.com/placeholder"}
              >
                Join This Saturday
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="border-[#c9a961] text-[#c9a961] hover:bg-[#c9a961]/10 font-semibold text-base px-8 py-6 rounded-lg"
              >
                Submit a Prayer Request
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 11: FOOTER */}
      <footer className="bg-[#0f0f0f] border-t border-[#3a3a3a] py-16">
        <div className="container max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-12 mb-12">
            <div>
              <h3 className="text-2xl font-bold text-[#f5f1e8] mb-2">The Threshing Floor Global</h3>
              <p className="text-[#c9a961] text-sm">A digital altar for a generation seeking God.</p>
            </div>

            <div>
              <h4 className="text-[#f5f1e8] font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-[#d4a574] text-sm">
                <li><a href="#" className="hover:text-[#c9a961] transition-colors">Saturday Gathering</a></li>
                <li><a href="#" className="hover:text-[#c9a961] transition-colors">Prayer Request</a></li>
                <li><a href="#" className="hover:text-[#c9a961] transition-colors">Testimonies</a></li>
                <li><a href="#" className="hover:text-[#c9a961] transition-colors">Growth Circles</a></li>
                <li><a href="#" className="hover:text-[#c9a961] transition-colors">Resources</a></li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#f5f1e8] font-semibold mb-4">Contact</h4>
              <ul className="space-y-3 text-[#d4a574] text-sm">
                <li className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-[#c9a961]" />
                  <a href="mailto:hello@threshingfloorglobal.org" className="hover:text-[#c9a961]">
                    hello@threshingfloorglobal.org
                  </a>
                </li>
                <li className="flex items-center gap-2">
                  <MessageCircle className="h-4 w-4 text-[#c9a961]" />
                  <a href="https://wa.me/2340000000000" className="hover:text-[#c9a961]">
                    WhatsApp
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-[#f5f1e8] font-semibold mb-4">Follow Us</h4>
              <div className="flex gap-4">
                <a href="#" className="text-[#c9a961] hover:text-[#d4a574] transition-colors">
                  <Instagram className="h-5 w-5" />
                </a>
                <a href="#" className="text-[#c9a961] hover:text-[#d4a574] transition-colors">
                  <Youtube className="h-5 w-5" />
                </a>
                <a href="#" className="text-[#c9a961] hover:text-[#d4a574] transition-colors">
                  <MessageCircle className="h-5 w-5" />
                </a>
              </div>
            </div>
          </div>

          <div className="border-t border-[#3a3a3a] pt-8 text-center text-[#3a3a3a] text-sm">
            <p>&copy; 2024 The Threshing Floor Global. All rights reserved.</p>
          </div>
        </div>
      </footer>
      <WhatsAppButton />
    </div>
  );
}
