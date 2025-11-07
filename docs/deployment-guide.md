# دليل النشر السريع - نظام إدارة الاستراتيجيات

## 📋 قائمة التحقق قبل النشر

- [ ] التأكد من وجود Supabase credentials
- [ ] التحقق من اتصال قاعدة البيانات
- [ ] بناء المشروع (build)
- [ ] اختبار Edge Functions محلياً

---

## 🚀 خطوات النشر

### 1. تطبيق Migration قاعدة البيانات

#### الخيار أ: استخدام Supabase CLI
```bash
cd /workspace/otc-pulse
supabase db push
```

#### الخيار ب: تطبيق يدوي
1. افتح Supabase Dashboard → SQL Editor
2. انسخ محتوى `/workspace/otc-pulse/supabase/migrations/strategy_performance_tracking.sql`
3. نفذ الـ SQL

#### التحقق
```sql
-- التحقق من الجداول
SELECT * FROM information_schema.tables 
WHERE table_name IN ('strategy_performance', 'strategy_statistics');

-- التحقق من الـ Triggers
SELECT * FROM information_schema.triggers 
WHERE trigger_name = 'trigger_update_strategy_statistics';
```

---

### 2. نشر Edge Functions

```bash
cd /workspace/otc-pulse

# نشر الـ Edge Functions الثلاثة
supabase functions deploy gemini-ai-trading-analysis --project-ref dmhyzeogglcxamuulzav
supabase functions deploy record-strategy-performance --project-ref dmhyzeogglcxamuulzav
supabase functions deploy get-strategy-statistics --project-ref dmhyzeogglcxamuulzav
```

#### التحقق من النشر
```bash
# قائمة Edge Functions
supabase functions list
```

---

### 3. بناء ونشر Frontend

```bash
cd /workspace/otc-pulse

# تثبيت المكتبات
pnpm install

# بناء المشروع
pnpm run build

# نشر (إذا كان لديك deployment setup)
# pnpm run deploy
```

---

## 🧪 اختبار النظام

### 1. اختبار Edge Function (gemini-ai-trading-analysis)

```bash
curl -X POST 'https://dmhyzeogglcxamuulzav.supabase.co/functions/v1/gemini-ai-trading-analysis' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -d '{
    "pairs": ["EUR/USD"],
    "timeframe": "1h",
    "twelveDataApiKey": "YOUR_TWELVE_DATA_KEY",
    "geminiApiKey": "YOUR_GEMINI_KEY",
    "analysisDepth": "professional"
  }'
```

**المتوقع في الاستجابة**:
```json
{
  "data": {
    "individual_results": [
      {
        "pair_symbol": "EUR/USD",
        "applied_strategy": {
          "name": "استراتيجية H1: Swing Trading قصير المدى",
          "timeframe": "1h",
          ...
        },
        "gemini_analysis": { ... }
      }
    ]
  }
}
```

### 2. اختبار تسجيل الأداء

```bash
curl -X POST 'https://dmhyzeogglcxamuulzav.supabase.co/functions/v1/record-strategy-performance' \
  -H 'Content-Type: application/json' \
  -H 'Authorization: Bearer YOUR_ANON_KEY' \
  -d '{
    "strategy_name": "استراتيجية H1: Swing Trading قصير المدى",
    "strategy_timeframe": "1h",
    "pair_symbol": "EUR/USD",
    "recommendation": "BUY",
    "confidence_score": 85,
    "accuracy_percentage": 87,
    "entry_point": 1.0850,
    "stop_loss": 1.0800,
    "take_profit": 1.0950,
    "risk_level": "MEDIUM"
  }'
```

### 3. اختبار جلب الإحصائيات

```bash
curl -X GET 'https://dmhyzeogglcxamuulzav.supabase.co/functions/v1/get-strategy-statistics' \
  -H 'Authorization: Bearer YOUR_ANON_KEY'
```

---

## 🔍 استكشاف الأخطاء

### مشكلة: Edge Function لا تعمل

**الحل**:
```bash
# التحقق من Logs
supabase functions logs gemini-ai-trading-analysis

# إعادة النشر
supabase functions deploy gemini-ai-trading-analysis --debug
```

### مشكلة: خطأ في قاعدة البيانات

**الحل**:
```sql
-- التحقق من RLS Policies
SELECT * FROM pg_policies 
WHERE tablename IN ('strategy_performance', 'strategy_statistics');

-- إذا كانت مفقودة، أعد تطبيق الـ migration
```

### مشكلة: الواجهة لا تعرض الاستراتيجية

**التحقق**:
1. افتح Developer Console في المتصفح
2. تحقق من console errors
3. تأكد من أن API response يحتوي على `applied_strategy`

```javascript
// في console
fetch('https://dmhyzeogglcxamuulzav.supabase.co/functions/v1/gemini-ai-trading-analysis', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ pairs: ['EUR/USD'], timeframe: '1h', ... })
})
.then(r => r.json())
.then(d => console.log(d))
```

---

## 📊 مراقبة الأداء

### Supabase Dashboard
1. افتح Dashboard → Functions
2. راقب:
   - Invocations (عدد الاستدعاءات)
   - Response Time
   - Error Rate

### قاعدة البيانات
```sql
-- عدد التحليلات المسجلة
SELECT COUNT(*) FROM strategy_performance;

-- معدل النجاح لكل استراتيجية
SELECT 
  strategy_name,
  win_rate,
  total_analyses
FROM strategy_statistics
ORDER BY win_rate DESC;

-- أفضل الأزواج أداءً
SELECT 
  pair_symbol,
  COUNT(*) as total,
  COUNT(*) FILTER (WHERE actual_outcome = 'WIN') as wins,
  ROUND(
    COUNT(*) FILTER (WHERE actual_outcome = 'WIN')::DECIMAL / 
    NULLIF(COUNT(*) FILTER (WHERE actual_outcome IN ('WIN', 'LOSS')), 0) * 100,
    2
  ) as win_rate
FROM strategy_performance
WHERE actual_outcome IN ('WIN', 'LOSS')
GROUP BY pair_symbol
ORDER BY win_rate DESC
LIMIT 10;
```

---

## 🔐 أمان

### متغيرات البيئة المطلوبة

```bash
# للـ Edge Functions
SUPABASE_URL=https://dmhyzeogglcxamuulzav.supabase.co
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key

# يتم تمريرها من Frontend
TWELVE_DATA_API_KEY=ea7953de0b25472a897cb74127930fa0
GEMINI_API_KEY=from_user
```

### RLS Policies
- ✅ القراءة: متاحة للجميع
- ✅ الكتابة: متاحة لـ authenticated users و service role
- ✅ التحديث: متاح لـ authenticated users

---

## 📈 التوسعات المستقبلية

### إضافة استراتيجية جديدة

1. أضف الاستراتيجية في `/workspace/otc-pulse/supabase/functions/gemini-ai-trading-analysis/strategies.ts`:

```typescript
export const STRATEGIES: Record<string, Strategy> = {
  // ... existing strategies
  'M2': {
    name: 'استراتيجية M2: سكالبينغ محسّن',
    timeframe: '2m',
    description: '...',
    primaryIndicators: ['...'],
    // ...
  }
};
```

2. أضف في `selectStrategyForTimeframe()`:

```typescript
const timeframeToStrategy: Record<string, string> = {
  // ...
  '2min': 'M2',
};
```

3. أضف دالة `applyM2Strategy()` في نفس الملف

4. أعد النشر:
```bash
supabase functions deploy gemini-ai-trading-analysis
```

---

## ✅ قائمة التحقق النهائية

بعد النشر، تحقق من:

- [ ] Edge Functions تعمل (gemini-ai-trading-analysis, record-strategy-performance, get-strategy-statistics)
- [ ] قاعدة البيانات: الجداول والـ Triggers موجودة
- [ ] Frontend: زر "إحصائيات الأداء" يظهر
- [ ] التحليل يعرض معلومات الاستراتيجية
- [ ] زر "عرض الاستراتيجية وتحليل Gemini AI المفصل" يعمل
- [ ] نافذة الإحصائيات تفتح وتعرض البيانات
- [ ] لا توجد أخطاء في Console

---

## 🎯 الخلاصة

نظام إدارة الاستراتيجيات جاهز تماماً! اتبع الخطوات أعلاه للنشر والاستخدام.

**للدعم**: راجع `/workspace/otc-pulse/docs/strategy-system-completion-report.md` للتفاصيل الكاملة.
