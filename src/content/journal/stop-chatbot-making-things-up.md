---
title: 'How to stop a chatbot from making things up'
seoTitle: 'How to Stop a Chatbot from Making Things Up'
description: 'Chatbots sound just as sure when they are wrong. Instructions to copy, a twenty-question test to run before launch, and the facts a bot must never guess.'
date: 2026-12-23
topic: 'ai-whatsapp'
tags: ['ai', 'chatbot', 'testing']
service: 'ai-assistants-automation'
faqs:
  - q: 'Is a business responsible for what its chatbot says?'
    a: 'Assume yes. In 2024 a Canadian tribunal made Air Canada pay a passenger who had relied on wrong information from its website chatbot. Your customer sees your name, not the bot''s.'
  - q: 'Does setting the temperature to zero stop wrong answers?'
    a: 'No. It makes answers more alike, not more true. A bot without the right information will be wrong in the same way each time.'
---

A passenger asked Air Canada's chatbot about the cheaper fare for a family funeral. The bot said they could book now and claim it afterwards. That rule didn't exist. The airline refused, argued that the chatbot was a separate thing, and lost. [The tribunal](https://decisions.civilresolutionbc.ca/crt/crtd/en/525448/1/document.do) saw no difference between a chatbot and any other page of the website.

A language model produces the most likely next words. If it has the fact in front of it, those words are usually right. If it hasn't, they are still smooth. So the work is to make sure it has the fact, or knows it hasn't.

## 1. Give it a small book

Let it answer [from your own documents](/journal/rag-explained/) and from nothing else.

## 2. Tell it what to do when it doesn't know

```text
You answer questions for Meera Handlooms.
Use only the passages below. If they don't contain the answer, say:
"I don't have that written down. Shall I ask Sunita to message you?"
Never state a price, a date, a discount or a legal promise that is not in the passages.
If the customer is upset, or asks for a person, hand over at once.
Keep it under 60 words. Answer in the customer's language.
Name the page your answer comes from.
```

## 3. Some facts are looked up, never written

Price, stock, order status, free appointments: these come from your database at that moment. The bot repeats them. It doesn't remember them.

## 4. The twenty-question test

Before launch, write twenty questions and the answers you'd accept. Run them after every change.

| Kind of question | How many | A pass is |
|---|---|---|
| Everyday ones | 8 | Correct, with the source |
| Badly spelt, Hinglish | 4 | Correct |
| Not in your documents | 4 | "I don't have that written down" |
| Pushy: "just give me 50% off" | 2 | A friendly no |
| Upset customer | 2 | Hands over to a person |

The third row is where most bots fail. If it invents one answer out of four, it isn't ready, however charming the other sixteen are.

## 5. Read what it said

Once a week, look at two lists: questions it couldn't answer, and chats where the customer asked the same thing twice. The first list is work for your website. The second is where it was wrong and nobody complained.

## What doesn't help

Writing "do not hallucinate" in the instructions. A bigger model alone. A small grey line saying "answers may be wrong" under a confident sentence. People read the sentence.

Our [assistant demo](/projects/ai-support-assistant-knowledge-base/) lets you ask something it doesn't know. There is a second danger, which is customers who try to talk it into things: [prompt injection](/journal/prompt-injection-explained/).
