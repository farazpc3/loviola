import Link from 'next/link';
import {
  ArrowLeft,
  Banknote,
  LockKeyhole,
  PackageCheck,
  Send,
  ShoppingBag,
} from 'lucide-react';
import { Button } from '@/components/ui/button';

const assurances = [
  { icon: Send, label: 'ثبت سفارش فقط در تلگرام' },
  { icon: Banknote, label: 'بدون پیش‌پرداخت؛ پرداخت هنگام تحویل' },
  { icon: PackageCheck, label: 'بررسی کالا پیش از پرداخت' },
];

export default function HomeHero() {
  return (
    <section className="relative isolate overflow-hidden rounded-[2rem] bg-[#173b32] px-6 py-8 text-white shadow-xl shadow-emerald-950/10 sm:px-10 sm:py-12 lg:px-14 lg:py-14">
      <div
        aria-hidden="true"
        className="absolute -left-20 -top-28 -z-10 size-80 rounded-full bg-rose-300/15 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-40 right-1/3 -z-10 size-96 rounded-full bg-emerald-300/10 blur-3xl"
      />

      <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1.5 text-xs font-medium text-emerald-50">
            <span className="size-1.5 rounded-full bg-rose-300" />
            لاویولا، همراه مطمئن انتخاب شما
          </span>

          <h1 className="mt-5 text-3xl font-black leading-[1.35] tracking-tight sm:text-4xl lg:text-5xl">
            خرید دیلدو و محصولات بزرگسالان،
            <span className="text-rose-200"> با خیال آسوده</span>
          </h1>

          <p className="mt-4 max-w-xl text-sm leading-7 text-emerald-50/75 sm:text-base">
            محصول را در نشانی خود تحویل بگیرید، پیش از پرداخت بررسی و آزمایش
            کنید؛ ثبت سفارش فقط از طریق پشتیبانی تلگرام انجام می‌شود.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <Button
              className="h-11 rounded-full bg-white px-5 font-bold text-emerald-950 hover:bg-emerald-50"
              render={<Link href="#categories" />}
            >
              دیدن دسته‌بندی‌ها
              <ArrowLeft aria-hidden="true" className="size-4" />
            </Button>
            <Link
              href="/contact"
              className="rounded-full px-4 py-2.5 text-sm font-semibold text-white/85 transition hover:bg-white/10 hover:text-white"
            >
              راهنمای خرید
            </Link>
          </div>

          <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-3 border-t border-white/15 pt-5">
            {assurances.map(({ icon: Icon, label }) => (
              <li
                key={label}
                className="flex items-center gap-2 text-xs text-emerald-50/80 sm:text-sm"
              >
                <Icon
                  aria-hidden="true"
                  className="size-4 text-rose-200"
                  strokeWidth={1.8}
                />
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto flex aspect-[1.2/1] w-full max-w-md items-center justify-center">
          <div
            aria-hidden="true"
            className="absolute size-[78%] rounded-full border border-white/10 bg-white/[0.04]"
          />
          <div
            aria-hidden="true"
            className="absolute size-[58%] rounded-full border border-white/10"
          />
          <div className="relative flex size-36 items-center justify-center rounded-[2rem] bg-gradient-to-br from-rose-100 to-rose-200 text-emerald-950 shadow-2xl shadow-black/20 sm:size-44 sm:rounded-[2.5rem]">
            <ShoppingBag
              aria-hidden="true"
              className="size-16 sm:size-20"
              strokeWidth={1.35}
            />
            <span className="absolute -bottom-3 -left-3 flex size-12 items-center justify-center rounded-2xl bg-white text-emerald-800 shadow-lg sm:size-14">
              <LockKeyhole aria-hidden="true" className="size-6 sm:size-7" />
            </span>
          </div>
          <div className="absolute right-0 top-[15%] rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-lg backdrop-blur-md sm:right-2">
            <p className="text-[11px] text-emerald-50/70">پرداخت</p>
            <p className="mt-1 text-sm font-bold">پس از تحویل کالا</p>
          </div>
          <div className="absolute bottom-[12%] left-0 rounded-2xl border border-white/15 bg-white/10 px-4 py-3 shadow-lg backdrop-blur-md sm:left-2">
            <p className="text-[11px] text-emerald-50/70">ثبت سفارش</p>
            <p className="mt-1 text-sm font-bold">فقط در تلگرام</p>
          </div>
        </div>
      </div>
    </section>
  );
}
