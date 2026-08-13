export interface Banner {
  id: string
  name: string
  image_url: string
  path_image: string
}

export function getBannersMock(): Banner[] {
  return [
    {
      id: 'b1',
      name: 'Promo Merdeka',
      image_url: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&q=80&w=1200&h=400',
      path_image: '/images/promo-merdeka.jpg',
    },
    {
      id: 'b2',
      name: 'Diskon Akhir Pekan',
      image_url: 'https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&q=80&w=1200&h=400',
      path_image: '/images/diskon-akhir-pekan.jpg',
    },
    {
      id: 'b3',
      name: 'Cashback 50%',
      image_url: 'https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&q=80&w=1200&h=400',
      path_image: '/images/cashback.jpg',
    },
  ]
}
