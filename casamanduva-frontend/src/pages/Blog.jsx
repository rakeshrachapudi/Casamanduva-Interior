import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import './Blog.css'

export default function Blog() {
  const blogPosts = [
    {
      id: 1,
      title: 'The Art of Minimalist Luxury Design',
      excerpt: 'Discover how less can truly be more in luxury interior design. Learn the principles of minimalism applied to high-end spaces.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
      date: 'December 15, 2024',
      author: 'Priya Sharma',
      category: 'Design Trends'
    },
    {
      id: 2,
      title: 'Sustainable Luxury: Premium Eco-Friendly Materials',
      excerpt: 'Explore the latest sustainable materials that don\'t compromise on luxury and elegance. From recycled fabrics to sustainable wood.',
      image: 'https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=500&h=300&fit=crop',
      date: 'December 10, 2024',
      author: 'Rajesh Kumar',
      category: 'Sustainability'
    },
    {
      id: 3,
      title: 'Color Psychology in Interior Design',
      excerpt: 'Understanding how colors affect mood and perception. Master the use of neutral palettes to create sophisticated spaces.',
      image: 'https://images.unsplash.com/photo-1540932239986-310128078ceb?w=500&h=300&fit=crop',
      date: 'December 5, 2024',
      author: 'Anjali Desai',
      category: 'Design Basics'
    },
    {
      id: 4,
      title: '2025 Interior Design Trends: What\'s Next?',
      excerpt: 'Stay ahead of the curve with the latest interior design trends for 2025. From materials to aesthetics, we\'ve got you covered.',
      image: 'https://images.unsplash.com/photo-1552321554-5fefe8c9ef14?w=500&h=300&fit=crop',
      date: 'November 28, 2024',
      author: 'Vikram Singh',
      category: 'Trends'
    },
    {
      id: 5,
      title: 'Lighting Design: Creating Ambiance with Light',
      excerpt: 'The role of lighting in luxury interiors. Learn how to use different light sources to create the perfect ambiance.',
      image: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=500&h=300&fit=crop',
      date: 'November 20, 2024',
      author: 'Priya Sharma',
      category: 'Design Basics'
    },
    {
      id: 6,
      title: 'Home Office Design for the Modern Professional',
      excerpt: 'Create a productive and elegant home office that balances work and comfort. Design tips for the contemporary workspace.',
      image: 'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500&h=300&fit=crop',
      date: 'November 12, 2024',
      author: 'Rajesh Kumar',
      category: 'Functional Design'
    }
  ]

  return (
    <div className="blog-page">
      {/* Hero */}
      <motion.section
        className="blog-hero"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <div className="blog-hero-overlay"></div>
        <div className="blog-hero-content">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            Design Inspiration & Insights
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
          >
            Stay updated with the latest trends, tips, and insights in luxury interior design
          </motion.p>
        </div>
      </motion.section>

      {/* Blog Grid */}
      <section className="blog-section">
        <div className="container">
          <div className="blog-grid">
            {blogPosts.map((post, index) => (
              <motion.article
                key={post.id}
                className="blog-card"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                viewport={{ once: true }}
              >
                <div className="blog-image">
                  <img src={post.image} alt={post.title} />
                  <span className="blog-category">{post.category}</span>
                </div>
                <div className="blog-content">
                  <div className="blog-meta">
                    <span className="blog-date">{post.date}</span>
                    <span className="blog-author">By {post.author}</span>
                  </div>
                  <h2>{post.title}</h2>
                  <p>{post.excerpt}</p>
                  <Link to="#" className="read-more">
                    Read More →
                  </Link>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="newsletter-section">
        <div className="container newsletter-box">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
          >
            Subscribe to Our Newsletter
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            viewport={{ once: true }}
          >
            Get weekly inspiration and design tips delivered to your inbox
          </motion.p>
          <motion.form
            className="newsletter-form"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            viewport={{ once: true }}
          >
            <input type="email" placeholder="Your email address" required />
            <button type="submit" className="btn btn-primary">Subscribe</button>
          </motion.form>
        </div>
      </section>
    </div>
  )
}
