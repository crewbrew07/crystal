import { motion } from "motion/react";
import { useParams, Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Calendar, User, ArrowLeft, Share2 } from "lucide-react";

export function BlogPost() {
  const { id } = useParams();

  // Mock blog post data
  const post = {
    id: id,
    title: "Top 10 Pool Design Trends for 2026",
    image: "https://images.unsplash.com/photo-1767555026411-76a6aaa3f3ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmZpbml0eSUyMHBvb2x8ZW58MXx8fHwxNzc1MzMxNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    author: "Sarah Johnson",
    date: "April 1, 2026",
    category: "Design Trends",
    content: `
      <p>The world of swimming pool design is constantly evolving, with new trends emerging each year that push the boundaries of aesthetics, functionality, and sustainability. As we move through 2026, we're seeing exciting innovations that are transforming how we think about backyard pools.</p>

      <h2>1. Infinity Edge Pools</h2>
      <p>Infinity edge pools, also known as vanishing edge or negative edge pools, continue to dominate luxury pool design. These stunning features create a visual effect of water extending to the horizon, perfect for properties with scenic views. The seamless blend between pool and landscape creates an unparalleled aesthetic experience.</p>

      <h2>2. Smart Pool Technology</h2>
      <p>Integration of smart home technology has revolutionized pool management. From automated chemical balancing to remote temperature control via smartphone apps, modern pools are more convenient than ever. LED lighting systems can be programmed to create stunning light shows, and robotic cleaners work autonomously to keep your pool pristine.</p>

      <h2>3. Natural Pools and Swimming Ponds</h2>
      <p>Eco-conscious homeowners are embracing natural pools that use plants and natural filtration systems instead of chemicals. These biological pools blend seamlessly with landscaping and provide a more organic swimming experience while being gentler on skin and the environment.</p>

      <h2>4. Geometric Designs</h2>
      <p>Clean lines and geometric shapes are making a strong comeback. Rectangular pools with sharp angles and contemporary styling complement modern architecture beautifully. These designs often incorporate sleek decking materials and minimalist landscaping for a sophisticated look.</p>

      <h2>5. Integrated Spa Features</h2>
      <p>Combining pools with spa features is increasingly popular. Built-in hot tubs, therapeutic jets, and heated lounging areas extend the pool's usability throughout the year and add a resort-like feel to residential properties.</p>

      <h2>6. Sustainable Materials</h2>
      <p>Environmental awareness is driving the use of sustainable materials in pool construction. Recycled glass tiles, permeable decking, and energy-efficient equipment are becoming standard features in new pool installations.</p>

      <h2>7. Fire and Water Features</h2>
      <p>The dramatic combination of fire and water creates stunning visual effects. Fire bowls along pool edges, fire pits in adjacent lounging areas, and fire features integrated into waterfalls are adding wow-factor to luxury pools.</p>

      <h2>8. Beach Entry Pools</h2>
      <p>Also known as zero-entry pools, these designs feature a gradual slope into the water, mimicking a natural beach. They're particularly popular with families with young children and create a more relaxed, vacation-like atmosphere.</p>

      <h2>9. Dark Pool Finishes</h2>
      <p>While blue has traditionally dominated pool design, dark finishes in black, charcoal, and deep navy are trending. These sophisticated colors create a mirror-like effect and can make pools appear more like natural bodies of water.</p>

      <h2>10. Outdoor Living Integration</h2>
      <p>Pools are no longer standalone features but part of comprehensive outdoor living spaces. Integration with outdoor kitchens, covered lounging areas, and seamless indoor-outdoor flow creates year-round entertainment spaces.</p>

      <h2>Conclusion</h2>
      <p>These trends reflect a broader shift toward pools that are not just places to swim, but comprehensive lifestyle features that enhance property value and quality of life. Whether you're planning a new pool or considering upgrades to an existing one, these trends offer inspiration for creating your perfect backyard oasis.</p>
    `,
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src={post.image}
            alt={post.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/60" />
        </motion.div>
        <div className="relative z-10 text-center text-white max-w-4xl px-4">
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
          >
            <span className="inline-block bg-blue-600 px-4 py-2 rounded-full text-sm mb-4">
              {post.category}
            </span>
          </motion.div>
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-4xl md:text-5xl mb-6"
          >
            {post.title}
          </motion.h1>
          <motion.div
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex items-center justify-center gap-6 text-gray-200"
          >
            <div className="flex items-center gap-2">
              <User className="w-5 h-5" />
              <span>{post.author}</span>
            </div>
            <div className="flex items-center gap-2">
              <Calendar className="w-5 h-5" />
              <span>{post.date}</span>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Article Content */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Back Button */}
          <Link to="/blog">
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              whileHover={{ x: -5 }}
              className="flex items-center gap-2 text-blue-600 mb-8 hover:text-blue-700"
            >
              <ArrowLeft className="w-5 h-5" />
              <span>Back to Blog</span>
            </motion.button>
          </Link>

          {/* Share Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="flex justify-end mb-8"
          >
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-full hover:bg-gray-50 transition-colors">
              <Share2 className="w-4 h-4" />
              <span>Share</span>
            </button>
          </motion.div>

          {/* Article Body */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="prose prose-lg max-w-none"
            dangerouslySetInnerHTML={{ __html: post.content }}
            style={{
              lineHeight: "1.8",
            }}
          />

          {/* CTA Section */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mt-16 p-8 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-2xl text-white text-center"
          >
            <h3 className="text-2xl mb-4">Ready to Build Your Dream Pool?</h3>
            <p className="mb-6">Let our expert team help you create the perfect pool for your home</p>
            <Link to="/quote">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-white text-blue-600 px-8 py-3 rounded-full"
              >
                Get a Free Quote
              </motion.button>
            </Link>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
