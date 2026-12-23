---
title: 'RAG explained: how a chatbot answers from your own documents'
seoTitle: 'What Is RAG? How a Chatbot Answers from Your Documents'
description: 'RAG is an open-book exam for AI: find the right passage, then answer from it. The five steps, a working mini search in JavaScript, and what goes wrong.'
date: 2026-12-23
topic: 'ai-whatsapp'
tags: ['ai', 'rag', 'chatbot']
service: 'ai-assistants-automation'
faqs:
  - q: 'Do I need RAG if I only have a few pages?'
    a: 'Probably not. If everything fits on ten or fifteen pages, you can give the whole text to the model each time. RAG starts to pay when there is too much to read at once.'
  - q: 'Is my data used to train the AI?'
    a: 'With RAG nothing is trained: passages are looked up and sent along with the question. Whether the provider keeps them is a matter of contract, so check that page before you sign.'
---

A language model has read a large part of the internet and none of your price list. Ask it about your return policy and it will answer anyway, politely and wrong.

RAG fixes that. The letters stand for *retrieval-augmented generation*, which is a heavy name for an open-book exam. Before the model may answer, somebody hands it the right page of your book.

## The five steps

1. **Collect** your pages, PDFs and policies.
2. **Cut** them into passages, roughly one idea each.
3. **Search** for the two or three passages that fit the question.
4. **Answer** from those passages only.
5. **Show the source**, so that a person can check.

Step 3 decides everything. Here is the idea at its smallest, without any AI at all:

```js
const passages = [
  { source: 'Returns', text: 'You can return an unused item within 7 days. We pick it up.' },
  { source: 'Shipping', text: 'Orders leave within one working day. Metros take 2 to 4 days.' },
  { source: 'Care', text: 'Wash the saree in cold water, alone the first time.' },
];

const words = (s) => new Set(s.toLowerCase().match(/[a-z0-9]{3,}/g));

export function find(question, keep = 2) {
  const asked = words(question);
  return passages
    .map((p) => ({ ...p, score: [...words(p.text)].filter((w) => asked.has(w)).length }))
    .filter((p) => p.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, keep);
}
```

`find('How many days to return an item?')` puts *Returns* first. Real systems add *embeddings*, which match by meaning, so that "money back" also finds "refund". Good ones use both, because an order number or a model name needs the exact word.

## What goes wrong

| Trouble | Reason | Cure |
|---|---|---|
| Right answer, last year's price | Old PDF still in the pile | One source per fact, with a date |
| Half an answer | A table was cut in two | Cut at headings, keep tables whole |
| Finds nothing in Hinglish | The search only knows English | Test with real messages |
| Quotes an internal note | Everything was uploaded | Only add what a customer may read |

If the search returns nothing, the bot has to say so. A model that is given an empty page fills it. That is the moment when [invented answers](/journal/stop-chatbot-making-things-up/) are born.

## Do you need it?

Ten pages of FAQ: no, hand over the whole text each time. A catalogue of two thousand items, manuals, or policies that change every month: yes. Facts that change by the minute, such as stock or an order's status, don't belong in documents at all. Those come from your database.

Start by cleaning the documents. A tidy folder with a simple search beats a messy one with the newest model, every time. You can watch the steps at work, sources included, in our [support assistant](/projects/ai-support-assistant-knowledge-base/).
