// block_types
const prisma = require("../../config/prismaClient");

async function seedBlockTypesTemplatesAndLessonBlocks() {
  try {
    const blockTypes = await prisma.block_types.createMany({
      data: [
        { id: 'blockType-1', name: 'Text' },
        { id: 'blockType-2', name: 'Quote' },
        { id: 'blockType-3', name: 'List' },
        { id: 'blockType-4', name: 'Statement' },
        { id: 'blockType-5', name: 'Interactive' },
      ],
      skipDuplicates: true,
    });

    // templates 
    const templates = await prisma.templates.createMany({
      data: [
        {
          id: 'template-1',
          block_type_id: 'blockType-1',
          name: 'Paragraph Text',
          content: `const ParagraphBlock = ({ content }) => (
                    <p className="text-base text-gray-700">{content}</p>
                    );
                    export default ParagraphBlock;`,
          fields: { content : 'Enter your paragraph here' },
        },
        {
          id: 'template-2',
          block_type_id: 'blockType-1',
          name: 'Heading Text',

          content: `const HeadingParagraphBlock = ({ heading, content }) => (
                        <div className="mb-4">
                        <h1 className="text-2xl font-bold text-gray-900">{heading}</h1>
                        <p className="mt-2 text-gray-700">{content}</p>
                        </div>
                    );
                    export default HeadingParagraphBlock;`,
          fields: { heading: 'heading text', content: 'sub heading' },
        },
        {
          id: 'template-3',
          block_type_id: 'blockType-1',
          name: 'SubHeading',
          content: `const SubheadingParagraphBlock = ({ subheading, content }) => (
                      <div className="mb-4">
                      <h2 className="text-xl font-semibold text-gray-800">{subheading}</h2>
                      <p className="mt-1 text-gray-700">{content}</p>
                      </div>
                    );
                    export default SubheadingParagraphBlock;`,

          fields: { subheading: 'subheading', content: 'sub heading content' },
        },
        {
          id: 'template-4',
          block_type_id: 'blockType-3',
          name: 'Bullet List',
          content: `const BulletListBlock = ({ items }) => (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                    {items.map((item, index) => (
                    <li key={index}>{item}</li>
                    ))}
                    </ul>
                    );
                export default BulletListBlock;`,

          fields: { items: ['item1', 'item2', 'item3'] },
        },
        {
          id: 'template-5',
          block_type_id: 'blockType-3',
          name: 'Check list Block',
          content: `const ChecklistBlock = ({ items }) => {
                    return (
                    <div className="space-y-2">
                    {items.map((item, index) => (
                    <label key={index} className="flex items-center space-x-2">
                    <input
                         type="checkbox"
                         checked={item.checked}
                         disabled
                         className="form-checkbox h-4 w-4 text-blue-600"
                    />
                    <span className="text-gray-700">{item.label}</span>
                    </label>
                    ))}
                    </div>
                    );
                };
                export default ChecklistBlock;`,
          fields: { items: ['item1', 'item2', 'item3'] },
        },

        {
          id: 'template-6',
          block_type_id: 'blockType-3',
          name: 'Numbered list Block',
          content: `const NumberedListBlock = ({ items }) => {
                    return (
                        <ol className="list-decimal list-inside text-gray-700 space-y-1">
                        {items.map((item, index) => (
                        <li key={index}>{item}</li>
                        ))}
                        </ol>
                        );
                    };
                    export default NumberedListBlock;`,
          fields: { items: ['item1', 'item2', 'item3'] },
        },
      ],
      skipDuplicates: true,
    });




    // lesson blocks 
    await prisma.lesson_blocks.createMany({
      data: [
        {
          id: 'lessonBlock-1',
          lesson_id: 'lesson-1',
          block_type_id: 'blockType-1',
          template_id: 'template-1',
          order: 1,
          custom_data: { content : 'Enter your paragraph here' },
        },
        {
          id: 'lessonBlock-2',
          lesson_id: 'lesson-1',
          block_type_id: 'blockType-1',
          template_id: 'template-2',
          order: 2,
          custom_data: { heading: 'heading text', content: 'sub heading' },
        },
        {
          id: 'lessonBlock-3',
          lesson_id: 'lesson-2',
          block_type_id: 'blockType-1',
          template_id: 'template-3',
          order: 1,
          custom_data: { subheading: 'subheading', content: 'sub heading content' },
        },
        {
          id: 'lessonBlock-4',
          lesson_id: 'lesson-2',
          block_type_id: 'blockType-3',
          template_id: 'template-4',
          order: 2,
          custom_data: { items: ['item1', 'item2', 'item3'] },
        },
        {
          id: 'lessonBlock-5',
          lesson_id: 'lesson-3',
          block_type_id: 'blockType-3',
          template_id: 'template-5',
          order: 1,
          custom_data: { items: ['item1', 'item2', 'item3'] },
        },
      ],
      skipDuplicates: true,
    });

    console.log('Block types, templates, and lesson blocks seeded');
  } catch (err) {
    console.error('Error seeding block-related data:', err);
  } finally {
    await prisma.$disconnect();
  }
}

seedBlockTypesTemplatesAndLessonBlocks();

// module.exports = { seedBlockTypesTemplatesAndLessonBlocks };


// await prisma.lesson_blocks.deleteMany();
// await prisma.templates.deleteMany();
// await prisma.block_types.deleteMany();