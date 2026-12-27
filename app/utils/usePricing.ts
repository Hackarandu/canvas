export type PricingTierId = 'individual' | 'carreira' | 'full'

export type PricingTier = {
  id: PricingTierId
  price: string
  unit: string
  period: string
  highlight?: boolean
  features: string[]
}

export const pricingTiers: PricingTier[] = [
  {
    id: 'individual',
    price: '1.200,00',
    unit: 'R$',
    period: 'compra unitária',
    features: [
      'Acesso individual ao treinamento Apache Kafka',
      'Aulas gravadas e material em Português do Brasil',
      'Apostilas digitais e exercícios práticos',
    ],
  },
  {
    id: 'carreira',
    price: '1.600,00',
    unit: 'R$',
    period: 'assinatura',
    features: [
      'Inscrição em uma carreira completa',
      'Diversas carreiras disponíveis na plataforma',
      'Acesso aos materiais e laboratórios da carreira',
    ],
  },
  {
    id: 'full',
    price: '3.800,00',
    unit: 'R$',
    period: 'assinatura full',
    highlight: true,
    features: [
      'Acesso full a todas as formações e carreiras',
      'Acesso a MCP',
      'Possibilidade de treinar também suas IAs',
    ],
  },
]
