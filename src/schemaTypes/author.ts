import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'author',
    title: 'Autor',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Name',
            type: 'string',
            validation: (Rule) => Rule.required().error('The author\'s name is required.'),
        }),
        defineField({
            name: 'image',
            title: 'Photo / Avatar',
            type: 'image',
            options: {
                hotspot: true, // Permite recortar/encuadrar la foto en Sanity Studio
            },
            description: 'Optional.',
        }),
        defineField({
            name: 'bio',
            title: 'Biography',
            type: 'text',
            rows: 3,
            description: 'Optional. Will appear in the posts of this author when filled.',
        }),
    ],
});