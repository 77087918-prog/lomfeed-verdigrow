export type Product = {
  id: string
  name: string
  quechua?: string
  category: 'Hojas' | 'Raíces' | 'Andinos' | 'Aromáticas'
  price: number
  unit: string
  image: string
  note: string
  tag?: string
}

export type Basket = {
  id: string
  name: string
  price: number
  cadence: string
  serves: string
  includes: string[]
  accent: 'forest' | 'clay' | 'purple'
  featured?: boolean
}

// Precio en soles peruanos (S/)
export const products: Product[] = [
  {
    id: 'acelga',
    name: 'Acelga arcoíris',
    category: 'Hojas',
    price: 6.5,
    unit: 'atado',
    image:
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?auto=format&fit=crop&w=900&q=80',
    note: 'Hojas tiernas de tallos rojos y dorados, cosechadas al amanecer.',
    tag: 'Cosecha del día',
  },
  {
    id: 'maiz-morado',
    name: 'Maíz morado',
    quechua: 'Kculli sara',
    category: 'Andinos',
    price: 9.0,
    unit: 'kg',
    image:
      'https://images.unsplash.com/photo-1551754655-cd27e38d2076?auto=format&fit=crop&w=900&q=80',
    note: 'Grano ancestral de los andenes de Moray, ideal para chicha morada.',
    tag: 'Ancestral',
  },
  {
    id: 'papa-nativa',
    name: 'Papas nativas',
    quechua: 'Papa waqoto',
    category: 'Raíces',
    price: 7.5,
    unit: 'kg',
    image:
      'https://images.unsplash.com/photo-1518977676601-b53f82aba655?auto=format&fit=crop&w=900&q=80',
    note: 'Mezcla de siete variedades de altura, piel jaspeada y sabor terroso.',
    tag: 'Más pedido',
  },
  {
    id: 'kale',
    name: 'Kale de altura',
    category: 'Hojas',
    price: 7.0,
    unit: 'atado',
    image:
      'https://images.unsplash.com/photo-1524179091875-b494986a6c1a?auto=format&fit=crop&w=900&q=80',
    note: 'Rizado y crujiente, crecido a 3 000 m sobre el nivel del mar.',
  },
  {
    id: 'zanahoria',
    name: 'Zanahorias moradas',
    category: 'Raíces',
    price: 5.5,
    unit: 'kg',
    image:
      'https://images.unsplash.com/photo-1447175008436-054170c2e979?auto=format&fit=crop&w=900&q=80',
    note: 'Dulces y firmes, arrancadas de tierra volcánica del valle.',
  },
  {
    id: 'oca',
    name: 'Oca dorada',
    quechua: 'Uqa',
    category: 'Andinos',
    price: 6.0,
    unit: 'kg',
    image:
      'https://images.unsplash.com/photo-1590868309235-ea34bed7bd7f?auto=format&fit=crop&w=900&q=80',
    note: 'Tubérculo andino de sabor cítrico, asoleado según tradición inca.',
    tag: 'Ancestral',
  },
  {
    id: 'muna',
    name: 'Muña fresca',
    quechua: 'Muña',
    category: 'Aromáticas',
    price: 4.0,
    unit: 'atado',
    image:
      'https://images.unsplash.com/photo-1466781783364-36c955e42a7f?auto=format&fit=crop&w=900&q=80',
    note: 'Hierba andina aromática, perfecta para infusiones digestivas.',
  },
  {
    id: 'tomate',
    name: 'Tomates de campo',
    category: 'Raíces',
    price: 6.8,
    unit: 'kg',
    image:
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?auto=format&fit=crop&w=900&q=80',
    note: 'Maduros al sol del valle, jugosos y sin un solo pesticida.',
  },
]

export const baskets: Basket[] = [
  {
    id: 'chaska',
    name: 'Canasta Ch´aska',
    price: 49,
    cadence: 'semanal',
    serves: '1 a 2 personas',
    includes: ['6 variedades de temporada', 'Hierbas aromáticas', 'Receta de la semana'],
    accent: 'forest',
  },
  {
    id: 'inti',
    name: 'Canasta Inti',
    price: 89,
    cadence: 'semanal',
    serves: '3 a 4 personas',
    includes: [
      '10 variedades de temporada',
      'Tubérculos andinos',
      'Hierbas aromáticas',
      'Huevos de campo (6)',
    ],
    accent: 'clay',
    featured: true,
  },
  {
    id: 'pacha',
    name: 'Canasta Pacha',
    price: 139,
    cadence: 'semanal',
    serves: '5 a 6 personas',
    includes: [
      '14 variedades de temporada',
      'Tubérculos andinos',
      'Maíz morado y granos',
      'Huevos de campo (12)',
      'Frasco de miel del valle',
    ],
    accent: 'purple',
  },
]

export const testimonials = [
  {
    name: 'Rosa Mamani',
    place: 'Urubamba, Cusco',
    text: 'La canasta llega con la tierra todavía fresca. Se nota que fue cosechada esa misma mañana.',
  },
  {
    name: 'Chef Álvaro Ruiz',
    place: 'Restaurante Muyu, Pisac',
    text: 'Sus papas nativas cambiaron mi carta. Sabores que no encuentras en ningún mercado.',
  },
  {
    name: 'Familia Quispe',
    place: 'Cusco centro',
    text: 'Mis hijos por fin comen verduras. El maíz morado para la chicha es una maravilla.',
  },
  {
    name: 'Lucía Ferrer',
    place: 'Ollantaytambo',
    text: 'Compro aquí desde hace un año. Precio justo y sé que apoyo a las familias del valle.',
  },
]

export const categories = ['Todo', 'Hojas', 'Raíces', 'Andinos', 'Aromáticas'] as const
