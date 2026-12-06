// src/components/property/MortgageCalculator.tsx
'use client';

import React, { useState, useEffect } from 'react';
import { Property } from '@/lib/mockData';
import { Percent, Calendar, Calculator } from 'lucide-react';
import { PriceDisplay, SaudiRiyalIcon } from '@/components/ui/SaudiRiyal';

interface MortgageCalculatorProps {
  selectedProperty?: Property | null;
  onClose?: () => void;
}

export default function MortgageCalculator({ selectedProperty, onClose }: MortgageCalculatorProps) {
  const [price, setPrice] = useState<number>(730000);
  const [downPaymentPct, setDownPaymentPct] = useState<number>(10);
  const [years, setYears] = useState<number>(20);
  const [interestRate, setInterestRate] = useState<number>(3.5);

  const [monthlyInstallment, setMonthlyInstallment] = useState<number>(0);
  const [totalInterest, setTotalInterest] = useState<number>(0);
  const [totalPayment, setTotalPayment] = useState<number>(0);

  // Update calculator when property changes
  useEffect(() => {
    if (selectedProperty) {
      setPrice(selectedProperty.pricing.price);
      setDownPaymentPct(selectedProperty.pricing.downPaymentPct || 10);
    }
  }, [selectedProperty]);

  // Recalculate values
  useEffect(() => {
    const downPaymentAmount = price * (downPaymentPct / 100);
    const loanAmount = price - downPaymentAmount;
    
    if (loanAmount <= 0) {
      setMonthlyInstallment(0);
      setTotalInterest(0);
      setTotalPayment(0);
      return;
    }

    const monthlyRate = (interestRate / 100) / 12;
    const totalPayments = years * 12;

    let monthly = 0;
    if (monthlyRate === 0) {
      monthly = loanAmount / totalPayments;
    } else {
      monthly = loanAmount * (monthlyRate * Math.pow(1 + monthlyRate, totalPayments)) / (Math.pow(1 + monthlyRate, totalPayments) - 1);
    }

    const totalPaid = monthly * totalPayments;
    const interest = totalPaid - loanAmount;

    setMonthlyInstallment(Math.round(monthly));
    setTotalInterest(Math.round(interest));
    setTotalPayment(Math.round(totalPaid + downPaymentAmount));
  }, [price, downPaymentPct, years, interestRate]);

  // Format currency helper
  const formatCurrency = (amount: number) => <PriceDisplay amount={amount} />;

  const downPaymentAmount = price * (downPaymentPct / 100);
  const loanAmount = price - downPaymentAmount;

  return (
    <div className="w-full bg-bg-navy/80 backdrop-blur-md border border-border-gold rounded-2xl p-6 md:p-8 text-start">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pb-4 border-b border-border-white/10">
        <div className="flex items-center gap-2">
          <Calculator className="w-6 h-6 text-gold-primary" />
          <h3 className="text-lg font-bold text-text-primary">برنامج إتمام للحلول التمويلية | حاسبة الدعم</h3>
        </div>
        {onClose && (
          <button 
            type="button"
            className="text-xs text-text-muted hover:text-white px-3 py-1.5 rounded-lg bg-bg-royal border border-border-white/10 cursor-pointer"
            onClick={onClose}
          >
            إغلاق
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sliders / Inputs */}
        <div className="space-y-6">
          {/* Property Price Input */}
          <div>
            <label htmlFor="mortgage-price" className="flex items-center gap-1.5 text-xs font-semibold text-text-secondary mb-2">
              <span>سعر العقار</span>
              <SaudiRiyalIcon className="inline-block h-[1em] w-auto text-gold-primary" />
            </label>
            <div className="relative">
              <input
                id="mortgage-price"
                type="number"
                title="سعر العقار بالريال السعودي"
                placeholder="أدخل سعر العقار"
                className="w-full bg-bg-royal border border-border-blue/20 focus:border-gold-primary rounded-xl px-4 py-3 text-left font-el-messiri tabular-nums font-bold text-text-primary text-base focus:outline-none focus:ring-1 focus:ring-gold-primary"
                value={price}
                onChange={(e) => setPrice(Math.max(0, Number(e.target.value)))}
              />
              <SaudiRiyalIcon className="absolute top-1/2 right-4 -translate-y-1/2 h-4 w-auto text-text-muted pointer-events-none" />
            </div>
          </div>

          {/* Down Payment Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-text-muted">الدفعة الأولى: {formatCurrency(downPaymentAmount)}</span>
              <label htmlFor="mortgage-down-payment-pct" className="text-xs font-semibold text-text-secondary">نسبة الدفعة الأولى ({downPaymentPct}%)</label>
            </div>
            <div className="relative flex items-center">
              <input
                id="mortgage-down-payment-pct"
                type="range"
                min="10"
                max="90"
                step="5"
                title="نسبة الدفعة الأولى"
                className="w-full accent-gold-primary cursor-pointer h-1.5 bg-bg-royal rounded-lg"
                value={downPaymentPct}
                onChange={(e) => setDownPaymentPct(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Loan Period Slider */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-text-muted">عدد الأشهر: {years * 12} شهر</span>
              <label htmlFor="mortgage-years" className="text-xs font-semibold text-text-secondary">مدة التمويل ({years} سنة)</label>
            </div>
            <div className="relative flex items-center">
              <input
                id="mortgage-years"
                type="range"
                min="5"
                max="30"
                step="1"
                title="مدة التمويل بالسنوات"
                className="w-full accent-gold-primary cursor-pointer h-1.5 bg-bg-royal rounded-lg"
                value={years}
                onChange={(e) => setYears(Number(e.target.value))}
              />
            </div>
          </div>

          {/* Interest Rate Input */}
          <div>
            <div className="flex justify-between items-center mb-2">
              <span className="text-xs text-text-muted">معدل الفائدة السنوي المتوقع</span>
              <label htmlFor="mortgage-interest-rate" className="text-xs font-semibold text-text-secondary">نسبة الفائدة ({interestRate}%)</label>
            </div>
            <div className="relative">
              <input
                id="mortgage-interest-rate"
                type="number"
                step="0.1"
                min="0.1"
                max="15"
                title="نسبة الفائدة السنوية"
                placeholder="مثال: 3.5"
                className="w-full bg-bg-royal border border-border-blue/20 focus:border-gold-primary rounded-xl px-4 py-3 text-left font-el-messiri tabular-nums font-bold text-text-primary text-base focus:outline-none focus:ring-1 focus:ring-gold-primary"
                value={interestRate}
                onChange={(e) => setInterestRate(Math.max(0, Number(e.target.value)))}
              />
              <Percent className="absolute top-1/2 right-4 -translate-y-1/2 w-4 h-4 text-text-muted" />
            </div>
          </div>
        </div>

        {/* Results Panel */}
        <div className="flex flex-col justify-between p-6 bg-bg-royal/60 border border-border-gold/30 rounded-2xl text-center">
          {/* Main Installment Output */}
          <div className="py-4">
            <h4 className="text-xs font-bold text-text-muted uppercase mb-1">
              القسط الشهري المتوقع
            </h4>
             <p className="text-3xl md:text-4xl font-bold text-gold-primary font-el-messiri my-2">
              <PriceDisplay amount={monthlyInstallment} />
            </p>
            <p className="text-xs text-text-subtle">
              *هذه الحسبة تقديرية وتخضع لموافقة الجهات التمويلية الشريكة
            </p>
          </div>

          {/* Calculations Breakdown */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4 pt-4 border-t border-border-white/10 text-start">
            <div>
              <p className="text-xs text-text-muted mb-1">قيمة القرض الإجمالية</p>
              <p className="text-sm font-bold text-text-primary">{formatCurrency(loanAmount)}</p>
            </div>
            <div>
              <p className="text-xs text-text-muted mb-1">الدفعة الأولى المطلوبة</p>
              <p className="text-sm font-bold text-text-primary">{formatCurrency(downPaymentAmount)}</p>
            </div>
            <div className="mt-2">
              <p className="text-xs text-text-muted mb-1">إجمالي الفوائد المتراكمة</p>
              <p className="text-sm font-semibold text-status-reserved">{formatCurrency(totalInterest)}</p>
            </div>
            <div className="mt-2">
              <p className="text-xs text-text-muted mb-1">إجمالي ما سيتم سداده</p>
              <p className="text-sm font-bold text-text-gold">{formatCurrency(totalPayment)}</p>
            </div>
          </div>

          {/* Apply Action Button */}
          <div className="mt-6">
            <a
              href="https://api.whatsapp.com/send?phone=966558837846&text=%D9%85%D8%B1%D8%AD%D8%A8%D8%A7%D9%8B%D8%8C%20%D8%A3%D8%B1%D8%BA%D8%A8%20%D9%81%D9%8A%20%D8%A7%D9%84%D8%AA%D9%82%D8%AF%D9%8A%D9%85%20%D8%B9%D9%84%D9%8A%20%D8%A8%D8%B1%D9%86%D8%A7%D9%85%D8%AC%20%D8%A5%D8%AA%D9%85%D8%A7%D9%85%20%D9%84%D9%84%D8%AA%D9%85%D9%88%D9%8A%D9%84%D9%8A%20%D8%A8%D8%B9%D8%AF%20%D8%AD%D8%B3%D8%A7%D8%A8%20%D8%A7%D9%84%D9%82%D8%B3%D8%B7%20%D8%A7%D9%84%D8%B4%D9%87%D8%B1%D9%8A%20%D9%84%D9%84%D8%B9%D9%82%D8%A7%D8%B1."
              target="_blank"
              rel="noopener noreferrer"
              className="w-full block py-3 px-4 text-xs font-bold text-white bg-gold-primary hover:bg-gold-warm hover:shadow-lg rounded-xl transition-all duration-200 cursor-pointer"
            >
              قدم طلب التمويل الآن عبر الواتساب
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
