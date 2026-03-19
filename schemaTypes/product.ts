import { defineField, defineType } from 'sanity'

export default defineType({
  name: 'product',
  title: 'Produto',
  type: 'document',
  fields: [
    defineField({
      name: 'name',
      title: 'Nome do Produto',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'category',
      title: 'Categoria',
      type: 'string',
      options: {
        list: [
          { title: 'Bolos', value: 'Bolos' },
          { title: 'Cupcakes', value: 'Cupcakes' },
          { title: 'Docinhos', value: 'Docinhos' },
          { title: 'Tortas', value: 'Tortas' },
          { title: 'Especiais', value: 'Especiais' },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'description',
      title: 'Descrição',
      type: 'text',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'price',
      title: 'Preço',
      type: 'string',
      description: 'Ex: R$ 89,90',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'priceNote',
      title: 'Nota do Preço',
      type: 'string',
      description: 'Ex: / un',
    }),
    defineField({
      name: 'image',
      title: 'Imagem',
      type: 'image',
      options: { hotspot: true },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'tag',
      title: 'Etiqueta',
      type: 'string',
      options: {
        list: [
          { title: 'Bestseller', value: 'bestseller' },
          { title: 'Novo', value: 'novo' },
          { title: 'Premium', value: 'premium' },
        ],
      },
    }),
    defineField({
      name: 'active',
      title: 'Ativo',
      type: 'boolean',
      initialValue: true,
    }),
  ],
})
