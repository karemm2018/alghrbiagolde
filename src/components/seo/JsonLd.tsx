// src/components/seo/JsonLd.tsx
import React from 'react';
import type { JsonLdNode } from '@/lib/schema';

interface JsonLdProps {
  data: JsonLdNode | JsonLdNode[];
}

export default function JsonLd({ data }: JsonLdProps) {
  const json = JSON.stringify(data).replace(/</g, '\\u003c');
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json }}
    />
  );
}
