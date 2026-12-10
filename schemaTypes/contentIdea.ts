import {defineField, defineType} from 'sanity'

export default defineType({
  name: 'contentIdea',
  title: 'Content Idea',
  type: 'document',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'summary',
      title: 'Summary',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'searchIntent',
      title: 'Search Intent',
      type: 'string',
    }),
    defineField({
      name: 'targetAudience',
      title: 'Target Audience',
      type: 'string',
    }),
    defineField({
      name: 'primaryKeyword',
      title: 'Primary Keyword',
      type: 'string',
    }),
    defineField({
      name: 'secondaryKeywords',
      title: 'Secondary Keywords',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'aeoQuestions',
      title: 'AEO Questions',
      description: 'Answer Engine Optimisation questions this content should address',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'articleOutline',
      title: 'Article Outline',
      type: 'array',
      of: [{type: 'block'}],
    }),
    defineField({
      name: 'priorityScore',
      title: 'Priority Score',
      description: 'Score from 0 to 25 based on five equally-weighted criteria',
      type: 'number',
      validation: (Rule) => Rule.min(0).max(25),
    }),
    defineField({
      name: 'priorityScoreExplanation',
      title: 'Priority Score Explanation',
      type: 'text',
      rows: 4,
    }),
    defineField({
      name: 'sourceDocumentIds',
      title: 'Source Document IDs',
      description: 'Google Doc IDs of source documents used for research',
      type: 'array',
      of: [{type: 'string'}],
    }),
    defineField({
      name: 'researchUrls',
      title: 'Research URLs',
      type: 'array',
      of: [{type: 'url'}],
    }),
    defineField({
      name: 'duplicateCheckKey',
      title: 'Duplicate Check Key',
      description: 'Normalised key used to detect duplicate topics',
      type: 'string',
    }),
    defineField({
      name: 'status',
      title: 'Status',
      type: 'string',
      options: {
        list: [
          {title: 'New', value: 'new'},
          {title: 'Selected', value: 'selected'},
          {title: 'Brief Ready', value: 'briefReady'},
          {title: 'Draft Created', value: 'draftCreated'},
          {title: 'Rejected', value: 'rejected'},
        ],
        layout: 'radio',
      },
      initialValue: 'new',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      title: 'title',
      subtitle: 'status',
      score: 'priorityScore',
    },
    prepare({title, subtitle, score}) {
      return {
        title: title ?? 'Untitled idea',
        subtitle: `${subtitle ?? 'new'} · score: ${score ?? 0}`,
      }
    },
  },
})
