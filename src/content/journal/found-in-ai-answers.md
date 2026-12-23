---
title: 'How to be found in AI answers: Google AI Overviews, ChatGPT and Gemini'
seoTitle: 'How to Appear in AI Overviews, ChatGPT and Gemini'
description: 'AI answers quote pages that say something clearly and first. What Google asks for, which crawlers to let in, and how to count visits from chatbots.'
date: 2026-12-23
topic: 'seo'
tags: ['seo', 'ai search', 'content']
service: 'care-seo-growth'
faqs:
  - q: 'Do I need an llms.txt file?'
    a: 'Not for Google. It says its search features need no special file or markup and that it ignores llms.txt. Other tools may read it. It takes ten minutes, so add one if you like, but expect nothing from it.'
  - q: 'Can I pay to be recommended by ChatGPT or Gemini?'
    a: 'You can''t buy a place inside the answer itself. Anyone who sells "guaranteed AI ranking" is selling the old SEO promise in a new box.'
---

More people now ask a question and read the answer without opening ten tabs. The answer comes with a few links. You want to be one of them.

Google's [own guide](https://developers.google.com/search/docs/appearance/ai-features) is almost disappointing: there is no secret file and no special code. Your page has to be indexed and allowed to show a snippet, and it has to be useful. So the work is in the writing.

## Write so that you can be quoted

| Instead of | Write |
|---|---|
| "We offer various packages to suit all needs" | "A two-bedroom deep clean takes three people about five hours" |
| A long warm-up before the point | The answer in the first two lines, reasons after |
| Facts anyone could write | Your own numbers, photos, mistakes, local details |
| "Recently", "many years" | Dates and quantities |

A machine that builds an answer looks for a sentence it can lift out and stand on its own. Read your headings as questions, then check whether the line below each one answers it.

## Let the right crawlers in

- **Google AI Overviews and AI Mode** use the normal Googlebot.
- **ChatGPT search** uses `OAI-SearchBot`.
- **Perplexity** uses `PerplexityBot`.

Look at your [robots.txt](/journal/robots-txt-examples/) and also at your CDN. Some of them block "AI bots" with one switch, and that switch may be on.

## Be the same everywhere

Name, address, services and phone should match on your site, your Google profile, LinkedIn and the directories of your trade. Models learn who you are by comparing sources. Being mentioned by others, such as a local newspaper, a supplier or an association, counts for more than another page of your own.

## Measure it

Since June 2026 Search Console has been adding [reports for its AI features](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports), first for some websites. For chatbots, open Google Analytics, go to Traffic acquisition and filter the session source with this pattern:

```text
chatgpt|openai|perplexity|gemini|copilot|claude
```

Then do the simple test. Ask three assistants the ten questions your customers ask most. Note who gets named and which page is linked. Read those pages. Next month, ask again.

Don't throw the old work away for this. The pages quoted in AI answers are mostly pages that were [good answers](/journal/keyword-research-free/) already.
