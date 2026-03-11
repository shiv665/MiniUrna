import { Link } from 'react-router-dom';
import { Heart, Instagram, Mail, MapPin } from 'lucide-react';

const footerLinks = {
    shop: [
        { name: 'All Products', path: '/shop' },
        { name: 'Keychains', path: '/shop?category=keychains' },
        { name: 'Clips', path: '/shop?category=clips' },
    ],
    company: [
        { name: 'About Us', path: '/about' },
        { name: 'Contact', path: '/contact' },
    ],
    policies: [
        { name: 'Shipping Policy', path: '/contact#faq' },
        { name: 'Return Policy', path: '/contact#faq' },
        { name: 'FAQ', path: '/contact#faq' },
    ],
};

export default function Footer() {
    return (
        <footer className="bg-text-dark text-white/80">
            {/* Main Footer */}
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                    {/* Brand */}
                    <div className="lg:col-span-1">
                        <Link to="/" className="inline-block mb-4">
                            <span className="text-2xl font-heading font-bold">
                                Mini<span className="text-primary">Urna</span>
                            </span>
                        </Link>
                        <p className="text-white/60 text-sm leading-relaxed mb-6">
                            Handmade with AnHa — Crafting tiny treasures with love, one stitch at a time.
                        </p>
                        <div className="flex items-center gap-3">
                            <a
                                href="https://instagram.com/miniurna"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all duration-300 hover:scale-110"
                            >
                                <Instagram size={18} />
                            </a>
                            <a
                                href="mailto:miniurna@gmail.com"
                                className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-primary transition-all duration-300 hover:scale-110"
                            >
                                <Mail size={18} />
                            </a>
                        </div>
                    </div>

                    {/* Shop Links */}
                    <div>
                        <h4 className="font-heading text-white font-semibold mb-4 text-lg">Shop</h4>
                        <ul className="space-y-3">
                            {footerLinks.shop.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-white/60 hover:text-primary transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Company Links */}
                    <div>
                        <h4 className="font-heading text-white font-semibold mb-4 text-lg">Company</h4>
                        <ul className="space-y-3">
                            {footerLinks.company.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-white/60 hover:text-primary transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>

                    {/* Policies */}
                    <div>
                        <h4 className="font-heading text-white font-semibold mb-4 text-lg">Help</h4>
                        <ul className="space-y-3">
                            {footerLinks.policies.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        to={link.path}
                                        className="text-sm text-white/60 hover:text-primary transition-colors duration-300"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
            </div>

            {/* Bottom Bar */}
            <div className="border-t border-white/10">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-xs text-white/40">
                            © {new Date().getFullYear()} MiniUrna. All rights reserved.
                        </p>
                        <p className="text-xs text-white/40 flex items-center gap-1">
                            Made with <Heart size={12} className="text-primary fill-primary" /> by MiniUrna
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
