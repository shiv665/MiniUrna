import { motion } from 'framer-motion';
import { MessageCircle, Instagram } from 'lucide-react';

export default function ProductCard({ product, index = 0 }) {
    const whatsappMessage = encodeURIComponent(
        `Hi! I'd like to order the "${product.name}" (₹${product.price}) from MiniUrna.`
    );

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="product-card group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-500 border border-primary-light/20"
        >
            {/* Image */}
            <div className="relative overflow-hidden aspect-square bg-cream">
                <img
                    src={product.image}
                    alt={product.name}
                    className="product-card-img w-full h-full object-cover"
                    loading="lazy"
                />
                {/* Category Badge */}
                <div className="absolute top-3 left-3">
                    <span className="bg-white/90 backdrop-blur-sm text-text-dark text-xs font-medium px-3 py-1 rounded-full">
                        {product.category}
                    </span>
                </div>
                {/* Hover Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>

            {/* Content */}
            <div className="p-5">
                <div className="flex items-start justify-between mb-2">
                    <h3 className="font-heading font-semibold text-lg text-text-dark group-hover:text-primary transition-colors duration-300">
                        {product.name}
                    </h3>
                    <span className="text-primary font-bold text-lg whitespace-nowrap ml-2">
                        ₹{product.price}
                    </span>
                </div>

                <p className="text-text-light text-sm leading-relaxed mb-4 line-clamp-2">
                    {product.description}
                </p>

                {/* CTA Buttons */}
                <div className="flex gap-2">
                    <a
                        href={`https://wa.me/919999999999?text=${whatsappMessage}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-green-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:bg-green-600 transition-all duration-300 hover:shadow-lg hover:shadow-green-500/25"
                    >
                        <MessageCircle size={16} />
                        WhatsApp
                    </a>
                    <a
                        href="https://instagram.com/miniurna"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex-1 flex items-center justify-center gap-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-4 py-2.5 rounded-xl text-sm font-medium hover:from-purple-600 hover:to-pink-600 transition-all duration-300 hover:shadow-lg hover:shadow-pink-500/25"
                    >
                        <Instagram size={16} />
                        Instagram
                    </a>
                </div>
            </div>
        </motion.div>
    );
}
