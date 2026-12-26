import type { Training } from '~/composables/useTreinamentos'

const kafkaTrainingPath = '/treinamentos/apache-kafka'
const kafkaTrainingName = 'Treinamento Apache Kafka em Produção'

export function useHackingSeo(options: {
  title: string
  description: string
  keywords: string[]
  path: string
  course?: Training
  linkKafka?: boolean
}) {
  const siteUrl = useSiteConfig().url
  const absoluteUrl = (path: string) => new URL(path, siteUrl).toString()
  const pageUrl = absoluteUrl(options.path)
  const kafkaUrl = absoluteUrl(kafkaTrainingPath)

  useSeoMeta({
    title: options.title,
    description: options.description,
    keywords: options.keywords,
    ogTitle: options.title,
    ogDescription: options.description,
    ogUrl: pageUrl,
    twitterCard: 'summary_large_image',
  })

  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${pageUrl}#webpage`,
      'url': pageUrl,
      'name': options.title,
      'description': options.description,
      'inLanguage': 'pt-BR',
      'isPartOf': {
        '@type': 'WebSite',
        'name': 'Hackarandu EdTech',
        'url': siteUrl,
      },
    },
  ]

  if (options.course) {
    graph.push({
      '@type': 'Course',
      '@id': `${kafkaUrl}#course`,
      'url': kafkaUrl,
      'name': options.course.title,
      'description': options.course.description,
      'inLanguage': 'pt-BR',
      'provider': {
        '@type': 'Organization',
        'name': 'Hackarandu EdTech',
        'url': siteUrl,
      },
      'teaches': options.course.stack,
      'hasCourseInstance': {
        '@type': 'CourseInstance',
        'courseMode': 'online',
        'courseWorkload': options.course.duration,
      },
      'offers': options.course.access.plans.map(plan => ({
        '@type': 'Offer',
        'availability': 'https://schema.org/InStock',
        'url': kafkaUrl,
        'category': plan,
        'seller': {
          '@type': 'Organization',
          'name': 'Hackarandu EdTech',
        },
      })),
    })
  }

  if (options.linkKafka) {
    graph.push({
      '@type': 'BreadcrumbList',
      'itemListElement': [
        {
          '@type': 'ListItem',
          'position': 1,
          'name': 'Hackarandu EdTech',
          'item': siteUrl,
        },
        {
          '@type': 'ListItem',
          'position': 2,
          'name': options.title,
          'item': pageUrl,
        },
        {
          '@type': 'ListItem',
          'position': 3,
          'name': kafkaTrainingName,
          'item': kafkaUrl,
        },
      ],
    })
  }

  useHead({
    script: [
      {
        key: 'hacking-jsonld',
        type: 'application/ld+json',
        innerHTML: JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }),
      },
    ],
  })
}
