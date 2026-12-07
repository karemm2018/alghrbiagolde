'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { SECTION_VIEWPORT, LUXURY_EASE } from '@/lib/motion';
import { z } from 'zod';
import { createSubmission } from '@/app/actions/submissions';
import { SaudiRiyalIcon } from '@/components/ui/SaudiRiyal';
import CustomSelect from '@/components/ui/CustomSelect';
import {
  AlertCircle, BadgeCheck, Bath, BedDouble, Building2, CheckCircle, Loader2,
  MapPin, Phone, Send, UserRound, Wallet,
  type LucideIcon,
} from 'lucide-react';

const TITLE_OPTIONS = [
  { value: 'السيد', label: 'السيد' },
  { value: 'السيدة', label: 'السيدة' },
  { value: 'شركة', label: 'شركة' },
];

const PROPERTY_TYPE_OPTIONS = [
  { value: 'شقة', label: 'شقة سكنية' },
  { value: 'فيلا', label: 'فيلا مستقلة' },
  { value: 'ملحق', label: 'ملحق روف / بنتهاوس' },
  { value: 'مشروع ابو هايل افينيو', label: 'مشروع أبو هايل أفينيو' },
  { value: 'مشروع امل ستارز', label: 'مشروع أمل ستارز' },
  { value: 'مشروع ريناد غاليري', label: 'مشروع ريناد غاليري' },
  { value: 'مشروع هتان التيسير', label: 'مشروع هتان التيسير' },
];

const CITY_OPTIONS = [
  { value: 'جدة', label: 'جدة' },
  { value: 'الرياض', label: 'الرياض' },
  { value: 'مكة المكرمة', label: 'مكة المكرمة' },
  { value: 'المدينة المنورة', label: 'المدينة المنورة' },
  { value: 'الدمام / الخبر', label: 'الدمام / الخبر' },
  { value: 'أخرى', label: 'مدينة أخرى' },
];

const BEDROOMS_OPTIONS = [
  { value: '1', label: '1 غرفة' },
  { value: '2', label: '2 غرف' },
  { value: '3', label: '3 غرف' },
  { value: '4', label: '4 غرف' },
  { value: '5', label: '5 غرف' },
  { value: '6+', label: '6+ غرف' },
];

const BATHROOMS_OPTIONS = [
  { value: '1', label: '1 حمام' },
  { value: '2', label: '2 حمام' },
  { value: '3', label: '3 حمامات' },
  { value: '4', label: '4 حمامات' },
  { value: '5+', label: '5+ حمامات' },
];

const contactSchema = z.object({
  title: z.string().min(1, 'الرجاء اختيار اللقب'),
  fullName: z.string().trim().min(2, 'الرجاء إدخال الاسم'),
  phone: z.string().trim().min(8, 'رقم التليفون يجب أن يكون 8 أرقام على الأقل'),
  propertyType: z.string().min(1, 'الرجاء اختيار نوع العقار أو المشروع'),
  city: z.string().optional(),
  bedrooms: z.string().optional(),
  bathrooms: z.string().optional(),
  budget: z.string().optional(),
});

type ContactFormData = z.infer<typeof contactSchema>;

const initialFormData: ContactFormData = {
  title: 'السيد',
  fullName: '',
  phone: '',
  propertyType: 'شقة',
  city: 'جدة',
  bedrooms: '4',
  bathrooms: '3',
  budget: '',
};

const fieldClassName =
  'w-full min-w-0 h-11 bg-[#102344]/80 border border-white/20 focus:border-gold-primary/80 focus:bg-[#152a4c] rounded-xl px-3.5 text-sm sm:text-base text-white text-right placeholder:text-text-muted/75 placeholder:text-right focus:outline-none focus:ring-2 focus:ring-gold-primary/35 transition-colors font-el-messiri';

const customSelectBtnClass =
  'w-full min-w-0 h-11 flex items-center justify-between gap-1.5 bg-[#102344]/80 border border-white/20 hover:border-gold-primary/60 focus:border-gold-primary/80 rounded-xl px-3 text-sm sm:text-base text-white font-medium text-right focus:outline-none focus:ring-2 focus:ring-gold-primary/35 transition-colors cursor-pointer font-el-messiri';

function FieldLabel({ htmlFor, icon: Icon, children, required = false, tone = 'text-gold-primary' }: {
  htmlFor: string;
  icon: LucideIcon;
  children: React.ReactNode;
  required?: boolean;
  tone?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="flex items-center gap-1 sm:gap-1.5 text-sm font-semibold text-[#d5dfed] mb-1.5 leading-snug">
      <Icon aria-hidden="true" className={`w-3.5 h-3.5 sm:w-4 sm:h-4 shrink-0 ${tone}`} />
      <span>{children}{required && <span className="text-gold-primary"> *</span>}</span>
    </label>
  );
}

export default function ContactFormSection() {
  const shouldReduceMotion = useReducedMotion();
  const [formData, setFormData] = useState<ContactFormData>(initialFormData);

  const [errors, setErrors] = useState<Partial<Record<keyof ContactFormData, string>>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);

  const updateField = (name: keyof ContactFormData, value: string) => {
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: undefined }));
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    updateField(name as keyof ContactFormData, value);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitError(null);
    setSubmitSuccess(false);

    const validation = contactSchema.safeParse(formData);
    if (!validation.success) {
      const fieldErrors: Partial<Record<keyof ContactFormData, string>> = {};
      validation.error.issues.forEach(issue => {
        if (issue.path[0]) {
          fieldErrors[issue.path[0] as keyof ContactFormData] = issue.message;
        }
      });
      setErrors(fieldErrors);
      return;
    }

    setErrors({});
    setIsSubmitting(true);

    try {
      const data = validation.data;
      const fullName = `${data.title} ${data.fullName}`.trim();
      const messageNotes = `نوع العقار: ${data.propertyType} | المدينة: ${data.city || 'غير محدد'} | الغرف: ${data.bedrooms || 'غير محدد'} | الحمامات: ${data.bathrooms || 'غير محدد'} | الميزانية: ${data.budget || 'غير محدد'}`;

      const res = await createSubmission({
        name: fullName,
        phone: data.phone,
        subject: `طلب تواصل جديد: ${data.propertyType}`,
        message: messageNotes,
        type: 'contact',
        resident_type: 'citizen',
        notes: messageNotes
      });

      if (res.success) {
        setSubmitSuccess(true);
        setFormData(initialFormData);
      } else {
        setSubmitError(res.error || 'حدث خطأ أثناء تقديم الطلب. الرجاء المحاولة مرة أخرى.');
      }
    } catch {
      setSubmitError('تعذر الاتصال بالخادم. الرجاء المحاولة لاحقاً.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact-section" className="relative w-full py-16 sm:py-24 bg-gradient-to-b from-bg-deep via-bg-navy to-bg-deep border-y border-border-gold/15 z-10 overflow-x-clip" data-pf-full-bleed>
      <div className="absolute top-1/2 start-1/2 -translate-x-1/2 -translate-y-1/2 w-[37.5rem] h-[37.5rem] bg-gradient-to-r from-gold-primary/10 via-brand-primary/10 to-gold-primary/10 rounded-full blur-3xl z-0 pointer-events-none opacity-80"></div>

      <div className="relative w-full px-5 sm:px-7 lg:px-0 lg:w-[var(--pf-framed-width)] mx-auto z-10 text-center">
        <div className="space-y-3 sm:space-y-4 max-w-3xl mx-auto px-2 sm:px-0">
          <div className="flex items-center justify-center gap-3">
            <div className="h-[2px] w-12 bg-gold-primary"></div>
            <span className="text-xs sm:text-sm font-bold text-gold-primary font-el-messiri">اتصل بنا</span>
            <div className="h-[2px] w-12 bg-gold-primary"></div>
          </div>
          <h2 className="text-2xl sm:text-4xl font-bold text-white leading-tight font-el-messiri">أبق على اتصال</h2>
          <p className="text-base text-text-secondary leading-relaxed max-w-xl mx-auto font-el-messiri">
            تمتلك شركتنا العقارية عدداً من القوائم الفاخرة والحصرية المثالية للعملاء الراغبين في التملك أو الاستثمار.
          </p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: shouldReduceMotion ? 0 : 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={SECTION_VIEWPORT}
          transition={{ duration: shouldReduceMotion ? 0.05 : 1.1, ease: LUXURY_EASE }}
          className="w-full max-w-4xl mx-auto mt-8 sm:mt-12 z-10"
        >
          <div className="relative bg-[#0B1A34]/80 backdrop-blur-2xl border border-white/20 p-4 sm:p-7 lg:p-8 rounded-3xl shadow-[0_28px_68px_rgba(0,0,0,0.6),inset_0_1px_1px_rgba(255,255,255,0.2)]">
            <div className="absolute top-0 start-10 end-10 h-[1.5px] bg-gradient-to-r from-transparent via-gold-light/70 to-transparent pointer-events-none"></div>

            {submitSuccess ? (
              <div className="py-10 px-4 text-center space-y-4">
                <CheckCircle className="w-16 h-16 text-status-available mx-auto" />
                <h3 className="text-xl sm:text-2xl font-bold text-white font-el-messiri">تم إرسال طلبك بنجاح!</h3>
                <p className="text-base text-text-secondary max-w-md mx-auto">
                  شكراً لتواصلك معنا. سيقوم مستشارنا العقاري بالاتصال بك في أقرب وقت.
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitSuccess(false)}
                  className="mt-4 h-11 px-8 text-sm sm:text-base font-bold btn-premium-gold rounded-full"
                >
                  إرسال طلب آخر
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 sm:space-y-5 text-start" noValidate>
                {submitError && (
                  <div className="p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm flex items-center gap-2">
                    <AlertCircle className="w-5 h-5 shrink-0" />
                    <span>{submitError}</span>
                  </div>
                )}

                {/* Personal information — Compact Row 1 (Title + Full Name), Row 2 (Phone right-aligned) on Mobile */}
                <div className="space-y-3">
                  <h3 className="text-sm sm:text-base font-bold text-gold-primary border-s-2 border-gold-primary ps-2.5">معلومات شخصية</h3>
                  <div className="grid grid-cols-[minmax(5.75rem,0.34fr)_minmax(0,1fr)] sm:grid-cols-[minmax(7rem,0.55fr)_minmax(0,1.25fr)_minmax(0,1.2fr)] gap-2.5 sm:gap-3.5">
                    <div className="min-w-0">
                      <FieldLabel htmlFor="contact-title" icon={BadgeCheck}>اللقب</FieldLabel>
                      <CustomSelect
                        id="contact-title"
                        title="اختيار اللقب"
                        options={TITLE_OPTIONS}
                        value={formData.title}
                        onChange={(val) => updateField('title', val)}
                        buttonClassName={customSelectBtnClass}
                      />
                      {errors.title && <p className="text-xs text-red-400 mt-1">{errors.title}</p>}
                    </div>

                    <div className="min-w-0">
                      <FieldLabel htmlFor="contact-full-name" icon={UserRound} required>
                        {formData.title === 'شركة' ? 'اسم الجهة' : 'الاسم الثلاثي'}
                      </FieldLabel>
                      <input
                        id="contact-full-name"
                        name="fullName"
                        type="text"
                        dir="rtl"
                        autoComplete="name"
                        placeholder={formData.title === 'شركة' ? 'اسم الجهة' : 'الاسم الثلاثي'}
                        value={formData.fullName}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={!!errors.fullName}
                        aria-describedby={errors.fullName ? 'contact-name-error' : undefined}
                        className={fieldClassName}
                      />
                      {errors.fullName && <p id="contact-name-error" className="text-xs text-red-400 mt-1">{errors.fullName}</p>}
                    </div>

                    <div className="min-w-0 col-span-2 sm:col-span-1">
                      <FieldLabel htmlFor="contact-phone" icon={Phone} tone="text-[#91c9ad]" required>رقم التليفون</FieldLabel>
                      <input
                        id="contact-phone"
                        name="phone"
                        type="tel"
                        inputMode="tel"
                        autoComplete="tel"
                        dir="rtl"
                        placeholder="05xxxxxxxx"
                        value={formData.phone}
                        onChange={handleChange}
                        aria-required="true"
                        aria-invalid={!!errors.phone}
                        aria-describedby={errors.phone ? 'contact-phone-error' : undefined}
                        className={`${fieldClassName} tabular-nums`}
                      />
                      {errors.phone && <p id="contact-phone-error" className="text-xs text-red-400 mt-1">{errors.phone}</p>}
                    </div>
                  </div>
                </div>

                {/* Property preferences — 50/50 Type & City (CustomSelect), 50/50 Rooms & Baths, Budget full-width on mobile */}
                <div className="space-y-3 pt-1">
                  <h3 className="text-sm sm:text-base font-bold text-gold-primary border-s-2 border-gold-primary ps-2.5">معلومات العقار المطلوب</h3>

                  {/* Row 1: Property Type + Preferred City (50/50) */}
                  <div className="grid grid-cols-2 gap-2.5 sm:gap-3.5">
                    <div className="min-w-0">
                      <FieldLabel htmlFor="contact-property-type" icon={Building2}>نوع العقار</FieldLabel>
                      <CustomSelect
                        id="contact-property-type"
                        title="اختيار نوع العقار"
                        options={PROPERTY_TYPE_OPTIONS}
                        value={formData.propertyType}
                        onChange={(val) => updateField('propertyType', val)}
                        buttonClassName={customSelectBtnClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <FieldLabel htmlFor="contact-city" icon={MapPin} tone="text-[#9ebdd6]">المدينة</FieldLabel>
                      <CustomSelect
                        id="contact-city"
                        title="اختيار المدينة المفضلة"
                        options={CITY_OPTIONS}
                        value={formData.city || 'جدة'}
                        onChange={(val) => updateField('city', val)}
                        buttonClassName={customSelectBtnClass}
                      />
                    </div>
                  </div>

                  {/* Row 2: Bedrooms + Bathrooms (50/50) + Budget (Full width below on mobile, 3rd col on desktop) */}
                  <div className="grid grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3.5">
                    <div className="min-w-0">
                      <FieldLabel htmlFor="contact-bedrooms" icon={BedDouble}>عدد الغرف</FieldLabel>
                      <CustomSelect
                        id="contact-bedrooms"
                        title="اختيار عدد الغرف"
                        options={BEDROOMS_OPTIONS}
                        value={formData.bedrooms || '4'}
                        onChange={(val) => updateField('bedrooms', val)}
                        buttonClassName={customSelectBtnClass}
                      />
                    </div>
                    <div className="min-w-0">
                      <FieldLabel htmlFor="contact-bathrooms" icon={Bath} tone="text-[#9ebdd6]">عدد الحمامات</FieldLabel>
                      <CustomSelect
                        id="contact-bathrooms"
                        title="اختيار عدد الحمامات"
                        options={BATHROOMS_OPTIONS}
                        value={formData.bathrooms || '3'}
                        onChange={(val) => updateField('bathrooms', val)}
                        buttonClassName={customSelectBtnClass}
                      />
                    </div>
                    <div className="min-w-0 col-span-2 lg:col-span-1">
                      <FieldLabel htmlFor="contact-budget" icon={Wallet}>
                        <span className="inline-flex items-center gap-1">
                          <span>الميزانية المتوقعة</span>
                          <SaudiRiyalIcon className="inline-block h-[0.95em] w-auto text-gold-primary" />
                        </span>
                      </FieldLabel>
                      <input
                        id="contact-budget"
                        name="budget"
                        type="text"
                        dir="rtl"
                        inputMode="decimal"
                        placeholder="مثال: 800,000"
                        value={formData.budget}
                        onChange={handleChange}
                        className={`${fieldClassName} tabular-nums`}
                      />
                    </div>
                  </div>
                </div>

                <div className="pt-1.5">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full h-11 px-6 text-sm sm:text-base font-bold btn-premium-gold rounded-full shadow-[0_8px_24px_rgba(201,169,110,0.3),inset_0_1.5px_1px_rgba(255,255,255,0.5)] cursor-pointer flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="w-4 h-4 sm:w-5 sm:h-5 animate-spin" />
                        <span>جاري إرسال الطلب...</span>
                      </>
                    ) : (
                      <>
                        <Send aria-hidden="true" className="w-4 h-4" />
                        <span>إرسال الطلب</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
