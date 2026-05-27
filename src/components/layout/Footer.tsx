"use client";

import Link from "next/link";
import { 
  ShoppingBag, 
  Mail, 
  Phone, 
  MapPin, 
  ArrowRight,
  ShieldCheck,
  Truck,
  RotateCcw,
  CreditCard
} from "lucide-react";
import { useTranslation } from "@/i18n/LocaleProvider";

export default function Footer() {
  const { t, locale, dir } = useTranslation();
  const ArrowIcon = dir === 'rtl' ? 
    ({ className }: { className: string }) => (
      <ArrowRight className={`${className} rotate-180`} />
    ) : ArrowRight;

  return (
    <footer className="bg-slate-950 dark:bg-slate-950 text-slate-200 border-t border-slate-900 dark:border-slate-800 relative overflow-hidden">
      {/* Decorative background glows */}
      <div className="absolute top-0 start-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 end-1/4 w-96 h-96 bg-amber-500/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Trust Badges Bar */}
      <div className="border-b border-slate-900 dark:border-slate-800 bg-slate-950/50 backdrop-blur-md">
        <div className="container mx-auto max-w-screen-xl px-6 py-10">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <Truck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">{t('footer.freeShipping')}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{t('footer.freeShippingDesc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <RotateCcw className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">{t('footer.easyReturns')}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{t('footer.easyReturnsDesc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">{t('footer.secureCheckout')}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{t('footer.secureCheckoutDesc')}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 group">
              <div className="w-12 h-12 rounded-2xl bg-slate-900 flex items-center justify-center text-primary group-hover:scale-110 transition-transform duration-300">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-white">{t('footer.premiumQuality')}</h4>
                <p className="text-xs text-slate-400 mt-0.5">{t('footer.premiumQualityDesc')}</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="container mx-auto max-w-screen-xl px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 lg:gap-8">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-6">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center text-white font-black italic tracking-tighter text-lg shadow-lg shadow-primary/20 group-hover:scale-105 transition-transform duration-300">
                {t('common.brandShort')}
              </div>
              <span className="font-black text-2xl tracking-tighter italic text-white">
                {t('common.brand')}
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              {t('footer.tagline')}
            </p>
            <div className="flex items-center gap-3">
              <a href="#" aria-label="Facebook" className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-primary hover:text-white text-slate-400 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.85z" />
                </svg>
              </a>
              <a href="#" aria-label="Instagram" className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-primary hover:text-white text-slate-400 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <svg className="w-5 h-5 fill-none stroke-current stroke-2" viewBox="0 0 24 24" strokeLinecap="round" strokeLinejoin="round">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>
              <a href="#" aria-label="Twitter" className="w-10 h-10 rounded-xl bg-slate-900 hover:bg-primary hover:text-white text-slate-400 flex items-center justify-center transition-all duration-300 hover:-translate-y-1">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z" />
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Shop */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:start-0 after:w-8 after:h-0.5 after:bg-primary">
              {t('footer.quickShop')}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/products" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.allProducts')}
                </Link>
              </li>
              <li>
                <Link href="/categories" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.categories')}
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.featuredBrands')}
                </Link>
              </li>
              <li>
                <Link href="/products?discount=true" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.hotDeals')}
                </Link>
              </li>
            </ul>
          </div>

          {/* Customer Service */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:start-0 after:w-8 after:h-0.5 after:bg-primary">
              {t('footer.clientSupport')}
            </h4>
            <ul className="space-y-3 text-sm text-slate-400">
              <li>
                <Link href="/profile" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.myAccount')}
                </Link>
              </li>
              <li>
                <Link href="/profile/orders" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.trackOrder')}
                </Link>
              </li>
              <li>
                <Link href="/wishlist" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.myWishlist')}
                </Link>
              </li>
              <li>
                <a href="#" className="hover:text-primary transition-colors flex items-center gap-1 group">
                  <ArrowIcon className="w-3.5 h-3.5 opacity-0 group-hover:opacity-100 transition-opacity -ms-4 group-hover:ms-0 duration-300" />
                  {t('footer.faqSupport')}
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-sm tracking-widest uppercase mb-6 relative after:content-[''] after:absolute after:bottom-[-8px] after:start-0 after:w-8 after:h-0.5 after:bg-primary">
              {t('footer.contactUs')}
            </h4>
            <ul className="space-y-4 text-sm text-slate-400">
              <li className="flex items-start gap-3">
                <MapPin className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                <span>{t('footer.address')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-primary shrink-0" />
                <span>{t('footer.phone')}</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-primary shrink-0" />
                <a href={`mailto:${t('footer.email')}`} className="hover:text-primary transition-colors">{t('footer.email')}</a>
              </li>
            </ul>
          </div>

        </div>
      </div>

      {/* Copyright Bar */}
      <div className="border-t border-slate-900 dark:border-slate-800 bg-slate-950 py-8">
        <div className="container mx-auto max-w-screen-xl px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-slate-500">
            {t('footer.copyright', { year: String(new Date().getFullYear()) })}
          </p>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 opacity-50 hover:opacity-80 transition-opacity">
              <CreditCard className="w-4 h-4 text-slate-400" />
              <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">{t('footer.paymobSecure')}</span>
            </div>
            <div className="h-4 w-px bg-slate-800" />
            <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">
              {t('footer.termsPrivacy')}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
