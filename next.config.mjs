/** @type {import('next').NextConfig} */
const nextConfig = {};
export default nextConfig;
```[span_2](start_span)[span_2](end_span)

### 2. ملف `tsconfig.json` (في الجذر)[span_3](start_span)[span_3](end_span)
```json
{
  "compilerOptions": {
    "target": "ES2017",
    "lib": ["dom", "dom.iterable", "esnext"],
    "allowJs": true,
    "skipLibCheck": true,
    "strict": true,
    "noEmit": true,
    "esModuleInterop": true,
    "module": "esnext",
    "moduleResolution": "bundler",
    "resolveJsonModule": true,
    "isolatedModules": true,
    "jsx": "preserve",
    "incremental": true,
    "plugins": [{ "name": "next" }]
  },
  "include": ["next-env.d.ts", "**/*.ts", "**/*.tsx"],
  "exclude": ["node_modules"]
}
```[span_4](start_span)[span_4](end_span)

### 3. ملف `app/globals.css`[span_5](start_span)[span_5](end_span)
```css
@tailwind base;
@tailwind components;
@tailwind utilities;
```[span_6](start_span)[span_6](end_span)

### 4. ملف `app/layout.tsx`[span_7](start_span)[span_7](end_span)
```tsx
import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'مسار - Masar',
  description: 'مسار للرحلات والحجوزات',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
```[span_8](start_span)[span_8](end_span)

### 5. ملف `app/page.tsx`
```tsx
export default function HomePage() {
  return (
    <main style={{ padding: "2rem", fontFamily: "sans-serif" }}>
      <h1>مسار - Masar</h1>
      <p>الصفحة الرئيسية تعمل بنجاح.</p>
    </main>
  );
}
