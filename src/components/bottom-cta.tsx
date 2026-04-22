import Image from "next/image";
import { MessageCircleMore } from "lucide-react";

export function BottomCta() {
  return (
    <section
      id="cta"
      className="overflow-hidden border-b border-white/8 bg-[linear-gradient(90deg,#7d090c,#760406_45%,#6a0407_100%)]"
    >
      <div className="mx-auto grid max-w-7xl items-center gap-6 px-5 py-6 md:px-6 lg:px-8 xl:grid-cols-[0.72fr_1fr_auto]">
        <div className="relative hidden h-40 overflow-hidden rounded-t-[5rem] rounded-b-2xl border border-white/10 bg-black/20 xl:block">
          <Image
            src="/images/ewa/ewa-agoyin-plantain.jpg"
            alt="Ewa Agoyin meal for final call to action"
            fill
            className="object-cover"
            sizes="24vw"
          />
        </div>

        <div>
          <h2 className="font-display text-5xl font-bold uppercase leading-tight text-white">
            Craving something delicious?
          </h2>
          <p className="mt-3 text-2xl text-white/84">
            Place your order now and we&apos;ll deliver to you hot & fresh!
          </p>
        </div>

        <div className="flex flex-col gap-4">
          <a
            href="#menu"
            className="inline-flex items-center justify-center rounded-md bg-[#f7b110] px-8 py-4 text-xl font-bold text-black"
          >
            Order Now
          </a>
          <a
            href="https://wa.me/2348000000000"
            className="inline-flex items-center justify-center gap-2 text-xl text-white"
          >
            <MessageCircleMore className="h-6 w-6" />
            Chat on WhatsApp
          </a>
        </div>
      </div>
    </section>
  );
}
