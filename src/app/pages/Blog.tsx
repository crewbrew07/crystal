import { motion } from "motion/react";
import { Link } from "react-router";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { Calendar, User, ArrowRight } from "lucide-react";

export function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: "Top 10 Pool Design Trends for 2026",
      excerpt: "Discover the latest trends in swimming pool design, from infinity edges to smart pool technology.",
      image: "https://images.unsplash.com/photo-1767555026411-76a6aaa3f3ef?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBpbmZpbml0eSUyMHBvb2x8ZW58MXx8fHwxNzc1MzMxNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Sarah Johnson",
      date: "April 1, 2026",
      category: "Design Trends",
    },
    {
      id: 2,
      title: "Pool Maintenance Guide: Keeping Your Pool Crystal Clear",
      excerpt: "Essential tips and tricks for maintaining your pool throughout the year, ensuring clean and safe water.",
      image: "https://images.unsplash.com/photo-1758530273222-440d6a8b0eea?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb29sJTIwbWFpbnRlbmFuY2UlMjBjbGVhbmluZ3xlbnwxfHx8fDE3NzUzMzE1MjF8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Michael Chen",
      date: "March 28, 2026",
      category: "Maintenance",
    },
    {
      id: 3,
      title: "Creating the Perfect Outdoor Oasis: Pool Landscaping Ideas",
      excerpt: "Transform your pool area into a stunning retreat with these professional landscaping tips and ideas.",
      image: "https://images.unsplash.com/photo-1655313219436-0327ee320e7c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb29sJTIwbGFuZHNjYXBlJTIwYXJjaGl0ZWN0dXJlfGVufDF8fHx8MTc3NTMzMTUyMnww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "David Martinez",
      date: "March 25, 2026",
      category: "Landscaping",
    },
    {
      id: 4,
      title: "Energy-Efficient Pool Technology: Save Money and the Environment",
      excerpt: "Learn about the latest energy-efficient pool equipment and how it can reduce your operating costs.",
      image: "https://images.unsplash.com/photo-1758612853656-def5033bccb5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb250ZW1wb3JhcnklMjBwb29sJTIwbmlnaHQlMjBsaWdodGluZ3xlbnwxfHx8fDE3NzUzMzE1MjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Emily Davis",
      date: "March 22, 2026",
      category: "Technology",
    },
    {
      id: 5,
      title: "Pool Safety: Essential Tips for Families with Children",
      excerpt: "Comprehensive guide to pool safety measures, equipment, and practices to keep your family safe.",
      image: "https://images.unsplash.com/photo-1562866470-3774249bef10?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwb29sJTIwcGFydHklMjBzdW1tZXJ8ZW58MXx8fHwxNzc1MzMxNTIzfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Michael Chen",
      date: "March 18, 2026",
      category: "Safety",
    },
    {
      id: 6,
      title: "Choosing the Right Pool Shape for Your Backyard",
      excerpt: "Explore different pool shapes and how to select the perfect design for your space and lifestyle.",
      image: "https://images.unsplash.com/photo-1763479142678-8e29f4edb538?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNreWFyZCUyMHBvb2wlMjBkZXNpZ258ZW58MXx8fHwxNzc1MzMxNTIwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
      author: "Sarah Johnson",
      date: "March 15, 2026",
      category: "Design",
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative h-96 flex items-center justify-center overflow-hidden">
        <motion.div
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
          className="absolute inset-0"
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1716801408923-c2149294dad2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxsdXh1cnklMjBzd2ltbWluZyUyMHBvb2wlMjBhZXJpYWx8ZW58MXx8fHwxNzc1MzMxNTE5fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Blog"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50" />
        </motion.div>
        <div className="relative z-10 text-center text-white max-w-3xl px-4">
          <motion.h1
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="text-5xl md:text-6xl mb-4"
          >
            Our Blog
          </motion.h1>
          <motion.p
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5, duration: 0.8 }}
            className="text-xl text-gray-200"
          >
            Expert insights, tips, and trends in pool design and maintenance
          </motion.p>
        </div>
      </section>

      {/* Featured Post */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl mb-2">Featured Post</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
          </motion.div>

          <Link to={`/blog/${blogPosts[0].id}`}>
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              whileHover={{ y: -10 }}
              className="grid md:grid-cols-2 gap-8 bg-white rounded-2xl shadow-xl overflow-hidden group"
            >
              <div className="relative h-96 overflow-hidden">
                <motion.div
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                  className="w-full h-full"
                >
                  <ImageWithFallback
                    src={blogPosts[0].image}
                    alt={blogPosts[0].title}
                    className="w-full h-full object-cover"
                  />
                </motion.div>
              </div>
              <div className="p-8 flex flex-col justify-center">
                <span className="inline-block bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm mb-4 w-fit">
                  {blogPosts[0].category}
                </span>
                <h3 className="text-3xl mb-4 group-hover:text-blue-600 transition-colors">
                  {blogPosts[0].title}
                </h3>
                <p className="text-gray-600 mb-6">{blogPosts[0].excerpt}</p>
                <div className="flex items-center gap-6 text-sm text-gray-500">
                  <div className="flex items-center gap-2">
                    <User className="w-4 h-4" />
                    <span>{blogPosts[0].author}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4" />
                    <span>{blogPosts[0].date}</span>
                  </div>
                </div>
                <div className="flex items-center gap-2 text-blue-600 mt-6">
                  <span>Read More</span>
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-2 transition-transform" />
                </div>
              </div>
            </motion.div>
          </Link>
        </div>
      </section>

      {/* Blog Posts Grid */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h2 className="text-3xl mb-2">Recent Posts</h2>
            <div className="h-1 w-20 bg-gradient-to-r from-blue-600 to-cyan-500 rounded-full" />
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {blogPosts.slice(1).map((post, index) => (
              <Link key={post.id} to={`/blog/${post.id}`}>
                <motion.div
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ y: -10 }}
                  className="bg-white rounded-2xl shadow-lg overflow-hidden group"
                >
                  <div className="relative h-56 overflow-hidden">
                    <motion.div
                      whileHover={{ scale: 1.1 }}
                      transition={{ duration: 0.4 }}
                      className="w-full h-full"
                    >
                      <ImageWithFallback
                        src={post.image}
                        alt={post.title}
                        className="w-full h-full object-cover"
                      />
                    </motion.div>
                    <span className="absolute top-4 left-4 bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-sm">
                      {post.category}
                    </span>
                  </div>
                  <div className="p-6">
                    <h3 className="text-xl mb-3 group-hover:text-blue-600 transition-colors">
                      {post.title}
                    </h3>
                    <p className="text-gray-600 text-sm mb-4">{post.excerpt}</p>
                    <div className="flex flex-col gap-2 text-xs text-gray-500">
                      <div className="flex items-center gap-2">
                        <User className="w-3 h-3" />
                        <span>{post.author}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        <Calendar className="w-3 h-3" />
                        <span>{post.date}</span>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
