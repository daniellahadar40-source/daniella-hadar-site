import { defineField, defineType } from "sanity";

export const faq = defineType({
  name: "faq",
  title: "שאלה נפוצה",
  type: "document",
  groups: [
    { name: "content", title: "תוכן", default: true },
    { name: "english", title: "English" },
  ],
  fields: [
    defineField({
      name: "question",
      title: "השאלה",
      type: "string",
      group: "content",
      validation: (Rule) => Rule.required().max(140),
    }),
    defineField({
      name: "answer",
      title: "התשובה",
      description: "יש לכתוב מידע כללי בלבד, ללא הבטחת זכאות או ייעוץ אישי.",
      type: "text",
      rows: 5,
      group: "content",
      validation: (Rule) => Rule.required().max(900),
    }),
    defineField({
      name: "category",
      title: "נושא",
      type: "string",
      options: {
        list: [
          { title: "שירותים", value: "services" },
          { title: "קורסים", value: "courses" },
          { title: "תהליך וזכויות", value: "process" },
          { title: "תיאום ויצירת קשר", value: "contact" },
          { title: "אחר", value: "other" },
        ],
      },
    }),
    defineField({
      name: "status",
      title: "סטטוס",
      type: "string",
      options: {
        list: [
          { title: "טיוטה", value: "draft" },
          { title: "פורסם", value: "published" },
        ],
        layout: "radio",
      },
      initialValue: "draft",
      validation: (Rule) => Rule.required(),
    }),
    defineField({ name: "order", title: "סדר תצוגה", type: "number", initialValue: 0 }),
    defineField({
      name: "questionEn",
      title: "Question (English)",
      type: "string",
      group: "english",
      validation: (Rule) => Rule.max(140),
      description: "השאירו ריק כדי להציג את התרגום הקיים או את השאלה בעברית.",
    }),
    defineField({
      name: "answerEn",
      title: "Answer (English)",
      type: "text",
      rows: 5,
      group: "english",
      validation: (Rule) => Rule.max(900),
    }),
  ],
  orderings: [{ title: "סדר תצוגה", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "question", subtitle: "status" } },
});
