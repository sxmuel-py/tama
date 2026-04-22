import Image from "next/image";
import { Bike, Check, ShieldCheck, ShoppingBag } from "lucide-react";
import { heroFeatures } from "@/constants/site";

function FeatureItem({
  title,
  description,
  Icon,
}: {
  title: string;
  description: string;
  Icon: typeof Bike;
}) {
  return (
    <div className="flex items-center gap-3">
      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-orange-400/28 bg-orange-500/8 text-orange-300">
        <Icon className="h-4 w-4" />
      </div>
      <div>
        <p className="text-[0.82rem] font-bold uppercase tracking-[0.04em] text-white">
          {title}
        </p>
        <p className="text-xs text-white/62">{description}</p>
      </div>
    </div>
  );
}

export function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-white/8 bg-[#070707]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_8%_30%,rgba(107,10,13,0.96),transparent_34%),linear-gradient(90deg,rgba(65,8,10,0.96)_0%,rgba(14,9,9,0.94)_38%,rgba(7,7,7,0.6)_65%,rgba(16,49,7,0.55)_100%)]" />
      <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 md:px-6 lg:px-8 xl:grid-cols-[0.98fr_1.08fr_0.48fr]">
        <div className="relative z-10 flex flex-col justify-between py-6 xl:py-8">
          <div className="space-y-6">
            <span className="inline-flex w-fit items-center rounded-full border border-amber-400/40 bg-[#4e2100] px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] text-yellow-200">
              Tama Edibles
            </span>

            <div className="space-y-4">
              <h1 className="font-display max-w-xl text-5xl font-black uppercase leading-[0.94] text-white sm:text-6xl lg:text-[4.85rem]">
                Best <span className="text-orange-400">Ewa Agoyin</span> In Lagos
              </h1>
              <p className="max-w-md text-[1.02rem] leading-8 text-white/84">
                Delicious, healthy & freshly prepared meals delivered fast to
                your doorstep.
              </p>
            </div>

            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2 xl:grid-cols-4">
              {heroFeatures.map((feature) => (
                <FeatureItem
                  key={feature.title}
                  title={feature.title}
                  description={feature.description}
                  Icon={feature.icon}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-col gap-4 sm:flex-row">
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-md bg-[#ff6a00] px-10 py-4 text-lg font-bold text-white shadow-[0_16px_40px_rgba(255,106,0,0.25)]"
            >
              Order Now
            </a>
            <a
              href="#menu"
              className="inline-flex items-center justify-center rounded-md border border-white/20 bg-transparent px-10 py-4 text-lg font-medium text-white"
            >
              View Menu
            </a>
          </div>
        </div>

        <div className="relative z-10 overflow-hidden xl:min-h-[560px]">
          <div className="absolute inset-x-8 bottom-8 top-20 rounded-full bg-[radial-gradient(circle,rgba(255,122,26,0.22),transparent_60%)] blur-3xl" />
          <div className="relative flex h-full min-h-[360px] items-end justify-center md:min-h-[500px] xl:min-h-[560px]">
            <Image
              src="/images/ewa/ewa-agoyin-bread.jpg"
              alt="Ewa Agoyin with plantain and Agege bread"
              width={980}
              height={960}
              className="relative z-10 h-[360px] w-auto rounded-[2rem] object-contain drop-shadow-[0_40px_70px_rgba(0,0,0,0.62)] sm:h-[480px] xl:h-[540px]"
              priority
            />
          </div>
        </div>

        <div className="relative z-10 grid self-start overflow-hidden rounded-2xl border border-white/10 xl:mt-3">
          <div className="bg-[linear-gradient(180deg,rgba(138,9,10,0.92),rgba(113,6,7,0.93))] p-6">
            <p className="text-2xl font-black uppercase tracking-tight text-yellow-300">
              We Deliver
            </p>
            <h2 className="mt-1 font-display text-5xl font-black uppercase leading-none text-white">
              Daily!
            </h2>

            <ul className="mt-6 space-y-4">
              {[
                "Ewa Agoyin",
                "Soups & Meals",
                "Food Bowls",
                "Outdoor & Indoor Catering",
              ].map((item) => (
                <li key={item} className="flex items-center gap-3 text-base text-white">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-white text-[#7c0000]">
                    <Check className="h-4 w-4" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="bg-[linear-gradient(180deg,#f7b110,#f9a602)] p-6 text-black">
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-black/10">
                <Bike className="h-6 w-6" />
              </div>
              <div>
                <h3 className="font-display text-[1.85rem] font-black uppercase leading-tight">
                  Fastest Daily Doorstep Delivery
                </h3>
                <p className="mt-1 text-base font-medium text-black/72">
                  Across Lagos State
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
