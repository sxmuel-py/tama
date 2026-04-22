import Image from "next/image";
import Link from "next/link";
import { MapPin, MessageCircleMore, Timer } from "lucide-react";

export function Footer() {
  return (
    <footer id="footer" className="bg-[#74080b]">
      <div className="mx-auto max-w-7xl px-5 py-6 text-white md:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-[1.15fr_0.7fr_0.85fr]">
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-16">
                <Image
                  src="/TAMA LOGO.jpg"
                  alt="Tama Edibles logo"
                  fill
                  className="object-contain"
                  sizes="64px"
                />
              </div>
              <div>
                <p className="font-display text-2xl font-bold uppercase tracking-[0.14em] text-white">
                  Tama Edibles
                </p>
              </div>
            </div>
            <p className="max-w-xl text-base leading-7 text-white/82">
              Premium Nigerian food products delivered nationwide. NAFDAC
              approved. Trusted by 500+ customers.
            </p>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-yellow-300">
              Quick Links
            </p>
            <div className="mt-4 flex flex-col gap-3 text-base text-white/88">
              <Link href="#">Home</Link>
              <Link href="#menu">Products</Link>
              <Link href="#cta">Place an Order</Link>
            </div>
          </div>

          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.24em] text-yellow-300">
              Contact
            </p>
            <div className="mt-4 space-y-3 text-base text-white/88">
              <p className="flex items-center gap-2">
                <MessageCircleMore className="h-4 w-4 text-yellow-300" />
                +234 800 000 0000
              </p>
              <p className="flex items-center gap-2">
                <MapPin className="h-4 w-4 text-yellow-300" />
                Lagos, Nigeria
              </p>
              <p className="flex items-center gap-2">
                <Timer className="h-4 w-4 text-yellow-300" />
                Mon-Sat, 8am–7pm
              </p>
            </div>
          </div>
        </div>

        <p className="mt-6 border-t border-white/12 pt-4 text-sm text-white/60">
          © 2024 Tama Foods Ltd. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
