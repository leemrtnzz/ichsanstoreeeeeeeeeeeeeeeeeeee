export default defineEventHandler(async () => {
  const products = await prisma.product.findMany({
    where: {
      status: 'published'
    },
    select: {
      id: true,
      slug: true,
      name: true,
      publisher: true,
      iconUrl: true,
      badge: true,
      rating: true,
      reviewCount: true,
      brand: {
        select: {
          name: true
        }
      },
      categories: {
        select: {
          category: {
            select: {
              name: true,
              slug: true
            }
          }
        }
      }
    },
    orderBy: {
      createdAt: 'desc'
    }
  })

  // Format the output to flatten categories and simplify access for frontend
  return products.map(p => ({
    ...p,
    categories: p.categories.map(c => c.category)
  }))
})
