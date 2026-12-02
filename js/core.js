// MedArc Pure Business Logic (TDD Verified)

export function formatEGP(amount) {
  const num = Number(amount) || 0;
  return new Intl.NumberFormat('ar-EG', {
    maximumFractionDigits: 0,
  }).format(num) + ' ج.م';
}

export function filterProperties(list, criteria = {}) {
  const {
    mode = 'all',
    district = 'all',
    type = 'all',
    maxPrice = Infinity,
    query = '',
    sort = 'featured',
  } = criteria;

  const q = String(query || '').trim().toLowerCase();

  let result = list.filter((item) => {
    if (mode !== 'all' && item.mode !== mode) return false;
    if (district !== 'all' && item.district !== district) return false;
    if (type !== 'all' && item.type !== type) return false;
    if (Number.isFinite(Number(maxPrice)) && Number(maxPrice) > 0 && item.priceEGP > Number(maxPrice)) {
      return false;
    }
    if (q) {
      const hay = `${item.title} ${item.district} ${item.type} ${item.category} ${item.summary}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  if (sort === 'price-asc') {
    result = [...result].sort((a, b) => a.priceEGP - b.priceEGP);
  } else if (sort === 'price-desc') {
    result = [...result].sort((a, b) => b.priceEGP - a.priceEGP);
  } else if (sort === 'area-desc') {
    result = [...result].sort((a, b) => b.areaSqm - a.areaSqm);
  }

  return result;
}

export function calculateInstallmentPlan({ totalPrice, downPaymentPct = 20, years = 5 }) {
  const price = Math.max(0, Number(totalPrice) || 0);
  const pct = Math.min(90, Math.max(5, Number(downPaymentPct) || 20));
  const yrs = Math.min(12, Math.max(1, Number(years) || 5));

  const downPayment = (price * pct) / 100;
  const financedAmount = price - downPayment;
  const monthlyInstallment = financedAmount / (yrs * 12);
  const quarterlyInstallment = financedAmount / (yrs * 4);

  return {
    totalPrice: price,
    downPaymentPct: pct,
    years: yrs,
    downPayment,
    financedAmount,
    monthlyInstallment,
    quarterlyInstallment,
  };
}

export function calculateInteriorEstimate({ areaSqm = 180, tier = 'gold' }) {
  const area = Math.max(40, Math.min(3000, Number(areaSqm) || 180));
  const rates = {
    silver: { label: 'باقة سيلفر (تشطيب هندسي متقن)', min: 7500, max: 9500 },
    gold: { label: 'باقة جولد (تشطيب معماري فاخر)', min: 10500, max: 13500 },
    atelier: { label: 'باقة أتيليه سيجنتشر (خامات طبيعية وذكية)', min: 14500, max: 19000 },
  };
  const chosen = rates[tier] || rates.gold;
  return {
    areaSqm: area,
    tier,
    tierLabel: chosen.label,
    minPerSqm: chosen.min,
    maxPerSqm: chosen.max,
    minTotal: area * chosen.min,
    maxTotal: area * chosen.max,
  };
}

export function validateBooking(payload = {}) {
  const errors = {};
  const name = String(payload.name || '').trim();
  const phone = String(payload.phone || '').replace(/[\s-]/g, '');
  const email = String(payload.email || '').trim();
  const service = String(payload.service || '').trim();

  if (name.length < 3) {
    errors.name = 'يرجى إدخال الاسم الكامل (٣ أحرف على الأقل).';
  }
  if (!/^(\+?20)?0?1[0125]\d{8}$/.test(phone)) {
    errors.phone = 'يرجى إدخال رقم هاتف مصري صحيح (مثال: 01012345678).';
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'صيغة البريد الإلكتروني غير صحيحة.';
  }
  if (!service) {
    errors.service = 'يرجى اختيار نوع الخدمة المطلوبة.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
