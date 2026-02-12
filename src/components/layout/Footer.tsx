import { Link } from 'react-router-dom';
import Logo from '@/components/ui/Logo';
import { useContentItem } from '@/contexts/ContentContext';
import { MapPin, Phone, Mail, Instagram, Facebook, MessageSquare, Youtube } from 'lucide-react';

export default function Footer() {
  // Get content from CMS - Connected to Supabase
  const contactAddress = useContentItem('contact-address', 'Bangalore, Karnataka, India');
  const contactEmail = useContentItem('contact-email', 'support@snaptechfix.com');
  const contactPhone = useContentItem('contact-phone', '+91 7483517447');
  const footerDescription = useContentItem('footer-description', 'Your trusted partner for all mobile device needs. Expert repairs, fair buyback prices, and quality service.');

  return (
    <footer className="border-t mt-16 bg-gradient-to-t from-[#e8ecf3] to-transparent">
      <div className="container mx-auto px-4 py-10 grid gap-8 md:grid-cols-3">
        <div className="min-w-0 overflow-hidden">
          <div className="mb-4">
            <Logo variant="full" size="sm" showTagline={true} />
          </div>
          <p className="text-sm text-muted-foreground leading-relaxed break-words">{footerDescription}</p>
        </div>
        <div className="min-w-0">
          <h4 className="font-semibold mb-2 text-primary">Quick Links</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li><Link to="/buy" className="hover:text-primary">Buy</Link></li>
            <li><Link to="/buyback" className="hover:text-primary">Buy Back</Link></li>
            <li><Link to="/repair" className="hover:text-primary">Repair</Link></li>
            <li><Link to="/training" className="hover:text-primary">Training</Link></li>
          </ul>
        </div>
        <div className="min-w-0">
          <h4 className="font-semibold mb-2 text-primary">Contact Us (NAP)</h4>
          <div className="nap-footer text-sm text-muted-foreground leading-relaxed">
            <strong className="text-foreground">Snap Tech Fix</strong><br />
            Shop No. XX, 86/1, 4th Block, Jayanagar,<br />
            Bengaluru, Karnataka 560011<br />
            📞 +91 74835 17447 | 📧 info@snaptechfix.com<br />
            <a href="https://snaptechfix.com" className="hover:text-primary underline">snaptechfix.com</a>
          </div>

          {/* Social Media Icons */}
          <div className="mt-4">
            <h5 className="font-medium mb-2 text-primary">Follow Us</h5>
            <div className="flex items-center gap-4">
              <a
                href="https://www.instagram.com/snaptechfixindia/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Follow us on Instagram"
              >
                <img src="/images/instagram.avif" alt="Instagram" className="w-8 h-8 object-contain" />
              </a>
              <a
                href="https://www.facebook.com/snaptechfix/"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Follow us on Facebook"
              >
                <img src="/images/facebook.webp" alt="Facebook" className="w-8 h-8 object-contain" />
              </a>
              <a
                href={`https://wa.me/${contactPhone.replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity"
                aria-label="Contact us on WhatsApp"
              >
                <img src="/images/whatsapp.webp" alt="WhatsApp" className="w-8 h-8 object-contain" />
              </a>
              <a
                href="https://www.youtube.com/@SnapTechFixIndia/shorts"
                target="_blank"
                rel="noopener noreferrer"
                className="hover:opacity-80 transition-opacity flex items-center"
                aria-label="Subscribe to our YouTube channel"
              >
                <img src="/images/youtube.png" alt="YouTube" className="w-12 h-12 object-contain" />
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="py-4 text-center text-xs text-muted-foreground">© {new Date().getFullYear()} SnapTechFix. All rights reserved.</div>
    </footer>
  );
}
