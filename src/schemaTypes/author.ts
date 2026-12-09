import { defineField, defineType } from 'sanity';

export default defineType({
    name: 'author',
    title: 'Autor',
    type: 'document',
    fields: [
        defineField({
            name: 'name',
            title: 'Nombre',
            type: 'string',
            validation: (Rule) => Rule.required().error('El nombre del autor es obligatorio.'),
        }),
        defineField({
            name: 'image',
            title: 'Foto / Avatar',
            type: 'image',
            options: {
                hotspot: true, // Permite recortar/encuadrar la foto en Sanity Studio
            },
            description: 'Opcional.',
        }),
        defineField({
            name: 'bio',
            title: 'Biografía',
            type: 'text',
            rows: 3,
            description: 'Opcional. Aparecerá en los posts de este autor cuando se complete.',
        }),
    ],
});