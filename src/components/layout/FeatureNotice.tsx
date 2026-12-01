import Link from 'next/link';
import { ArrowLeft, Send } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { TELEGRAM_CHANNEL_URL } from '@/lib/brand';

type FeatureNoticeProps = {
  eyebrow: string;
  title: string;
  description: string;
  primaryHref?: string;
  primaryLabel?: string;
  secondaryHref?: string;
  secondaryLabel?: string;
};

export default function FeatureNotice({
  eyebrow,
  title,
  description,
  primaryHref = '/shop',
  primaryLabel = 'رفتن به فروشگاه',
  secondaryHref = TELEGRAM_CHANNEL_URL,
  secondaryLabel = 'ارتباط با پشتیبانی',
}: FeatureNoticeProps) {
  return (
    <section className="mx-auto flex min-h-80 w-full max-w-2xl flex-col items-center justify-center rounded-3xl border border-stone-100 bg-white px-6 py-10 text-center shadow-sm">
      <p className="text-sm font-bold text-emerald-700">{eyebrow}</p>
      <h1 className="mt-2 text-2xl font-black text-stone-950">{title}</h1>
      <p className="mt-3 max-w-lg text-sm leading-7 text-stone-600">
        {description}
      </p>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button
          className="rounded-full bg-emerald-800 font-bold hover:bg-emerald-900"
          render={<Link href={primaryHref} />}
        >
          {primaryLabel}
          <ArrowLeft aria-hidden="true" className="size-4" />
        </Button>
        {secondaryHref.startsWith('http') ? (
          <a
            href={secondaryHref}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-stone-200 px-4 text-sm font-bold text-stone-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-800"
          >
            <Send aria-hidden="true" className="size-4" />
            {secondaryLabel}
          </a>
        ) : (
          <Link
            href={secondaryHref}
            className="inline-flex h-10 items-center justify-center gap-2 rounded-full border border-stone-200 px-4 text-sm font-bold text-stone-700 transition hover:border-sky-200 hover:bg-sky-50 hover:text-sky-800"
          >
            {secondaryLabel}
          </Link>
        )}
      </div>
    </section>
  );
}
