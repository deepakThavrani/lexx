import Link from "next/link";
import Logo from "./Logo";
import { Linkedin, Facebook, Youtube, Instagram, Twitter } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-neutral-50 border-t border-neutral-200 mt-24">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-14 grid grid-cols-2 md:grid-cols-5 gap-8">
        <div className="col-span-2">
          <Logo />
          <p className="text-sm text-neutral-600 mt-4 max-w-sm">
            Premium 3D models of world-famous brands for your designs. Contact brands directly and
            bring your ideas to life easily with Lexxus.
          </p>
          <div className="flex gap-2 mt-5">
            {[Linkedin, Facebook, Youtube, Instagram, Twitter].map((I, i) => (
              <div key={i} className="w-8 h-8 border border-neutral-300 rounded flex items-center justify-center">
                <I className="w-4 h-4" />
              </div>
            ))}
          </div>
        </div>

        <FooterCol title="Products" links={[["3D Models","/models"],["3D Scenes","/scenes"],["Textures","/textures"],["Brands","/brands"],["Artists","/artists"]]} />
        <FooterCol title="Company" links={[["About us","/about"],["Blog","/blog"],["Statistics","/statistics"],["Portfolio","/portfolio"]]} />
        <FooterCol title="Support" links={[["FAQ","/faq"],["Feedback","/feedback"],["Privacy Policy","/privacy"],["Terms of Service","/terms"],["License Terms","/license"]]} />
      </div>

      <div className="border-t border-neutral-200">
        <div className="max-w-[1400px] mx-auto px-4 lg:px-8 py-5 text-xs text-neutral-500 flex flex-col md:flex-row justify-between items-center gap-3">
          <span>© 2026 Owned by Lexxus LLC. All rights reserved.</span>
          <div className="flex gap-3 text-neutral-400">
            <span>VISA</span><span>Mastercard</span><span>UPI</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

function FooterCol({ title, links }: { title: string; links: [string, string][] }) {
  return (
    <div>
      <h4 className="font-semibold text-sm mb-4">{title}</h4>
      <ul className="space-y-2 text-sm text-neutral-600">
        {links.map(([l, h]) => (
          <li key={l}><Link href={h} className="hover:text-black">{l}</Link></li>
        ))}
      </ul>
    </div>
  );
}
