import { Facebook, Twitter, Youtube, Instagram, Hexagon } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-12 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8 mb-8">
          <div>
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 bg-primary rounded-lg flex items-center justify-center">
                <Hexagon className="w-4 h-4 text-primary-foreground" />
              </div>
              <span className="font-bold text-foreground">Crypto<span className="text-primary">Edu</span></span>
            </div>
            <p className="text-xs text-muted-foreground mb-4">
              Your gateway to professional crypto education. Master blockchain, forex, and copy trading.
            </p>
            <div className="flex gap-3">
              <Facebook className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <Twitter className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <Youtube className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
              <Instagram className="w-4 h-4 text-muted-foreground hover:text-foreground cursor-pointer transition-colors" />
            </div>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">Company</h4>
            <ul className="space-y-2">
              <li><Link to="/about" className="text-xs text-muted-foreground hover:text-foreground transition-colors">About us</Link></li>
              <li><Link to="/blog" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Blog</Link></li>
              <li><Link to="/contact" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Contact us</Link></li>
              <li><Link to="/pricing" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Pricing</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">Trading</h4>
            <ul className="space-y-2">
              <li><Link to="/forex-trading" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Forex Trading</Link></li>
              <li><Link to="/copy-trading" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Copy Trading</Link></li>
              <li><Link to="/courses" className="text-xs text-muted-foreground hover:text-foreground transition-colors">Courses</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold text-foreground text-sm mb-4">Management</h4>
            <ul className="space-y-2">
              <li>
                <Link to="/admin" className="text-xs text-muted-foreground hover:text-primary transition-colors font-medium">Admin Portal</Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-border pt-6">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} CryptoEdu. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
