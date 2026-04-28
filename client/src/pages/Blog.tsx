import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, User, ArrowRight } from "lucide-react";
import { useLocation } from "wouter";

/**
 * DESIGN PHILOSOPHY: Consistent with Sacred Minimalism
 * - Deep charcoal background with warm gold accents
 * - Playfair Display for titles, Inter for body
 * - Scroll reveal animations
 * - Responsive mobile-first layout
 */

interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  author: string;
  date: string;
  readTime: string;
}

const blogPosts: BlogPost[] = [
  {
    id: "grow-spiritually",
    title: "How to Grow Spiritually as a Young Christian",
    excerpt: "Discover practical steps to deepen your faith and spiritual maturity in your journey as a young believer.",
    category: "Spiritual Growth",
    author: "Pastor Michael",
    date: "April 20, 2024",
    readTime: "8 min read",
    content: `Spiritual growth is a journey, not a destination. As young Christians, we often feel pressured to have it all figured out, but the truth is that God meets us where we are and walks with us through every season.

## Start with a Foundation

The foundation of spiritual growth is a personal relationship with Jesus Christ. This means spending time in prayer, reading Scripture, and allowing God's Word to transform your thinking. Begin each day by dedicating time to connect with God—even 15 minutes can make a significant difference.

## Engage with Community

You cannot grow spiritually in isolation. Surround yourself with believers who challenge you to go deeper in your faith. Join a growth circle, attend church regularly, and find mentors who can guide you. The Threshing Floor Global provides these communities specifically for young believers like you.

## Apply God's Word

Knowledge without application is empty. As you read Scripture, ask yourself: "How does this apply to my life today?" Take notes, journal your thoughts, and look for ways to live out what you're learning. Spiritual growth happens when we move from knowing about God to knowing God personally.

## Embrace the Process

Growth isn't always linear. There will be seasons of breakthrough and seasons of struggle. Both are essential. Trust that God is working in you, even when you can't see it. Stay committed to the disciplines of prayer, study, and community, and watch how God transforms your life.`,
  },
  {
    id: "prayer-life",
    title: "How to Build a Consistent Prayer Life",
    excerpt: "Learn practical techniques to establish a prayer routine that will strengthen your connection with God.",
    category: "Prayer",
    author: "Sister Grace",
    date: "April 15, 2024",
    readTime: "6 min read",
    content: `Prayer is the lifeline of our relationship with God. Yet many young Christians struggle to maintain a consistent prayer life. If you find yourself starting strong but fading away, you're not alone. Here's how to build a prayer practice that sticks.

## Create a Prayer Schedule

Consistency requires structure. Choose a specific time each day for prayer—morning, lunch break, or evening. Start small (even 10 minutes) and gradually increase. The key is showing up regularly, not praying for hours.

## Find Your Prayer Style

Prayer isn't one-size-fits-all. Some people pray best while walking, others while sitting in silence. Some use written prayers, others pray spontaneously. Experiment and discover what works for you. The Threshing Floor Global offers prayer circles where you can learn different prayer practices from others.

## Use the ACTS Method

A simple framework for prayer is ACTS:
- **Adoration**: Praise God for who He is
- **Confession**: Confess your sins and shortcomings
- **Thanksgiving**: Thank God for His blessings
- **Supplication**: Present your requests to God

## Track Your Prayers

Keep a prayer journal. Write down your prayers and God's answers. This creates accountability and helps you see how God is working in your life. Over time, you'll develop a deeper faith as you witness God's faithfulness.

## Join a Prayer Community

Prayer is powerful, but corporate prayer is even more powerful. Join the Prayer & Intercession Circle at The Threshing Floor Global and experience the strength of praying together.`,
  },
  {
    id: "online-fellowship",
    title: "Why Online Christian Fellowship Matters",
    excerpt: "Discover how digital communities are transforming the way young believers connect, grow, and serve.",
    category: "Community",
    author: "Pastor Michael",
    date: "April 10, 2024",
    readTime: "7 min read",
    content: `In our digital age, online Christian fellowship is no longer a substitute for in-person community—it's a vital part of how God is building His kingdom. The Threshing Floor Global exists because we believe in the power of digital connection.

## Breaking Geographic Barriers

Online fellowship allows believers across continents to connect and grow together. You don't need to live near a church to find community. Whether you're in Lagos, London, or Los Angeles, you can join a Saturday gathering and experience authentic Christian community.

## Accessibility for All

Not everyone can attend in-person gatherings due to work schedules, health conditions, or family responsibilities. Online platforms make faith accessible to those who might otherwise be isolated. The Threshing Floor Global ensures that no one is left out.

## Authentic Connection

Digital doesn't mean shallow. When we gather online with intentionality and vulnerability, real relationships form. Testimonies are shared, prayers are lifted, and lives are transformed. The medium is digital, but the connection is real.

## Flexibility and Convenience

Online fellowship allows you to participate from wherever you are. You can join a Saturday gathering from your home, your workplace, or even while traveling. This flexibility makes it easier to prioritize your spiritual growth.

## A Movement for a Generation

The Threshing Floor Global is part of a larger movement of God reaching young people through digital platforms. We're not replacing traditional church; we're extending God's reach to those who need community, discipleship, and transformation.`,
  },
  {
    id: "threshing-floor-bible",
    title: "What Is a Threshing Floor in the Bible?",
    excerpt: "Explore the biblical significance of the threshing floor and what it means for your spiritual journey.",
    category: "Scripture",
    author: "Dr. Samuel",
    date: "April 5, 2024",
    readTime: "9 min read",
    content: `The threshing floor is a powerful biblical image that speaks to refining, separation, and harvest. Understanding this concept will deepen your appreciation for The Threshing Floor Global and your spiritual journey.

## The Physical Threshing Floor

In biblical times, a threshing floor was a physical place where grain was separated from chaff. Workers would beat the harvested grain, and the wind would blow away the lighter chaff while the heavier grain remained. It was a place of hard work, separation, and preparation for use.

## A Place of Separation

Spiritually, the threshing floor represents a place where God separates what is valuable from what is worthless in our lives. Just as chaff is blown away, God removes what is false, temporary, and distracting. This can be painful, but it's necessary for growth.

## A Place of Refinement

The threshing floor is where we are refined. Our burdens are laid down, our false beliefs are stripped away, and our true character is revealed. Like grain being refined, we emerge stronger, purer, and more useful for God's purposes.

## A Place of Harvest

The threshing floor is also a place of celebration. After the hard work of separation and refinement, the grain is ready for use. Similarly, when we allow God to refine us, we become ready to be used for His kingdom purposes.

## Biblical Examples

Throughout Scripture, the threshing floor appears as a significant place. King David purchased the threshing floor of Araunah to build an altar to the Lord (2 Samuel 24). This act of worship on the threshing floor led to God's blessing and protection.

## Your Threshing Floor

The Threshing Floor Global is your space for spiritual refinement. Come as you are, burdened and confused. Leave strengthened, restored, and sent with purpose. This is where transformation happens.`,
  },
  {
    id: "find-community",
    title: "How to Find Christian Community Online",
    excerpt: "A guide to discovering authentic Christian fellowship in the digital space.",
    category: "Community",
    author: "Sister Grace",
    date: "March 28, 2024",
    readTime: "5 min read",
    content: `Finding genuine Christian community online can feel overwhelming with so many options. Here's how to identify authentic fellowship and connect with believers who will support your spiritual journey.

## Look for Intentionality

Authentic Christian communities are intentional about their purpose. They have clear values, regular gatherings, and a focus on discipleship and growth. The Threshing Floor Global, for example, meets every Saturday with specific purposes: prayer, teaching, testimony, and community building.

## Check for Leadership

Every healthy community needs leadership. Look for communities led by mature believers who are committed to biblical truth and the spiritual growth of members. Our leadership at The Threshing Floor Global is dedicated to serving and discipling young believers.

## Seek Vulnerability and Authenticity

Real community requires vulnerability. Look for spaces where people share their struggles, not just their victories. Where testimonies include both breakthroughs and battles. This is where real transformation happens.

## Evaluate the Teaching

If a community offers teaching, evaluate it against Scripture. Is it biblically sound? Does it challenge you to grow? Does it point you to Jesus? Good teaching should always lead you deeper into God's Word and closer to Christ.

## Test the Community

Attend a few gatherings before committing. How do people treat newcomers? Is there genuine care? Do you feel welcomed? Your instincts matter. The Holy Spirit will guide you to the community where you're meant to be.

## Join The Threshing Floor Global

We invite you to experience authentic Christian community with us. Every Saturday at 7:00 PM WAT, we gather online for prayer, teaching, testimony, and real connection. Come as you are. You'll find your people here.`,
  },
  {
    id: "power-testimonies",
    title: "The Power of Testimonies in Faith",
    excerpt: "Discover why sharing your story matters and how testimonies transform lives.",
    category: "Encouragement",
    author: "Pastor Michael",
    date: "March 20, 2024",
    readTime: "6 min read",
    content: `Testimonies are more than stories—they're declarations of God's faithfulness. When we share what God has done in our lives, we become witnesses to His power and catalysts for others' faith.

## What Makes a Testimony Powerful

A powerful testimony isn't about having the most dramatic story. It's about authenticity. It's about showing how God met you in your specific situation. Whether you came to faith recently or have walked with God for years, your story matters.

## Testimonies Build Faith

When we hear how God worked in someone else's life, our faith is strengthened. We see that God is real, active, and interested in our lives. Testimonies remind us that we're not alone in our struggles and that God is faithful.

## Testimonies Create Connection

Sharing our stories creates vulnerability and connection. When you hear someone's testimony and recognize yourself in their struggle, you feel less alone. This is why The Threshing Floor Global dedicates time each Saturday to testimonies—they're the glue that binds our community together.

## Your Testimony Matters

You don't need to be a pastor or spiritual leader to have a valuable testimony. Your story of how God has worked in your life is exactly what someone else needs to hear. Whether it's a story of healing, breakthrough, direction, or simply God's daily faithfulness, share it.

## How to Share Your Testimony

Keep it simple and focused. Share your situation before encountering God, how you encountered Him, and how your life has changed. Be honest about the journey—include the struggles, not just the victories.

## Join Us in Sharing

At The Threshing Floor Global, we create space for testimonies every Saturday. If you have a story to share, we'd love to hear it. Your testimony could be the breakthrough someone else needs.`,
  },
];

interface BlogPageProps {
  postId?: string;
}

function BlogList() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#f5f1e8]">
      {/* Header */}
      <section className="py-16 md:py-24 bg-[#242424] border-b border-[#3a3a3a]">
        <div className="container max-w-5xl mx-auto px-4">
          <Button
            variant="ghost"
            className="text-[#c9a961] hover:text-[#d4a574] mb-8 p-0 h-auto"
            onClick={() => navigate("/")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Home
          </Button>
          <h1 className="text-5xl md:text-6xl font-bold text-[#f5f1e8] mb-4">
            Resources for Your Walk With God
          </h1>
          <p className="text-xl text-[#d4a574]">
            Deepen your faith with articles on prayer, spiritual growth, community, and Scripture.
          </p>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-16 md:py-24">
        <div className="container max-w-5xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-8">
            {blogPosts.map((post) => (
              <div
                key={post.id}
                className="bg-[#242424] border border-[#3a3a3a] rounded-lg p-6 hover:border-[#c9a961] transition-all duration-300 cursor-pointer group"
                onClick={() => navigate(`/blog/${post.id}`)}
              >
                <div className="flex items-center gap-2 mb-3">
                  <span className="text-xs bg-[#c9a961]/20 text-[#c9a961] px-3 py-1 rounded-full font-medium">
                    {post.category}
                  </span>
                  <span className="text-xs text-[#3a3a3a]">•</span>
                  <span className="text-xs text-[#3a3a3a]">{post.readTime}</span>
                </div>
                <h3 className="text-2xl font-bold text-[#f5f1e8] mb-3 group-hover:text-[#c9a961] transition-colors">
                  {post.title}
                </h3>
                <p className="text-[#d4a574] mb-6 leading-relaxed">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-[#3a3a3a]">
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-1">
                      <User className="h-4 w-4" />
                      {post.author}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {post.date}
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#c9a961] group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function BlogPost({ postId }: BlogPageProps) {
  const [, navigate] = useLocation();
  const post = blogPosts.find((p) => p.id === postId);

  if (!post) {
    return (
      <div className="min-h-screen bg-[#1a1a1a] text-[#f5f1e8] flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-3xl font-bold mb-4">Article Not Found</h1>
          <Button onClick={() => navigate("/blog")} className="bg-[#c9a961] hover:bg-[#d4a574] text-[#1a1a1a]">
            Back to Blog
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#1a1a1a] text-[#f5f1e8]">
      {/* Header */}
      <section className="py-12 md:py-16 bg-[#242424] border-b border-[#3a3a3a]">
        <div className="container max-w-3xl mx-auto px-4">
          <Button
            variant="ghost"
            className="text-[#c9a961] hover:text-[#d4a574] mb-6 p-0 h-auto"
            onClick={() => navigate("/blog")}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Articles
          </Button>
          <span className="text-xs bg-[#c9a961]/20 text-[#c9a961] px-3 py-1 rounded-full font-medium inline-block mb-4">
            {post.category}
          </span>
          <h1 className="text-4xl md:text-5xl font-bold text-[#f5f1e8] mb-4">{post.title}</h1>
          <div className="flex flex-wrap items-center gap-4 text-[#3a3a3a] text-sm">
            <div className="flex items-center gap-2">
              <User className="h-4 w-4" />
              {post.author}
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="h-4 w-4" />
              {post.date}
            </div>
            <span>{post.readTime}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-12 md:py-16">
        <div className="container max-w-3xl mx-auto px-4">
          <div className="prose prose-invert max-w-none">
            <div className="text-[#d4a574] leading-relaxed whitespace-pre-wrap">
              {post.content.split("\n").map((paragraph, i) => {
                if (paragraph.startsWith("##")) {
                  return (
                    <h2 key={i} className="text-2xl font-bold text-[#f5f1e8] mt-8 mb-4">
                      {paragraph.replace("## ", "")}
                    </h2>
                  );
                }
                if (paragraph.startsWith("-")) {
                  return (
                    <li key={i} className="ml-6 mb-2">
                      {paragraph.replace("- ", "")}
                    </li>
                  );
                }
                if (paragraph.trim() === "") {
                  return <div key={i} className="h-4" />;
                }
                return (
                  <p key={i} className="mb-4">
                    {paragraph}
                  </p>
                );
              })}
            </div>
          </div>

          {/* CTA */}
          <div className="mt-12 pt-8 border-t border-[#3a3a3a]">
            <p className="text-[#d4a574] mb-6">
              Ready to experience the community discussed in this article?
            </p>
            <Button
              className="bg-[#c9a961] hover:bg-[#d4a574] text-[#1a1a1a] font-semibold px-8 py-6 rounded-lg"
              onClick={() => navigate("/")}
            >
              Join The Threshing Floor Global
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}

export default function BlogPage() {
  const [location] = useLocation();
  const postId = location.split("/blog/")[1];

  if (postId) {
    return <BlogPost postId={postId} />;
  }

  return <BlogList />;
}
