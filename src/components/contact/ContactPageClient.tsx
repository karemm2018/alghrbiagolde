// src/app/contact/page.tsx
'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { SECTION_VIEWPORT, createFadeUpVariants, createStaggerContainer } from '@/lib/motion';
import { SITE_CONFIG } from '@/lib/siteConfig';
import { CONTACT_INFO, buildWhatsAppUrl } from '@/lib/contact';
import {
  MapPin,
  Building,
  Phone,
  Mail,
  Clock,
  CheckCircle,
  Send,
  MessageCircle,
  ArrowUpLeft,
  Navigation,
  User,
  HelpCircle
} from 'lucide-react';
import {
  InstagramIcon,
  LinkedinIcon,
  YoutubeIcon,
} from '@/components/ui/SocialIcons';
import { useInquiryStore } from '@/store/useInquiryStore';
import { createSubmission } from '@/app/actions/submissions';
import CustomSelect from '@/components/ui/CustomSelect';

const SUBJECT_OPTIONS = [
  { value: 'general', label: 'استفسار عام' },
  { value: 'buy', label: 'شراء وحدة سكنية فاخرة' },
  { value: 'invest', label: 'فرص ومشاريع استثمارية' },
  { value: 'visit', label: 'طلب حجز موعد معاينة ميدانية' },
];

export default function ContactPageClient() {
  const openInquiry = useInquiryStore((state) => state.open);
  const shouldReduceMotion = useReducedMotion();

  // Form States
  const [residentType, setResidentType] = useState<'citizen' | 'resident'>('citizen');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('general');
  const [message, setMessage] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [formSuccess, setFormSuccess] = useState(false);

  // Active Branch Switcher State
  const [activeBranch, setActiveBranch] = useState<'jeddah' | 'riyadh'>('jeddah');

  // Unified deliberate luxury entry animations
  const fadeUpVariants = createFadeUpVariants(shouldReduceMotion);

  // Submit Handler for contact form
  const handleContactSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSending(true);

    const type = 'contact';
    const subStr = subject === 'general' ? 'استفسار عام' : subject === 'sales' ? 'طلب مبيعات' : 'طلب معاينة أو حجز';

    try {
      const res = await createSubmission({
        name,
        phone,
        email,
        subject: subStr,
        message,
        type,
        resident_type: residentType
      });

      if (res.success) {
        setFormSuccess(true);
        // Reset form fields
        setResidentType('citizen');
        setName('');
        setPhone('');
        setEmail('');
        setSubject('general');
        setMessage('');
        
        // Auto dismiss success screen after 4 seconds
        setTimeout(() => {
          setFormSuccess(false);
        }, 4000);
      } else {
        alert(res.error || 'حدث خطأ أثناء إرسال طلبك');
      }
    } catch (err) {
      console.error(err);
      alert('حدث خطأ في الشبكة، يرجى المحاولة لاحقاً');
    } finally {
      setIsSending(false);
    }
  };

  return (
    <div dir="rtl" className="bg-[#060D1A] text-white min-h-screen relative overflow-x-clip font-el-messiri bg-[linear-gradient(rgba(201,169,110,0.015)_1px,transparent_1px),linear-gradient(90deg,rgba(201,169,110,0.015)_1px,transparent_1px)] bg-[size:50px_50px]">
      
      {/* Static Glowing spots - radial gradient, zero CPU overhead (no keyframe animations) */}
      <div className="absolute top-[20%] right-[10%] w-[31.25rem] h-[31.25rem] bg-gradient-to-br from-gold-primary/8 to-transparent rounded-full blur-[130px] pointer-events-none -z-10" />
      <div className="absolute bottom-[20%] left-[10%] w-[31.25rem] h-[31.25rem] bg-gradient-to-tr from-brand-primary/8 to-transparent rounded-full blur-[130px] pointer-events-none -z-10" />

      {/* ----------------------------------------------------
         1. Parallax Luxury Hero Banner (100vh with 4 Direct Contact Cards Inside)
         ---------------------------------------------------- */}
      <section className="relative w-full min-h-[100svh] lg:min-h-[100dvh] flex flex-col items-center justify-center overflow-hidden pt-20 pb-12" data-pf-full-bleed>
        {/* Background Image - Priority loaded & optimized */}
        <Image
          src="/hero-bg-3.webp"
          alt="شركة الغربية الذهبية للتطوير العقاري"
          fill
          className="object-cover object-center"
          priority
        />
        {/* Dark Luxury Gradient Overlay + rich top midnight scrim so mobile & desktop header copy stays crisp */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#060D1A]/75 via-[#060D1A]/65 to-[#060D1A] z-10 pointer-events-none" />
        <div className="absolute top-0 inset-x-0 h-[28vh] min-h-[14rem] bg-gradient-to-b from-[#060D1A]/90 via-[#060D1A]/55 to-transparent z-10 pointer-events-none" aria-hidden="true" />

        {/* Content on Top - Centered Header + 4 Direct Contact Cards */}
        <div className="relative z-20 w-full pt-8 sm:pt-12 lg:pt-8 flex flex-col items-center justify-center">
          <div className="text-center w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto flex flex-col items-center justify-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-block py-2 px-4 text-sm font-bold text-gold-primary bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-4"
            >
              الريادة والخدمة الاستثنائية
            </motion.span>
            
            <motion.h1
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="pf-type-h1 font-bold text-white font-el-messiri"
            >
              تواصل مباشر{' '}
              <span className="bg-gradient-to-r from-gold-light via-gold-primary to-gold-warm text-gold-gradient font-bold whitespace-nowrap">مع مستشارينا</span>
            </motion.h1>
            
            <motion.p
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-300 max-w-[24rem] sm:max-w-[28rem] mx-auto leading-relaxed mt-4 font-el-messiri"
            >
              استشارات عقارية فورية عبر الهاتف أو المراسلة المباشرة.
            </motion.p>
          </div>

          {/* Direct Contact Channels Cards — Directly underneath subtitle inside Hero */}
          <div className="w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto mt-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={{
                hidden: {},
                visible: { transition: { staggerChildren: 0.08, delayChildren: 0.2 } }
              }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4"
            >
              {/* Card 1: Direct Phone */}
              <motion.div
                variants={fadeUpVariants}
                className="min-w-0 p-4 sm:p-6 lg:px-3 lg:py-4 xl:p-6 bg-[#081427]/92 backdrop-blur-xl border border-gold-primary/40 rounded-2xl shadow-[0_18px_42px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col items-center justify-between text-center relative group hover:border-gold-primary/70 transition-all duration-300"
              >
                <div className="w-full text-center mb-3">
                  <span className="text-xs text-text-muted block mb-1">الاتصال المباشر</span>
                  <h4 className="text-base font-bold text-white font-el-messiri">هاتف المبيعات</h4>
                </div>
                <div className="w-full flex items-center justify-center gap-2 mb-4 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-primary shrink-0 group-hover:bg-gold-primary group-hover:text-bg-midnight transition-colors">
                    <Phone className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm lg:text-xs xl:text-sm 2xl:text-base text-text-secondary font-el-messiri tabular-nums truncate">
                    <bdi dir="ltr">{CONTACT_INFO.unifiedNumber}</bdi>
                  </p>
                </div>
                <a
                  href={CONTACT_INFO.unifiedTelHref}
                  className="w-full py-2 px-3 text-base font-bold btn-premium-gold rounded-xl flex items-center justify-center gap-2 font-el-messiri cursor-pointer"
                >
                  <span>اتصل الآن</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </a>
              </motion.div>

              {/* Card 2: WhatsApp */}
              <motion.div
                variants={fadeUpVariants}
                className="min-w-0 p-4 sm:p-6 lg:px-3 lg:py-4 xl:p-6 bg-[#081427]/92 backdrop-blur-xl border border-gold-primary/40 rounded-2xl shadow-[0_18px_42px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col items-center justify-between text-center relative group hover:border-gold-primary/70 transition-all duration-300"
              >
                <div className="w-full text-center mb-3">
                  <span className="text-xs text-text-muted block mb-1">خدمة فورية</span>
                  <h4 className="text-base font-bold text-white font-el-messiri">واتساب المستشارين</h4>
                </div>
                <div className="w-full flex items-center justify-center gap-2 mb-4 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-status-available/20 border border-emerald-400/35 flex items-center justify-center text-emerald-300 shrink-0 group-hover:bg-status-available group-hover:text-white transition-colors">
                    <MessageCircle className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm lg:text-xs xl:text-sm 2xl:text-base text-text-secondary font-el-messiri tabular-nums truncate">
                    <bdi dir="ltr">{CONTACT_INFO.unifiedNumber}</bdi>
                  </p>
                </div>
                <a
                  href={buildWhatsAppUrl('السلام عليكم، أرغب في التواصل مع مستشار عقاري من الغربية الذهبية.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 text-base font-bold bg-status-available/25 hover:bg-status-available text-white border border-emerald-400/40 rounded-xl flex items-center justify-center gap-2 font-el-messiri transition-all cursor-pointer"
                >
                  <span>محادثة فورية</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </a>
              </motion.div>

              {/* Card 3: Official Email */}
              <motion.div
                variants={fadeUpVariants}
                className="min-w-0 p-4 sm:p-6 lg:px-3 lg:py-4 xl:p-6 bg-[#081427]/92 backdrop-blur-xl border border-gold-primary/40 rounded-2xl shadow-[0_18px_42px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col items-center justify-between text-center relative group hover:border-gold-primary/70 transition-all duration-300"
              >
                <div className="w-full text-center mb-3">
                  <span className="text-xs text-text-muted block mb-1">المراسلات الرسمية</span>
                  <h4 className="text-base font-bold text-white font-el-messiri">البريد الإلكتروني</h4>
                </div>
                <div className="w-full flex items-center justify-center gap-2 mb-4 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-primary shrink-0 group-hover:bg-gold-primary group-hover:text-bg-midnight transition-colors">
                    <Mail className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm lg:text-xs xl:text-sm 2xl:text-base text-text-secondary font-el-messiri truncate">
                    <bdi dir="ltr">{CONTACT_INFO.email}</bdi>
                  </p>
                </div>
                <a
                  href={CONTACT_INFO.emailHref}
                  className="w-full py-2 px-3 text-base font-bold btn-premium-glass rounded-xl flex items-center justify-center gap-2 font-el-messiri cursor-pointer"
                >
                  <span>إرسال بريد</span>
                  <ArrowUpLeft className="w-4 h-4" />
                </a>
              </motion.div>

              {/* Card 4: Main Office */}
              <motion.div
                variants={fadeUpVariants}
                className="min-w-0 p-4 sm:p-6 lg:px-3 lg:py-4 xl:p-6 bg-[#081427]/92 backdrop-blur-xl border border-gold-primary/40 rounded-2xl shadow-[0_18px_42px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,255,255,0.1)] flex flex-col items-center justify-between text-center relative group hover:border-gold-primary/70 transition-all duration-300"
              >
                <div className="w-full text-center mb-3">
                  <span className="text-xs text-text-muted block mb-1">مقر الإدارة العامة</span>
                  <h4 className="text-base font-bold text-white font-el-messiri">المركز الرئيسي</h4>
                </div>
                <div className="w-full flex items-center justify-center gap-2 mb-4 min-w-0">
                  <div className="w-7 h-7 rounded-lg bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-primary shrink-0 group-hover:bg-gold-primary group-hover:text-bg-midnight transition-colors">
                    <MapPin className="w-3.5 h-3.5" />
                  </div>
                  <p className="text-sm lg:text-xs xl:text-sm 2xl:text-base text-text-secondary font-el-messiri truncate">
                    {SITE_CONFIG.address.full}
                  </p>
                </div>
                <a
                  href={SITE_CONFIG.address.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-2 px-3 text-base font-bold btn-premium-glass rounded-xl flex items-center justify-center gap-2 font-el-messiri cursor-pointer"
                >
                  <span>الاتجاهات</span>
                  <Navigation className="w-4 h-4" />
                </a>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ----------------------------------------------------
         2. Main Content: Form & Corporate Branches Info
         ---------------------------------------------------- */}
      <section className="py-12 relative z-10 w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-12 items-stretch">
          
          {/* Right Column: Luxury Message Form (Col span 7) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            variants={fadeUpVariants}
            className="lg:col-span-7 min-w-0"
          >
            <div className="p-6 sm:p-8 bg-[#FAF8F5] border border-gold-primary/35 rounded-2xl shadow-[0_30px_70px_rgba(201,169,110,0.12)] h-full flex flex-col justify-between relative overflow-hidden group">
              {/* Metallic Gold Top Accent Bar */}
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-primary to-transparent" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold-primary/5 to-transparent blur-2xl pointer-events-none rounded-full" />
              
              <AnimatePresence mode="wait">
                {!formSuccess ? (
                  <motion.div
                    key="contact-form"
                    initial="hidden"
                    animate="visible"
                    exit="hidden"
                    variants={{
                      hidden: {},
                      visible: { transition: { staggerChildren: 0.05 } }
                    }}
                  >
                    <motion.h3 
                      variants={fadeUpVariants}
                      className="pf-type-h3 font-bold text-[#060D1A] mb-2 font-el-messiri text-start"
                    >
                      إرسال استفسار استثماري
                    </motion.h3>
                    <motion.p 
                      variants={fadeUpVariants}
                      className="pf-type-caption text-slate-600 mb-6 max-w-[25.5rem] leading-relaxed text-start"
                    >
                      أرسل بياناتك وسنتواصل معك خلال 24س.
                    </motion.p>

                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      {/* Resident / Citizen Selection — Single row on mobile and desktop */}
                      <motion.div variants={fadeUpVariants} className="text-start">
                        <span className="block text-base font-semibold text-slate-800 mb-2">
                          الصفة
                        </span>
                        <div className="grid grid-cols-2 gap-2 p-1 bg-slate-200/80 border border-slate-300/90 rounded-xl">
                          <button
                            type="button"
                            onClick={() => setResidentType('citizen')}
                            className={`py-2 rounded-lg text-sm sm:text-base font-bold transition-all duration-300 font-el-messiri cursor-pointer text-center ${
 residentType === 'citizen'
 ? 'bg-white text-gold-deep border border-gold-primary/45 shadow-sm font-bold'
 : 'text-slate-700 hover:text-[#060D1A] bg-transparent'
 }`}
                          >
                            مواطن
                          </button>
                          <button
                            type="button"
                            onClick={() => setResidentType('resident')}
                            className={`py-2 rounded-lg text-sm sm:text-base font-bold transition-all duration-300 font-el-messiri cursor-pointer text-center ${
 residentType === 'resident'
 ? 'bg-white text-gold-deep border border-gold-primary/45 shadow-sm font-bold'
 : 'text-slate-700 hover:text-[#060D1A] bg-transparent'
 }`}
                          >
                            مقيم
                          </button>
                        </div>
                      </motion.div>

                      {/* Name input */}
                      <motion.div variants={fadeUpVariants} className="text-start">
                        <label htmlFor="contact-name" className="block text-base font-semibold text-slate-800 mb-2">
                          الاسم بالكامل
                        </label>
                        <div className="relative text-slate-500 focus-within:text-gold-deep transition-colors duration-300">
                          <User className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                          <input
                            id="contact-name"
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            className="w-full bg-white border border-slate-300 hover:border-gold-primary/70 focus:border-gold-deep rounded-xl ps-12 pe-4 py-3 text-base text-[#060D1A] placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgba(6,13,26,0.05)] focus:outline-none focus:ring-2 focus:ring-gold-primary/30 transition-all duration-300"
                            placeholder="الاسم الثلاثي للمستثمر"
                          />
                        </div>
                      </motion.div>

                      {/* Grid: Phone & Email */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                        <motion.div variants={fadeUpVariants} className="text-start">
                          <label htmlFor="contact-phone" className="block text-base font-semibold text-slate-800 mb-2">
                            رقم الجوال
                          </label>
                          <div className="relative text-slate-500 focus-within:text-gold-deep transition-colors duration-300">
                            <Phone className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                            <input
                              id="contact-phone"
                              type="tel"
                              required
                              pattern="^(05|009665|\+9665)\d{8}$"
                              value={phone}
                              onChange={(e) => setPhone(e.target.value)}
                              className="w-full bg-white border border-slate-300 hover:border-gold-primary/70 focus:border-gold-deep rounded-xl ps-12 pe-4 py-3 text-base text-[#060D1A] placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgba(6,13,26,0.05)] focus:outline-none focus:ring-2 focus:ring-gold-primary/30 transition-all duration-300 text-left font-el-messiri tabular-nums"
                              placeholder="05xxxxxxxx"
                            />
                          </div>
                        </motion.div>

                        <motion.div variants={fadeUpVariants} className="text-start">
                          <label htmlFor="contact-email" className="block text-base font-semibold text-slate-800 mb-2">
                            البريد الإلكتروني (اختياري)
                          </label>
                          <div className="relative text-slate-500 focus-within:text-gold-deep transition-colors duration-300">
                            <Mail className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none" />
                            <input
                              id="contact-email"
                              type="email"
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              className="w-full bg-white border border-slate-300 hover:border-gold-primary/70 focus:border-gold-deep rounded-xl ps-12 pe-4 py-3 text-base text-[#060D1A] placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgba(6,13,26,0.05)] focus:outline-none focus:ring-2 focus:ring-gold-primary/30 transition-all duration-300 text-left font-el-messiri tabular-nums"
                              placeholder="username@domain.com"
                            />
                          </div>
                        </motion.div>
                      </div>

                      {/* Dropdown / Subject */}
                      <motion.div variants={fadeUpVariants} className="text-start">
                        <label htmlFor="contact-subject" className="block text-base font-semibold text-slate-800 mb-2">
                          موضوع الاستفسار
                        </label>
                        <div className="relative text-slate-500 focus-within:text-gold-deep transition-colors duration-300">
                          <HelpCircle className="absolute start-3.5 top-1/2 -translate-y-1/2 w-4 h-4 pointer-events-none z-10" />
                          <CustomSelect
                            id="contact-subject"
                            title="موضوع الاستفسار"
                            options={SUBJECT_OPTIONS}
                            value={subject}
                            onChange={setSubject}
                            buttonClassName="w-full flex items-center justify-between gap-2 bg-white border border-slate-300 hover:border-gold-primary/70 focus:border-gold-deep rounded-xl ps-12 pe-4 py-3 text-base text-[#060D1A] shadow-[inset_0_1px_2px_rgba(6,13,26,0.05)] focus:outline-none focus:ring-2 focus:ring-gold-primary/30 transition-all duration-300 cursor-pointer font-el-messiri"
                          />
                        </div>
                      </motion.div>

                      {/* Message body */}
                      <motion.div variants={fadeUpVariants} className="text-start">
                        <label htmlFor="contact-message" className="block text-base font-semibold text-slate-800 mb-2">
                          تفاصيل الرسالة الاستثمارية
                        </label>
                        <div className="relative text-slate-500 focus-within:text-gold-deep transition-colors duration-300">
                          <MessageCircle className="absolute start-3.5 top-3.5 w-4 h-4 pointer-events-none" />
                          <textarea
                            id="contact-message"
                            required
                            rows={3}
                            value={message}
                            onChange={(e) => setMessage(e.target.value)}
                            className="w-full bg-white border border-slate-300 hover:border-gold-primary/70 focus:border-gold-deep rounded-xl ps-12 pe-4 py-3 text-base text-[#060D1A] placeholder:text-slate-500 shadow-[inset_0_1px_2px_rgba(6,13,26,0.05)] focus:outline-none focus:ring-2 focus:ring-gold-primary/30 transition-all duration-300 resize-none"
                            placeholder="اكتب استفسارك بالتفصيل للمشروع أو المواصفات..."
                          />
                        </div>
                      </motion.div>

                      {/* Submit Button */}
                      <motion.div variants={fadeUpVariants} className="pt-2">
                        <button
                          type="submit"
                          disabled={isSending}
                          className="w-full py-3 px-6 rounded-full text-base font-bold btn-premium-gold flex items-center justify-center gap-2 cursor-pointer transition-all duration-300 font-el-messiri disabled:opacity-50 shadow-md"
                        >
                          {isSending ? (
                            <>
                              <svg className="animate-spin h-5 w-5 text-bg-midnight" fill="none" viewBox="0 0 24 24">
                                <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                              </svg>
                              <span>جاري إرسال طلبكم...</span>
                            </>
                          ) : (
                            <>
                              <Send className="w-4 h-4 shrink-0" />
                              <span>إرسال الرسالة الاستثمارية</span>
                            </>
                          )}
                        </button>
                      </motion.div>
                    </form>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success-screen"
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.4 }}
                    className="py-12 flex flex-col items-center justify-center text-center space-y-6"
                  >
                    <div className="w-20 h-20 rounded-full bg-gold-primary/10 border-2 border-gold-primary flex items-center justify-center shadow-lg shadow-gold-primary/5">
                      <CheckCircle className="w-10 h-10 text-gold-primary" />
                    </div>
                    
                    <div className="space-y-2 max-w-[28rem]">
                      <h4 className="pf-type-h3 font-bold text-[#060D1A] font-el-messiri">
                        تم استلام رسالتكم بنجاح
                      </h4>
                      <p className="text-base text-gold-deep font-semibold">
                        رقم المتابعة الخاص بطلبكم: <span className="font-el-messiri tabular-nums text-slate-800">#AG-{Math.floor(1000 + Math.random() * 9000)}</span>
                      </p>
                      <p className="text-base text-slate-600 leading-relaxed pt-2">
                        نشكر اهتمامكم بشركة الغربية الذهبية. تم توجيه رسالتكم للقسم المعني وسيتواصل معكم المستشار الاستثماري المختص عبر الهاتف أو الواتساب خلال ساعات معدودة.
                      </p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Left Column: Branch Switcher, Details, Map (Unified Premium Card) */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={SECTION_VIEWPORT}
            variants={fadeUpVariants}
            className="lg:col-span-5 min-w-0"
          >
            <div className="p-4 sm:p-8 bg-[#FAF8F5] border border-gold-primary/35 rounded-2xl shadow-[0_30px_70px_rgba(201,169,110,0.12)] h-full flex flex-col justify-between gap-6 relative overflow-hidden group">
              <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-primary to-transparent" />
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-gold-primary/5 to-transparent blur-2xl pointer-events-none rounded-full" />
              
              {/* Switcher & Header */}
              <div className="space-y-4">
                <motion.h3 
                  variants={fadeUpVariants}
                  className="text-sm font-bold text-gold-deep font-el-messiri text-start"
                >
                  <span className="tracking-wider uppercase">CORPORATE OFFICES</span> / مكاتبنا وفروعنا
                </motion.h3>
                
                <motion.div 
                  variants={fadeUpVariants}
                  className="grid grid-cols-2 gap-2 p-1 bg-slate-200/50 border border-slate-200/80 rounded-2xl sm:rounded-full"
                >
                  <button
                    type="button"
                    onClick={() => setActiveBranch('jeddah')}
                    className={`py-2 rounded-full text-base font-bold transition-all duration-300 font-el-messiri cursor-pointer ${
 activeBranch === 'jeddah'
 ? 'btn-premium-gold shadow-md shadow-gold-primary/10'
 : 'text-slate-600 hover:text-[#060D1A] bg-transparent'
 }`}
                  >
                    المركز الرئيسي (جدة)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveBranch('riyadh')}
                    className={`py-2 rounded-full text-base font-bold transition-all duration-300 font-el-messiri cursor-pointer ${
 activeBranch === 'riyadh'
 ? 'btn-premium-gold shadow-md shadow-gold-primary/10'
 : 'text-slate-600 hover:text-[#060D1A] bg-transparent'
 }`}
                  >
                    فرع نجد (الرياض)
                  </button>
                </motion.div>
              </div>

              <div className="flex-1 flex flex-col justify-center min-h-[13.75rem]">
                <AnimatePresence mode="wait">
                  {activeBranch === 'jeddah' ? (
                    <motion.div
                      key="jeddah-branch"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
                      }}
                      className="space-y-6 text-start"
                    >
                      <motion.div variants={fadeUpVariants} className="flex items-center gap-2 pb-2 border-b border-slate-200">
                        <Building className="w-5 h-5 text-gold-primary shrink-0" />
                        <h4 className="font-bold text-[#060D1A] pf-type-h3 font-el-messiri">{SITE_CONFIG.branches.jeddah.title}</h4>
                      </motion.div>
                      
                      <div className="space-y-4 text-base text-slate-600">
                        <motion.p variants={fadeUpVariants} className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-gold-primary shrink-0 mt-1" />
                          <span>{SITE_CONFIG.branches.jeddah.address}</span>
                        </motion.p>
                        <motion.p variants={fadeUpVariants} className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-gold-primary shrink-0" />
                          <span className="font-el-messiri tabular-nums" dir="ltr">{SITE_CONFIG.branches.jeddah.phone}</span>
                        </motion.p>
                        <motion.p variants={fadeUpVariants} className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-gold-primary shrink-0" />
                          <span className="font-el-messiri text-base break-all">{SITE_CONFIG.branches.jeddah.email}</span>
                        </motion.p>
                        <motion.p variants={fadeUpVariants} className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-gold-primary shrink-0" />
                          <span>{SITE_CONFIG.branches.jeddah.hours}</span>
                        </motion.p>
                      </div>

                      <motion.div variants={fadeUpVariants} className="pt-2 flex flex-wrap gap-3">
                        <a
                          href={SITE_CONFIG.branches.jeddah.telHref}
                          className="py-3 px-6 btn-premium-gold text-base font-bold rounded-full flex items-center gap-2 transition-all shadow-sm"
                        >
                          <Phone className="w-4 h-4" /> اتصل بنا
                        </a>
                        <a
                          href={buildWhatsAppUrl(SITE_CONFIG.branches.jeddah.whatsappGreeting)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-6 bg-[#137347] hover:bg-[#0F5D39] border border-emerald-600/30 text-white rounded-full text-base font-bold flex items-center gap-2 transition-all shadow-sm"
                        >
                          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                          <span>مراسلة فورية</span>
                        </a>
                      </motion.div>
                    </motion.div>
                  ) : (
                    <motion.div
                      key="riyadh-branch"
                      initial="hidden"
                      animate="visible"
                      exit="hidden"
                      variants={{
                        hidden: { opacity: 0 },
                        visible: { opacity: 1, transition: { staggerChildren: 0.05 } }
                      }}
                      className="space-y-6 text-start"
                    >
                      <motion.div variants={fadeUpVariants} className="flex items-center gap-2 pb-2 border-b border-slate-200">
                        <Building className="w-5 h-5 text-gold-primary shrink-0" />
                        <h4 className="font-bold text-[#060D1A] pf-type-h3 font-el-messiri">{SITE_CONFIG.branches.riyadh.title}</h4>
                      </motion.div>
                      
                      <div className="space-y-4 text-base text-slate-600">
                        <motion.p variants={fadeUpVariants} className="flex items-start gap-3">
                          <MapPin className="w-4 h-4 text-gold-primary shrink-0 mt-1" />
                          <span>{SITE_CONFIG.branches.riyadh.address}</span>
                        </motion.p>
                        <motion.p variants={fadeUpVariants} className="flex items-center gap-3">
                          <Phone className="w-4 h-4 text-gold-primary shrink-0" />
                          <span className="font-el-messiri tabular-nums" dir="ltr">{SITE_CONFIG.branches.riyadh.phone}</span>
                        </motion.p>
                        <motion.p variants={fadeUpVariants} className="flex items-center gap-3">
                          <Mail className="w-4 h-4 text-gold-primary shrink-0" />
                          <span className="font-el-messiri text-base break-all">{SITE_CONFIG.branches.riyadh.email}</span>
                        </motion.p>
                        <motion.p variants={fadeUpVariants} className="flex items-center gap-3">
                          <Clock className="w-4 h-4 text-gold-primary shrink-0" />
                          <span>{SITE_CONFIG.branches.riyadh.hours}</span>
                        </motion.p>
                      </div>

                      <motion.div variants={fadeUpVariants} className="pt-2 flex flex-wrap gap-3">
                        <a
                          href={SITE_CONFIG.branches.riyadh.telHref}
                          className="py-3 px-6 btn-premium-gold text-base font-bold rounded-full flex items-center gap-2 transition-all shadow-sm"
                        >
                          <Phone className="w-4 h-4" /> اتصل بنا
                        </a>
                        <a
                          href={buildWhatsAppUrl(SITE_CONFIG.branches.riyadh.whatsappGreeting)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="py-3 px-6 bg-[#137347] hover:bg-[#0F5D39] border border-emerald-600/30 text-white rounded-full text-base font-bold flex items-center gap-2 transition-all shadow-sm"
                        >
                          <svg className="w-4 h-4 fill-current shrink-0" viewBox="0 0 24 24" aria-hidden="true">
                            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.454 5.709 1.455h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                          </svg>
                          <span>مراسلة فورية</span>
                        </a>
                      </motion.div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* HQ Building Showcase & Google Maps Link (Docked at the bottom) */}
              <motion.div 
                variants={fadeUpVariants}
                className="pt-4 border-t border-slate-200 flex flex-wrap gap-4 items-center"
              >
                {/* Thumbnail of HQ Building */}
                <div className="relative w-full sm:w-20 h-20 rounded-xl overflow-hidden border border-gold-primary/20 shrink-0 shadow-sm">
                  <Image
                    src="/projects/villa_3d_render.webp"
                    alt="مقر المركز الرئيسي"
                    fill
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="text-start flex-1 min-w-[min(100%,11rem)] space-y-1">
                  <h4 className="font-bold text-[#060D1A] text-base font-el-messiri">موقع المركز الرئيسي</h4>
                  <p className="text-base text-slate-600 leading-relaxed font-el-messiri">
                    {SITE_CONFIG.address.full}.
                  </p>
                  <div className="pt-1">
                    <a
                      href={SITE_CONFIG.address.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-gold-deep hover:text-gold-primary text-base font-bold transition-colors font-el-messiri"
                    >
                      <Navigation className="w-3.5 h-3.5" />
                      <span>عرض الاتجاهات على خرائط Google</span>
                    </a>
                  </div>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ----------------------------------------------------
         3. Social Media Grid Section (Always ONE Row on Desktop)
         ---------------------------------------------------- */}
      <section className="py-16 sm:py-20 relative z-10 w-full px-4 sm:px-6 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto border-t border-white/5">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          variants={createStaggerContainer(0.16, 0.08)}
          className="flex flex-col items-center text-center mb-12"
        >
          <motion.span variants={fadeUpVariants} className="inline-block py-2 px-4 text-sm font-bold text-gold-primary bg-gold-primary/10 border border-gold-primary/30 rounded-full mb-3">
            منصاتنا الرقمية
          </motion.span>
          <motion.h2 variants={fadeUpVariants} className="pf-type-h2 font-bold text-white leading-tight font-el-messiri">
            تابعنا عبر منصاتنا
          </motion.h2>
          <motion.div variants={fadeUpVariants} className="mt-4 flex items-center justify-center gap-2">
            <div className="w-12 h-[1px] bg-gradient-to-r from-transparent to-gold-primary/60"></div>
            <div className="w-2 h-2 rotate-45 border border-gold-primary/50 bg-[#060D1A]"></div>
            <div className="w-12 h-[1px] bg-gradient-to-l from-transparent to-gold-primary/60"></div>
          </motion.div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={SECTION_VIEWPORT}
          variants={createStaggerContainer(0.16, 0.08)}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6"
        >
          {/* Instagram Card */}
          <motion.div
            variants={fadeUpVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-6 bg-[#FAF8F5] border border-gold-primary/35 rounded-2xl shadow-[0_15px_40px_rgba(201,169,110,0.08)] flex flex-col justify-between items-start text-start transition-all duration-300 relative group h-full min-w-0"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-primary to-transparent" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-primary/5 to-transparent blur-xl pointer-events-none rounded-full" />
            <div className="w-full">
              <div className="w-11 h-11 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-deep shadow-inner mb-4 transition-all duration-300 group-hover:bg-gold-primary group-hover:text-bg-midnight group-hover:border-gold-primary">
                <InstagramIcon className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#060D1A] pf-type-h3 font-el-messiri transition-colors duration-300 group-hover:text-gold-deep">{SITE_CONFIG.socials[0].labelAr}</h4>
              <span className="text-sm text-gold-deep font-el-messiri font-semibold break-all block mt-1 text-start"><bdi dir="ltr">{SITE_CONFIG.socials[0].handle}</bdi></span>
              <p className="pf-type-caption text-slate-600 leading-relaxed mt-3 mb-6 font-el-messiri text-start transition-colors duration-300 group-hover:text-slate-800">
                جولات يومية ولقطات حصرية من قلب مشاريعنا السكنية.
              </p>
            </div>
            <a
              href={SITE_CONFIG.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-white hover:bg-gold-primary/10 border border-slate-200 hover:border-gold-primary rounded-xl text-base font-bold text-slate-700 hover:text-gold-deep flex items-center justify-center gap-2 transition-all duration-300 shadow-sm mt-auto"
            >
              <span>متابعة الآن</span>
              <ArrowUpLeft className="w-4 h-4" />
            </a>
          </motion.div>

          {/* YouTube Card */}
          <motion.div
            variants={fadeUpVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-6 bg-[#FAF8F5] border border-gold-primary/35 rounded-2xl shadow-[0_15px_40px_rgba(201,169,110,0.08)] flex flex-col justify-between items-start text-start transition-all duration-300 relative group h-full min-w-0"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-primary to-transparent" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-primary/5 to-transparent blur-xl pointer-events-none rounded-full" />
            <div className="w-full">
              <div className="w-11 h-11 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-deep shadow-inner mb-4 transition-all duration-300 group-hover:bg-gold-primary group-hover:text-bg-midnight group-hover:border-gold-primary">
                <YoutubeIcon className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#060D1A] pf-type-h3 font-el-messiri transition-colors duration-300 group-hover:text-gold-deep">{SITE_CONFIG.socials[3].labelAr}</h4>
              <span className="text-sm text-gold-deep font-el-messiri font-semibold break-all block mt-1 text-start"><bdi dir="ltr">{SITE_CONFIG.socials[3].handle}</bdi></span>
              <p className="pf-type-caption text-slate-600 leading-relaxed mt-3 mb-6 font-el-messiri text-start transition-colors duration-300 group-hover:text-slate-800">
                أفلام معمارية وجولات مرئية فاخرة بتفاصيل عالية الدقة.
              </p>
            </div>
            <a
              href={SITE_CONFIG.socials[3].href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-white hover:bg-gold-primary/10 border border-slate-200 hover:border-gold-primary rounded-xl text-base font-bold text-slate-700 hover:text-gold-deep flex items-center justify-center gap-2 transition-all duration-300 shadow-sm mt-auto"
            >
              <span>زيارة القناة</span>
              <ArrowUpLeft className="w-4 h-4" />
            </a>
          </motion.div>

          {/* LinkedIn Card */}
          <motion.div
            variants={fadeUpVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-6 bg-[#FAF8F5] border border-gold-primary/35 rounded-2xl shadow-[0_15px_40px_rgba(201,169,110,0.08)] flex flex-col justify-between items-start text-start transition-all duration-300 relative group h-full min-w-0"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-primary to-transparent" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-primary/5 to-transparent blur-xl pointer-events-none rounded-full" />
            <div className="w-full">
              <div className="w-11 h-11 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-deep shadow-inner mb-4 transition-all duration-300 group-hover:bg-gold-primary group-hover:text-bg-midnight group-hover:border-gold-primary">
                <LinkedinIcon className="w-5 h-5" />
              </div>
              <h4 className="font-bold text-[#060D1A] pf-type-h3 font-el-messiri transition-colors duration-300 group-hover:text-gold-deep">{SITE_CONFIG.socials[2].labelAr}</h4>
              <span className="text-sm text-gold-deep font-el-messiri font-semibold break-all block mt-1 text-start"><bdi dir="ltr">{SITE_CONFIG.socials[2].handle}</bdi></span>
              <p className="pf-type-caption text-slate-600 leading-relaxed mt-3 mb-6 font-el-messiri text-start transition-colors duration-300 group-hover:text-slate-800">
                أخبارنا المؤسسية وشراكاتنا الاستراتيجية وفرص التعاون.
              </p>
            </div>
            <a
              href={SITE_CONFIG.socials[2].href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-white hover:bg-gold-primary/10 border border-slate-200 hover:border-gold-primary rounded-xl text-base font-bold text-slate-700 hover:text-gold-deep flex items-center justify-center gap-2 transition-all duration-300 shadow-sm mt-auto"
            >
              <span>تواصل مهنياً</span>
              <ArrowUpLeft className="w-4 h-4" />
            </a>
          </motion.div>

          {/* X (Twitter) Card */}
          <motion.div
            variants={fadeUpVariants}
            whileHover={{ y: -6, scale: 1.02 }}
            className="p-6 bg-[#FAF8F5] border border-gold-primary/35 rounded-2xl shadow-[0_15px_40px_rgba(201,169,110,0.08)] flex flex-col justify-between items-start text-start transition-all duration-300 relative group h-full min-w-0"
          >
            <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-gold-primary to-transparent" />
            <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-primary/5 to-transparent blur-xl pointer-events-none rounded-full" />
            <div className="w-full">
              <div className="w-11 h-11 rounded-2xl bg-gold-primary/10 border border-gold-primary/30 flex items-center justify-center text-gold-deep shadow-inner mb-4 transition-all duration-300 group-hover:bg-gold-primary group-hover:text-bg-midnight group-hover:border-gold-primary">
                <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </div>
              <h4 className="font-bold text-[#060D1A] pf-type-h3 font-el-messiri transition-colors duration-300 group-hover:text-gold-deep">{SITE_CONFIG.socials[1].labelAr}</h4>
              <span className="text-sm text-gold-deep font-el-messiri font-semibold break-all block mt-1 text-start"><bdi dir="ltr">{SITE_CONFIG.socials[1].handle}</bdi></span>
              <p className="pf-type-caption text-slate-600 leading-relaxed mt-3 mb-6 font-el-messiri text-start transition-colors duration-300 group-hover:text-slate-800">
                تحديثات فورية عن الطروحات الجديدة وأبرز أخبار السوق.
              </p>
            </div>
            <a
              href={SITE_CONFIG.socials[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3 px-4 bg-white hover:bg-gold-primary/10 border border-slate-200 hover:border-gold-primary rounded-xl text-base font-bold text-slate-700 hover:text-gold-deep flex items-center justify-center gap-2 transition-all duration-300 shadow-sm mt-auto"
            >
              <span>آخر التحديثات</span>
              <ArrowUpLeft className="w-4 h-4" />
            </a>
          </motion.div>
        </motion.div>
      </section>

    </div>
  );
}
