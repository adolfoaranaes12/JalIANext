export function jsonLdForArticle(p: { 
  title: string; 
  description?: string; 
  datePublished: string; 
  url: string;
  author?: string;
  tags?: string[];
  cover?: string;
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: p.title,
    description: p.description ?? '',
    datePublished: p.datePublished,
    author: {
      '@type': 'Person',
      name: p.author || 'AI FrontDesk Team'
    },
    publisher: {
      '@type': 'Organization',
      name: 'AI FrontDesk',
      logo: {
        '@type': 'ImageObject',
        url: 'https://aifrontdesk.com/images/og-card.png'
      }
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': p.url },
    image: p.cover ? [p.cover] : undefined,
    keywords: p.tags?.join(', '),
    articleSection: p.tags?.[0] || 'AI & Automation'
  }
}

export function jsonLdForFAQ(faqs: Array<{ question: string; answer: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map(faq => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer
      }
    }))
  }
}

export function jsonLdForHowTo(steps: Array<{ name: string; text: string }>, title: string, description?: string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: title,
    description: description,
    step: steps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.name,
      text: step.text
    }))
  }
}

export function jsonLdForBreadcrumbList(items: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url
    }))
  }
}

export function jsonLdForOrganization() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: 'AI FrontDesk',
    url: 'https://aifrontdesk.com',
    logo: 'https://aifrontdesk.com/images/og-card.png',
    description: 'AI-powered customer service automation platform',
    sameAs: [
      'https://twitter.com/aifrontdesk',
      'https://linkedin.com/company/aifrontdesk'
    ],
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'customer service',
      availableLanguage: 'English'
    }
  }
}
