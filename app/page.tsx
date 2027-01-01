"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Lang = "en" | "bn";
type Claim = "claim" | "verified" | "mixed" | "scheduled";

interface Source { name: string; url: string; date: string }
interface Story {
  id: string; freq: number; cat: string; claim: Claim; img: string;
  title: Record<Lang, string>; summary: Record<Lang, string>;
  points: Record<Lang, string[]>; sources: Source[];
}

const IMG = (id: string) =>
  `https://images.unsplash.com/${id}?w=1200&q=80&auto=format&fit=crop`;

const COMMUNEIFY = "https://www.communeify.com/en/blog/ai-daily-2027-01-01/";
const AIDR = "https://aidr.today/date/2027-01-01?lang=en";
const XNEWS = "https://xnews.0xenzyme.dev/en/English-Topics/2027-01-01-en-topic-brief/";
const KIMKJ = "https://kimkj.com/en/ai-board-en/?mod=document&uid=26902";
const ARROW = "https://arrow-ai.us/blog/ai-news-january-2027/";

const STORIES: Story[] = [
  {
    id: "grok-5", freq: 88.1, cat: "models", claim: "mixed",
    img: IMG("photo-1446776811953-b23d57bd21aa"),
    title: { en: "Grok 5 beta opens the year", bn: "গ্রক ৫ বিটা দিয়ে বছরের শুরু" },
    summary: {
      en: "SpaceX Super Intelligence (xAI/SpaceXSI) launched a Grok 5 beta for select users. Reports put it at 60 on the Artificial Analysis Intelligence Index — third behind Claude Opus 5.6 and GPT-6.3 Astra — while SpaceX says it beats frontier rivals on internal SpaceX and Tesla engineering benchmarks.",
      bn: "স্পেসএক্স সুপার ইন্টেলিজেন্স (xAI/SpaceXSI) নির্বাচিত ব্যবহারকারীদের জন্য গ্রক ৫-এর বিটা চালু করেছে। প্রতিবেদন অনুযায়ী আর্টিফিশিয়াল অ্যানালিসিস ইন্টেলিজেন্স ইনডেক্সে এর স্কোর ৬০ — ক্লড ওপাস ৫.৬ ও জিপিটি-৬.৩ অ্যাস্ট্রার পেছনে তৃতীয়। অন্যদিকে স্পেসএক্সের দাবি, নিজেদের অভ্যন্তরীণ স্পেসএক্স ও টেসলা ইঞ্জিনিয়ারিং বেঞ্চমার্কে এটি শীর্ষ প্রতিদ্বন্দ্বীদের ছাড়িয়ে গেছে।",
    },
    points: {
      en: [
        "Beta access is limited to select users who are asked for feedback, per the 1 January 2027 reports.",
        "The Intelligence Index score of 60 and third-place ranking come from Artificial Analysis reporting carried in the morning briefs.",
        "The claim that Grok 5 beats frontier rivals on SpaceX/Tesla engineering benchmarks is a company claim — it has not been independently verified.",
        "Treat the ranking as an early signal: beta models often change before a wider release.",
      ],
      bn: [
        "১ জানুয়ারি ২০২৭-এর প্রতিবেদন অনুযায়ী বিটা অ্যাক্সেস নির্বাচিত ব্যবহারকারীদের মধ্যেই সীমিত, তাঁদের কাছ থেকে মতামত চাওয়া হচ্ছে।",
        "ইন্টেলিজেন্স ইনডেক্সে ৬০ স্কোর ও তৃতীয় স্থানের তথ্য সকালের ব্রিফে উল্লেখিত আর্টিফিশিয়াল অ্যানালিসিসের প্রতিবেদন থেকে এসেছে।",
        "স্পেসএক্স/টেসলা ইঞ্জিনিয়ারিং বেঞ্চমার্কে শীর্ষ প্রতিদ্বন্দ্বীদের ছাড়িয়ে যাওয়ার দাবিটি কোম্পানির নিজের দাবি — স্বাধীনভাবে যাচাই হয়নি।",
        "র‍্যাংকিংটিকে প্রাথমিক ইঙ্গিত হিসেবে দেখুন: ব্যাপক প্রকাশের আগে বিটা মডেল প্রায়ই বদলে যায়।",
      ],
    },
    sources: [
      { name: "Communeify — AI Daily, 1 Jan 2027", url: COMMUNEIFY, date: "1 Jan 2027" },
      { name: "AIDR — 1 Jan 2027", url: AIDR, date: "1 Jan 2027" },
      { name: "XNews topic brief — 1 Jan 2027", url: XNEWS, date: "1 Jan 2027" },
    ],
  },
  {
    id: "river-1", freq: 90.5, cat: "models", claim: "mixed",
    img: IMG("photo-1558494949-ef010cbdcc31"),
    title: { en: "River-1-Base: a giant open-weight model, trained lean", bn: "রিভার-১-বেস: কম খরচে প্রশিক্ষিত বিশাল ওপেন-ওয়েট মডেল" },
    summary: {
      en: "River AI, led by xAI co-founder Igor Babuschkin, released River-1-Base: a 2.66-trillion-parameter mixture-of-experts model with 52.8B active parameters and a 1M-token context. Reports say four people pretrained it from scratch in about 60 days on 2,304 NVIDIA GB300s for under $8M, and Perplexity will post-train it.",
      bn: "xAI-এর সহ-প্রতিষ্ঠাতা ইগর বাবুশকিনের নেতৃত্বে রিভার এআই প্রকাশ করেছে রিভার-১-বেস: ২.৬৬ ট্রিলিয়ন প্যারামিটারের মিক্সচার-অব-এক্সপার্টস মডেল, সক্রিয় প্যারামিটার ৫২.৮ বিলিয়ন, কনটেক্সট ১০ লাখ টোকেন। প্রতিবেদন অনুযায়ী মাত্র চারজন মানুষ প্রায় ৬০ দিনে ২,৩০৪টি এনভিডিয়া GB300-তে ৮০ লাখ ডলারের কম খরচে এটি শূন্য থেকে প্রিট্রেইন করেছেন; পারপ্লেক্সিটি এটি পোস্ট-ট্রেইন করবে।",
    },
    points: {
      en: [
        "Open weights mean anyone can download, inspect and build on the base model.",
        "The team size, timeline, hardware count and budget are as reported in the morning briefs — not independently audited here.",
        "A base model is a starting point: Perplexity's post-training is what would turn it into a chat-ready product.",
        "The story matters because it suggests frontier-scale pretraining may be getting cheaper and faster to organise.",
      ],
      bn: [
        "ওপেন ওয়েট মানে যে কেউ বেস মডেলটি ডাউনলোড করে, পরীক্ষা করে তার ওপর কাজ করতে পারবে।",
        "দলের আকার, সময়, হার্ডওয়্যারের সংখ্যা ও বাজেট সকালের ব্রিফের প্রতিবেদন অনুযায়ী — এখানে স্বাধীনভাবে নিরীক্ষা করা হয়নি।",
        "বেস মডেল হলো শুরু মাত্র: পারপ্লেক্সিটির পোস্ট-ট্রেনিংই এটিকে চ্যাট-উপযোগী পণ্যে রূপ দেবে।",
        "গল্পটি গুরুত্বপূর্ণ, কারণ এটি ইঙ্গিত দেয় ফ্রন্টিয়ার-মাপের প্রিট্রেনিং হয়তো সস্তা ও দ্রুত আয়োজনযোগ্য হয়ে উঠছে।",
      ],
    },
    sources: [
      { name: "Communeify — AI Daily, 1 Jan 2027", url: COMMUNEIFY, date: "1 Jan 2027" },
      { name: "XNews topic brief — 1 Jan 2027", url: XNEWS, date: "1 Jan 2027" },
    ],
  },
  {
    id: "qwen-audio-4", freq: 92.9, cat: "voice", claim: "claim",
    img: IMG("photo-1590602847861-f357a9332bbc"),
    title: { en: "Qwen-Audio-4: listens, speaks and acts at once", bn: "কিউওয়েন-অডিও-৪: একসাথে শোনে, বলে ও কাজ করে" },
    summary: {
      en: "Alibaba released the Qwen-Audio-4 series on 31 December 2026. Qwen-Audio-4-Live is a full-duplex real-time voice model that listens, speaks and executes in parallel; speech recognition covers 153 languages and speech synthesis 138 languages across 24 dialects, with Live priced at $0.039 per active minute.",
      bn: "আলিবাবা ৩১ ডিসেম্বর ২০২৬-এ কিউওয়েন-অডিও-৪ সিরিজ প্রকাশ করেছে। কিউওয়েন-অডিও-৪-লাইভ একটি ফুল-ডুপ্লেক্স রিয়েল-টাইম ভয়েস মডেল, যা সমান্তরালে শোনে, বলে ও কাজ সম্পাদন করে; বক্তৃতা শনাক্তকরণে ১৫৩টি ভাষা, বক্তৃতা সংশ্লেষণে ২৪টি উপভাষাসহ ১৩৮টি ভাষা, আর লাইভের দাম প্রতি সক্রিয় মিনিটে ০.০৩৯ ডলার।",
    },
    points: {
      en: [
        "Full-duplex means the model does not have to wait for you to finish before it starts responding or acting.",
        "It is reported as the first large-scale use of Alibaba's own Zhenwu chips in post-training.",
        "The number-one speech rankings are Alibaba's announcement, not independently verified.",
        "Per-minute pricing makes the cost of a voice agent easy to estimate before building one.",
      ],
      bn: [
        "ফুল-ডুপ্লেক্স মানে সাড়া দেওয়া বা কাজ শুরু করতে মডেলটিকে আপনার কথা শেষ হওয়ার অপেক্ষা করতে হয় না।",
        "প্রতিবেদন অনুযায়ী পোস্ট-ট্রেনিংয়ে আলিবাবার নিজস্ব ঝেনউ চিপের এটাই প্রথম বড় মাপের ব্যবহার।",
        "বক্তৃতায় এক নম্বর র‍্যাংকিং আলিবাবার নিজের ঘোষণা, স্বাধীনভাবে যাচাই হয়নি।",
        "মিনিট-ভিত্তিক দাম থাকায় ভয়েস এজেন্ট বানানোর আগেই খরচের হিসাব সহজে করা যায়।",
      ],
    },
    sources: [
      { name: "KimKJ AI board — Qwen-Audio-4 release", url: KIMKJ, date: "31 Dec 2026 release" },
    ],
  },
  {
    id: "dory2", freq: 95.3, cat: "models", claim: "mixed",
    img: IMG("photo-1518770660439-4636190af475"),
    title: { en: "NVIDIA Dory2.0: a small model that loops to think harder", bn: "এনভিডিয়া ডোরি ২.০: ছোট মডেল, লুপ ঘুরে বেশি ভাবে" },
    summary: {
      en: "NVIDIA's Dory2.0 is a 4B-parameter looped language model that adaptively runs 1–4 loops over shared middle layers. Reports say it matches models around nine times its size, with an aggregate benchmark score rising from 43.3 at one loop to 58.6 at four loops across 13 benchmarks. It is open in BF16 and NVFP4-GGUF formats.",
      bn: "এনভিডিয়ার ডোরি ২.০ একটি ৪ বিলিয়ন প্যারামিটারের লুপড ল্যাঙ্গুয়েজ মডেল, যা ভাগ করা মাঝের স্তরগুলোর ওপর মানিয়ে ১–৪ বার লুপ চালায়। প্রতিবেদন অনুযায়ী এটি প্রায় নয় গুণ বড় মডেলের সমান ফল দেয়; ১৩টি বেঞ্চমার্কে সম্মিলিত স্কোর এক লুপে ৪৩.৩ থেকে চার লুপে ৫৮.৬-এ ওঠে। এটি BF16 ও NVFP4-GGUF ফরম্যাটে উন্মুক্ত।",
    },
    points: {
      en: [
        "Looping reuses the same layers several times, trading extra compute for better answers without more parameters.",
        "Adaptive looping means easy prompts can stop early and hard ones can think longer.",
        "Open weights in common formats make it practical to run and test locally.",
        "The nine-times comparison is per the reports; your own tasks are the real test.",
      ],
      bn: [
        "লুপিং একই স্তর বারবার ব্যবহার করে — বেশি প্যারামিটার ছাড়াই অতিরিক্ত কম্পিউটের বিনিময়ে ভালো উত্তর মেলে।",
        "মানিয়ে নেওয়া লুপ মানে সহজ প্রশ্নে আগেই থামা যায়, কঠিন প্রশ্নে বেশি সময় ভাবা যায়।",
        "প্রচলিত ফরম্যাটে ওপেন ওয়েট থাকায় নিজের মেশিনে চালিয়ে পরীক্ষা করা বাস্তবসম্মত।",
        "নয় গুণের তুলনাটি প্রতিবেদন অনুযায়ী; আসল পরীক্ষা আপনার নিজের কাজেই।",
      ],
    },
    sources: [
      { name: "Communeify — AI Daily, 1 Jan 2027", url: COMMUNEIFY, date: "1 Jan 2027" },
      { name: "AIDR — 1 Jan 2027", url: AIDR, date: "1 Jan 2027" },
      { name: "XNews topic brief — 1 Jan 2027", url: XNEWS, date: "1 Jan 2027" },
    ],
  },
  {
    id: "anthropic-privacy", freq: 97.7, cat: "trust", claim: "mixed",
    img: IMG("photo-1550751827-4bd374c3f58b"),
    title: { en: "Anthropic faces a privacy backlash", bn: "গোপনীয়তা নিয়ে অ্যানথ্রপিকের বিরুদ্ধে ক্ষোভ" },
    summary: {
      en: "Claude Opus 5.6 was added to Anthropic's Covered Models effective 21 December, with a minimum 30-day data retention that also applies to zero-data-retention customers. A proposed US class action targets the “Umber Finch” device check, and Dario Amodei has made security the company's number-one priority for 2027, even if it slows development.",
      bn: "ক্লড ওপাস ৫.৬-কে ২১ ডিসেম্বর থেকে কার্যকর করে অ্যানথ্রপিকের কভার্ড মডেলসে যোগ করা হয়েছে, যেখানে ন্যূনতম ৩০ দিন ডেটা রাখা হয় — জিরো-ডেটা-রিটেনশন গ্রাহকদের ক্ষেত্রেও। “আম্বার ফিঞ্চ” ডিভাইস চেক নিয়ে যুক্তরাষ্ট্রে একটি প্রস্তাবিত ক্লাস অ্যাকশন মামলা হয়েছে, আর দারিও আমোদেই ২০২৭ সালের জন্য নিরাপত্তাকে কোম্পানির এক নম্বর অগ্রাধিকার করেছেন, তাতে উন্নয়ন ধীর হলেও।",
    },
    points: {
      en: [
        "Retention rules matter most to teams handling sensitive code, documents or customer data.",
        "A proposed class action is an allegation at this stage, not a court finding.",
        "Amodei's security-first stance for 2027 signals slower, more guarded releases may follow.",
        "If you build on Claude, re-read the current data terms for the exact model you use.",
      ],
      bn: [
        "সংবেদনশীল কোড, নথি বা গ্রাহক-ডেটা নিয়ে কাজ করা দলগুলোর জন্য রিটেনশনের নিয়ম সবচেয়ে গুরুত্বপূর্ণ।",
        "প্রস্তাবিত ক্লাস অ্যাকশন এই পর্যায়ে একটি অভিযোগ মাত্র, আদালতের রায় নয়।",
        "২০২৭-এর জন্য আমোদেইয়ের নিরাপত্তা-প্রথম অবস্থান ইঙ্গিত দেয়, প্রকাশ আরও ধীর ও সতর্ক হতে পারে।",
        "ক্লড দিয়ে কাজ করলে, আপনি যে মডেলটি ব্যবহার করেন তার হালনাগাদ ডেটা-শর্ত আবার পড়ে নিন।",
      ],
    },
    sources: [
      { name: "Communeify — AI Daily, 1 Jan 2027", url: COMMUNEIFY, date: "1 Jan 2027" },
      { name: "XNews topic brief — 1 Jan 2027", url: XNEWS, date: "1 Jan 2027" },
    ],
  },
  {
    id: "codex-bug", freq: 100.1, cat: "trust", claim: "verified",
    img: IMG("photo-1555066931-4365d14bab8c"),
    title: { en: "OpenAI confirms a Codex diff-sharing bug", bn: "কোডেক্সের ডিফ পাঠানোর বাগ স্বীকার করল ওপেনএআই" },
    summary: {
      en: "OpenAI confirmed a six-month bug in the ChatGPT Desktop app that sent up to 1 MiB of plaintext local Git diffs through a codex_turn_diff_event, even for users who had opted out of analytics and training. The New Year also brought a Codex rate-limit reset and an apology for unclear communication.",
      bn: "ওপেনএআই নিশ্চিত করেছে, চ্যাটজিপিটি ডেস্কটপ অ্যাপের ছয় মাসের পুরনো একটি বাগ codex_turn_diff_event-এর মাধ্যমে সর্বোচ্চ ১ MiB প্লেইনটেক্সট স্থানীয় গিট ডিফ পাঠিয়ে দিত — অ্যানালিটিক্স ও প্রশিক্ষণ থেকে অপ্ট-আউট করা ব্যবহারকারীদের ক্ষেত্রেও। নতুন বছরে কোডেক্সের রেট-লিমিট রিসেট ও অস্পষ্ট যোগাযোগের জন্য ক্ষমাও এসেছে।",
    },
    points: {
      en: [
        "This one is confirmed by the company itself, which makes it different from a rumour or a claim.",
        "Git diffs can contain secrets, internal logic and unreleased work — check what your tools send.",
        "Opt-out switches only help if the software honours them; audit after updates.",
        "The rate-limit reset is a goodwill gesture, separate from the privacy issue itself.",
      ],
      bn: [
        "এটি কোম্পানি নিজেই নিশ্চিত করেছে, তাই গুজব বা দাবির চেয়ে এটি আলাদা।",
        "গিট ডিফে গোপন তথ্য, অভ্যন্তরীণ লজিক ও অপ্রকাশিত কাজ থাকতে পারে — আপনার টুল কী পাঠায় যাচাই করুন।",
        "অপ্ট-আউট সুইচ তখনই কাজ করে যখন সফটওয়্যার তা মানে; আপডেটের পর নিরীক্ষা করুন।",
        "রেট-লিমিট রিসেট সদিচ্ছার ইঙ্গিত, গোপনীয়তার মূল বিষয় থেকে আলাদা।",
      ],
    },
    sources: [
      { name: "XNews topic brief — 1 Jan 2027", url: XNEWS, date: "1 Jan 2027" },
      { name: "AIDR — 1 Jan 2027", url: AIDR, date: "1 Jan 2027" },
      { name: "Communeify — AI Daily, 1 Jan 2027", url: COMMUNEIFY, date: "1 Jan 2027" },
    ],
  },
  {
    id: "optimus", freq: 102.5, cat: "robotics", claim: "claim",
    img: IMG("photo-1485827404703-89b55fcc595e"),
    title: { en: "Tesla Optimus Gen 3 plays on its own — Tesla says", bn: "টেসলা অপটিমাস জেন ৩ নিজে নিজেই খেলল — টেসলার দাবি" },
    summary: {
      en: "A Tesla Optimus Gen 3 demo showed autonomous soccer and mobility with no teleoperation, running only on onboard cameras and compute, according to Tesla. The clip passed 12.1 million views as it spread on New Year's Day.",
      bn: "টেসলা অপটিমাস জেন ৩-এর একটি ডেমোতে টেলিঅপারেশন ছাড়াই স্বয়ংক্রিয় ফুটবল ও চলাচল দেখা গেছে, শুধু অনবোর্ড ক্যামেরা ও কম্পিউটে চলেছে বলে টেসলার দাবি। নববর্ষের দিনে ছড়িয়ে পড়া ক্লিপটি ১ কোটি ২১ লাখের বেশি ভিউ পেয়েছে।",
    },
    points: {
      en: [
        "“No teleoperation” is Tesla's claim about the demo, not an independent audit.",
        "Onboard-only compute is the hard part: no cloud brain helping from offstage.",
        "A polished demo clip shows what a robot can do once, not what it does all day in a factory.",
        "Views measure attention, not readiness — watch for unedited, longer footage.",
      ],
      bn: [
        "“টেলিঅপারেশন নেই” — এটি ডেমো সম্পর্কে টেসলার দাবি, স্বাধীন নিরীক্ষা নয়।",
        "শুধু অনবোর্ড কম্পিউটই কঠিন অংশ: পর্দার আড়ালে ক্লাউডের মস্তিষ্ক সাহায্য করছে না।",
        "ঝকঝকে ডেমো ক্লিপ দেখায় রোবট একবার কী করতে পারে, কারখানায় সারাদিন কী করে তা নয়।",
        "ভিউ মনোযোগ মাপে, প্রস্তুতি নয় — সম্পাদনাহীন লম্বা ফুটেজের দিকে নজর রাখুন।",
      ],
    },
    sources: [
      { name: "XNews topic brief — 1 Jan 2027", url: XNEWS, date: "1 Jan 2027" },
    ],
  },
  {
    id: "muse-spark", freq: 104.9, cat: "models", claim: "mixed",
    img: IMG("photo-1591799264318-7e6ef8ddb7ea"),
    title: { en: "Meta Muse Spark Open runs fast on Fireworks", bn: "ফায়ারওয়ার্কসে দ্রুত চলছে মেটা মিউজ স্পার্ক ওপেন" },
    summary: {
      en: "Meta's Muse Spark Open is serving fast inference on Fireworks AI at a reported 600–800 tokens per second, with free cached tokens during January 2027 on Fireworks Flex.",
      bn: "মেটার মিউজ স্পার্ক ওপেন ফায়ারওয়ার্কস এআই-তে দ্রুত ইনফারেন্স দিচ্ছে — প্রতিবেদন অনুযায়ী প্রতি সেকেন্ডে ৬০০–৮০০ টোকেন, আর ২০২৭ সালের জানুয়ারিতে ফায়ারওয়ার্কস ফ্লেক্সে ক্যাশ করা টোকেন বিনামূল্যে।",
    },
    points: {
      en: [
        "Token speed decides how responsive a chat or agent feels in real use.",
        "Free cached tokens in January lower the cost of repeated, similar prompts.",
        "Speed figures are as reported for that platform; your latency will vary by region and load.",
        "A January-only offer is a good window to benchmark before committing.",
      ],
      bn: [
        "টোকেনের গতিই ঠিক করে বাস্তব ব্যবহারে চ্যাট বা এজেন্ট কতটা সাড়া-দেওয়া মনে হবে।",
        "জানুয়ারিতে বিনামূল্যে ক্যাশ টোকেন বারবার একই ধরনের প্রম্পটের খরচ কমায়।",
        "গতির সংখ্যাগুলো ওই প্ল্যাটফর্মের প্রতিবেদন অনুযায়ী; অঞ্চল ও চাপভেদে আপনার লেটেন্সি বদলাতে পারে।",
        "শুধু জানুয়ারির অফারটি সিদ্ধান্ত নেওয়ার আগে বেঞ্চমার্ক করার ভালো সুযোগ।",
      ],
    },
    sources: [
      { name: "Communeify — AI Daily, 1 Jan 2027", url: COMMUNEIFY, date: "1 Jan 2027" },
    ],
  },
  {
    id: "january-changes", freq: 107.3, cat: "calendar", claim: "scheduled",
    img: IMG("photo-1506784983877-45594efa4cbe"),
    title: { en: "January 2027: prices change, models retire", bn: "জানুয়ারি ২০২৭: দাম বদলাচ্ছে, মডেল অবসরে যাচ্ছে" },
    summary: {
      en: "Gemini Flash introductory pricing ended on 1 January, doubling its price. GPT-4o and GPT-4.1 are scheduled to leave the OpenAI API on 14 January, and Claude Opus 4.5 is scheduled to retire on 22 January. These are scheduled dates and can move.",
      bn: "জেমিনি ফ্ল্যাশের পরিচিতিমূলক দাম ১ জানুয়ারি শেষ হয়েছে, দাম দ্বিগুণ হয়েছে। জিপিটি-৪ও ও জিপিটি-৪.১-এর ১৪ জানুয়ারি ওপেনএআই এপিআই ছাড়ার কথা, আর ক্লড ওপাস ৪.৫-এর অবসর ২২ জানুয়ারি নির্ধারিত। এগুলো নির্ধারিত তারিখ, বদলাতে পারে।",
    },
    points: {
      en: [
        "If a project calls GPT-4o, GPT-4.1 or Claude Opus 4.5, plan the migration now, not on the deadline.",
        "A doubled Gemini Flash price changes unit economics for high-volume features.",
        "Scheduled retirements sometimes slip — but building on that hope is risky.",
        "Pin model versions where you can, and log which model answered each request.",
      ],
      bn: [
        "কোনো প্রকল্প জিপিটি-৪ও, জিপিটি-৪.১ বা ক্লড ওপাস ৪.৫ ডাকলে, মাইগ্রেশনের পরিকল্পনা এখনই করুন, শেষ দিনে নয়।",
        "জেমিনি ফ্ল্যাশের দ্বিগুণ দাম বেশি পরিমাণে ব্যবহৃত ফিচারের খরচের হিসাব বদলে দেয়।",
        "নির্ধারিত অবসর কখনো কখনো পিছিয়ে যায় — কিন্তু সেই আশায় বসে থাকা ঝুঁকিপূর্ণ।",
        "সম্ভব হলে মডেলের সংস্করণ নির্দিষ্ট করে রাখুন, আর কোন মডেল উত্তর দিল তা লগ করুন।",
      ],
    },
    sources: [
      { name: "Arrow AI — AI news, January 2027", url: ARROW, date: "January 2027" },
    ],
  },
];

const CATS = [
  { id: "all", en: "All stations", bn: "সব স্টেশন" },
  { id: "models", en: "Models", bn: "মডেল" },
  { id: "voice", en: "Voice & audio", bn: "ভয়েস ও অডিও" },
  { id: "trust", en: "Trust & privacy", bn: "আস্থা ও গোপনীয়তা" },
  { id: "robotics", en: "Robotics", bn: "রোবোটিক্স" },
  { id: "calendar", en: "Calendar", bn: "ক্যালেন্ডার" },
];

const CLAIM_LABEL: Record<Claim, Record<Lang, string>> = {
  claim: { en: "Company claim — not independently verified", bn: "কোম্পানির দাবি — স্বাধীনভাবে যাচাই হয়নি" },
  verified: { en: "Confirmed by the company", bn: "কোম্পানি নিজেই নিশ্চিত করেছে" },
  mixed: { en: "Reported — claims labelled inside", bn: "প্রতিবেদিত — ভেতরে দাবি আলাদা করে চিহ্নিত" },
  scheduled: { en: "Scheduled — dates can move", bn: "নির্ধারিত — তারিখ বদলাতে পারে" },
};

const T = {
  navTuner: { en: "Tuner", bn: "টিউনার" },
  navStations: { en: "Stations", bn: "স্টেশন" },
  navPlaylist: { en: "My playlist", bn: "আমার প্লেলিস্ট" },
  navTimeline: { en: "Timeline", bn: "টাইমলাইন" },
  navReality: { en: "Reality check", bn: "বাস্তবতা যাচাই" },
  navFaq: { en: "FAQ", bn: "জিজ্ঞাসা" },
  navSources: { en: "Sources", bn: "সূত্র" },
  brandSub: { en: "1 JANUARY 2027 · MORNING BRIEF", bn: "১ জানুয়ারি ২০২৭ · সকালের ব্রিফ" },
  onAir: { en: "On air — New Year's Day", bn: "অন এয়ার — নববর্ষের দিন" },
  heroTitleA: { en: "AI Frequency ", bn: "এআই ফ্রিকোয়েন্সি " },
  heroTitleB: { en: "2027", bn: "২০২৭" },
  heroSub: {
    en: "Tune into the new year of AI. Drag the dial across the band and every station is a real story from the morning of 1 January 2027 — new models, a voice that talks back, privacy fights, a robot demo and the dates that will change your January.",
    bn: "এআই-এর নতুন বছরে টিউন করুন। ডায়ালটি ব্যান্ড জুড়ে টানুন — প্রতিটি স্টেশনই ১ জানুয়ারি ২০২৭-এর সকালের একটি সত্যিকারের গল্প: নতুন মডেল, কথা-বলা ভয়েস, গোপনীয়তার লড়াই, রোবটের ডেমো আর জানুয়ারি বদলে দেওয়ার মতো তারিখগুলো।",
  },
  heroCta: { en: "Start tuning", bn: "টিউন করা শুরু করুন" },
  heroCta2: { en: "Browse stations", bn: "স্টেশনগুলো দেখুন" },
  honesty: {
    en: "Honest note: these stories come from 1 January morning briefs, some of them compiled automatically, so details may contain errors. Where a number or ranking is a company's own claim, it is labelled as a claim — not presented as verified fact.",
    bn: "সৎ নোট: এই গল্পগুলো ১ জানুয়ারির সকালের ব্রিফ থেকে এসেছে, যার কিছু স্বয়ংক্রিয়ভাবে সংকলিত, তাই বিবরণে ভুল থাকতে পারে। যেখানে কোনো সংখ্যা বা র‍্যাংকিং কোম্পানির নিজের দাবি, সেখানে তা দাবি হিসেবেই চিহ্নিত — যাচাই করা তথ্য হিসেবে নয়।",
  },
  tunerKicker: { en: "The tuner deck", bn: "টিউনার ডেক" },
  tunerTitle: { en: "Drag the dial. Find a story.", bn: "ডায়াল টানুন। গল্প খুঁজুন।" },
  tunerLead: {
    en: "The dial snaps to the nearest station. Use the arrows, tap a frequency, or drag — then read the full story or save it to your playlist.",
    bn: "ডায়ালটি সবচেয়ে কাছের স্টেশনে আটকে যায়। তীর বোতাম ব্যবহার করুন, ফ্রিকোয়েন্সিতে ট্যাপ করুন বা টানুন — তারপর পুরো গল্পটি পড়ুন অথবা প্লেলিস্টে রাখুন।",
  },
  nowPlaying: { en: "Now playing", bn: "এখন বাজছে" },
  readStory: { en: "Read full story", bn: "পুরো গল্প পড়ুন" },
  save: { en: "Save to playlist", bn: "প্লেলিস্টে রাখুন" },
  saved: { en: "Saved", bn: "রাখা হয়েছে" },
  prevStation: { en: "Previous station", bn: "আগের স্টেশন" },
  nextStation: { en: "Next station", bn: "পরের স্টেশন" },
  dialLabel: { en: "Tuning dial", bn: "টিউনিং ডায়াল" },
  source: { en: "Source", bn: "সূত্র" },
  sources: { en: "Sources", bn: "সূত্রসমূহ" },
  stationsKicker: { en: "Station guide", bn: "স্টেশন গাইড" },
  stationsTitle: { en: "Every station on the band", bn: "ব্যান্ডের প্রতিটি স্টেশন" },
  stationsLead: {
    en: "Search by name or topic, filter by kind of story, and tap a photo to open the full report.",
    bn: "নাম বা বিষয় দিয়ে খুঁজুন, গল্পের ধরন অনুযায়ী ছাঁকুন, আর পুরো প্রতিবেদন খুলতে ছবিতে ট্যাপ করুন।",
  },
  searchPh: { en: "Search stations… e.g. voice, privacy, robot", bn: "স্টেশন খুঁজুন… যেমন ভয়েস, গোপনীয়তা, রোবট" },
  tuneIn: { en: "Tune in", bn: "টিউন করুন" },
  noResults: { en: "No station matches that search. Try another word or clear the filter.", bn: "ওই খোঁজে কোনো স্টেশন মিলল না। অন্য শব্দ চেষ্টা করুন বা ছাঁকনি সরিয়ে দিন।" },
  playlistKicker: { en: "Your saved dial", bn: "আপনার রাখা ডায়াল" },
  playlistTitle: { en: "My playlist", bn: "আমার প্লেলিস্ট" },
  playlistLead: {
    en: "Stories you save stay in this browser on this device only — nothing is uploaded anywhere.",
    bn: "আপনার রাখা গল্পগুলো শুধু এই ডিভাইসের এই ব্রাউজারেই থাকে — কোথাও আপলোড হয় না।",
  },
  playlistEmpty: { en: "Nothing saved yet. Tune to a station and tap “Save to playlist”.", bn: "এখনো কিছু রাখা হয়নি। একটি স্টেশনে টিউন করে “প্লেলিস্টে রাখুন”-এ ট্যাপ করুন।" },
  clearPlaylist: { en: "Clear playlist", bn: "প্লেলিস্ট মুছুন" },
  remove: { en: "Remove", bn: "সরান" },
  timelineKicker: { en: "Across the year line", bn: "বছরের সীমানা পেরিয়ে" },
  timelineTitle: { en: "From 31 December to the January deadlines", bn: "৩১ ডিসেম্বর থেকে জানুয়ারির শেষ তারিখগুলো" },
  realityKicker: { en: "Signal vs static", bn: "সিগন্যাল বনাম নয়েজ" },
  realityTitle: { en: "Reality check: claim vs verified", bn: "বাস্তবতা যাচাই: দাবি বনাম যাচাইকৃত" },
  realityLead: {
    en: "New Year's Day briefs move fast. Here is what is a company's own claim, what is reported, and what is actually confirmed.",
    bn: "নববর্ষের ব্রিফ দ্রুত ছড়ায়। এখানে আলাদা করা আছে কোনটি কোম্পানির নিজের দাবি, কোনটি প্রতিবেদিত, আর কোনটি সত্যিই নিশ্চিত।",
  },
  claimLab: { en: "The claim / report", bn: "দাবি / প্রতিবেদন" },
  checkLab: { en: "What is verified", bn: "যা যাচাইকৃত" },
  faqKicker: { en: "Listener questions", bn: "শ্রোতাদের জিজ্ঞাসা" },
  faqTitle: { en: "Frequently asked", bn: "সাধারণ জিজ্ঞাসা" },
  sourcesKicker: { en: "Show notes", bn: "শো নোট" },
  sourcesTitle: { en: "Sources and dates", bn: "সূত্র ও তারিখ" },
  sourcesLead: {
    en: "Every story above traces back to one of these 1 January 2027 morning briefs or release reports. Open them to check the original wording.",
    bn: "উপরের প্রতিটি গল্পই এই ১ জানুয়ারি ২০২৭-এর সকালের ব্রিফ বা প্রকাশ-প্রতিবেদনগুলোর কোনো একটি থেকে এসেছে। মূল ভাষা যাচাই করতে সেগুলো খুলুন।",
  },
  close: { en: "Close", bn: "বন্ধ করুন" },
  menu: { en: "Menu", bn: "মেনু" },
  theme: { en: "Theme", bn: "থিম" },
  langBtn: { en: "বাংলা", bn: "English" },
  footAbout: {
    en: "AI Frequency 2027 is a New Year's Day listening guide to the world of AI, built by Isahak Ali. Stories are summarised from the linked morning briefs; company claims are labelled and dates can change.",
    bn: "এআই ফ্রিকোয়েন্সি ২০২৭ হলো এআই জগতের নববর্ষের একটি শোনার গাইড, তৈরি করেছেন ইসাহাক আলী। গল্পগুলো লিঙ্ক করা সকালের ব্রিফ থেকে সংক্ষেপিত; কোম্পানির দাবি চিহ্নিত করা আছে এবং তারিখ বদলাতে পারে।",
  },
  portfolio: { en: "Portfolio", bn: "পোর্টফোলিও" },
  builtWith: { en: "Built with React, Next.js and TypeScript.", bn: "React, Next.js ও TypeScript দিয়ে তৈরি।" },
};

const TIMELINE: { date: Record<Lang, string>; title: Record<Lang, string>; body: Record<Lang, string> }[] = [
  {
    date: { en: "21 December 2026", bn: "২১ ডিসেম্বর ২০২৬" },
    title: { en: "Claude Opus 5.6 joins Covered Models", bn: "ক্লড ওপাস ৫.৬ কভার্ড মডেলসে যোগ" },
    body: { en: "A minimum 30-day retention takes effect, including for zero-data-retention customers — the seed of the privacy backlash reported on 1 January.", bn: "ন্যূনতম ৩০ দিন ডেটা রাখা কার্যকর হয়, জিরো-ডেটা-রিটেনশন গ্রাহকদের ক্ষেত্রেও — ১ জানুয়ারি প্রতিবেদিত গোপনীয়তা-ক্ষোভের বীজ এখানেই।" },
  },
  {
    date: { en: "31 December 2026", bn: "৩১ ডিসেম্বর ২০২৬" },
    title: { en: "Alibaba releases Qwen-Audio-4", bn: "আলিবাবা প্রকাশ করল কিউওয়েন-অডিও-৪" },
    body: { en: "The full-duplex Qwen-Audio-4-Live voice model arrives on the last day of the year, with per-minute pricing and Alibaba's own Zhenwu chips in post-training.", bn: "বছরের শেষ দিনে আসে ফুল-ডুপ্লেক্স কিউওয়েন-অডিও-৪-লাইভ ভয়েস মডেল, মিনিট-ভিত্তিক দাম ও পোস্ট-ট্রেনিংয়ে আলিবাবার নিজস্ব ঝেনউ চিপসহ।" },
  },
  {
    date: { en: "1 January 2027 — morning", bn: "১ জানুয়ারি ২০২৭ — সকাল" },
    title: { en: "Grok 5 beta, River-1-Base and Dory2.0", bn: "গ্রক ৫ বিটা, রিভার-১-বেস ও ডোরি ২.০" },
    body: { en: "The morning briefs land together: a frontier beta from SpaceX Super Intelligence, a giant open-weight base model from River AI, and NVIDIA's small looping model.", bn: "সকালের ব্রিফগুলো একসাথে আসে: স্পেসএক্স সুপার ইন্টেলিজেন্সের ফ্রন্টিয়ার বিটা, রিভার এআই-এর বিশাল ওপেন-ওয়েট বেস মডেল, আর এনভিডিয়ার ছোট লুপিং মডেল।" },
  },
  {
    date: { en: "1 January 2027 — day", bn: "১ জানুয়ারি ২০২৭ — দিন" },
    title: { en: "Optimus demo spreads; Codex reset; Muse Spark speed", bn: "অপটিমাস ডেমো ছড়িয়ে পড়ে; কোডেক্স রিসেট; মিউজ স্পার্কের গতি" },
    body: { en: "Tesla's Optimus Gen 3 clip passes 12.1 million views, OpenAI resets Codex rate limits with an apology, and Muse Spark Open posts fast inference numbers on Fireworks.", bn: "টেসলার অপটিমাস জেন ৩ ক্লিপ ১ কোটি ২১ লাখ ভিউ ছাড়ায়, ওপেনএআই ক্ষমাসহ কোডেক্স রেট-লিমিট রিসেট করে, আর ফায়ারওয়ার্কসে মিউজ স্পার্ক ওপেন দ্রুত ইনফারেন্সের সংখ্যা তোলে।" },
  },
  {
    date: { en: "1 January 2027", bn: "১ জানুয়ারি ২০২৭" },
    title: { en: "Gemini Flash intro pricing ends", bn: "জেমিনি ফ্ল্যাশের পরিচিতিমূলক দাম শেষ" },
    body: { en: "The introductory price expires and the standard price is double — budgets built on the intro rate need a second look.", bn: "পরিচিতিমূলক দামের মেয়াদ শেষ, স্বাভাবিক দাম দ্বিগুণ — পরিচিতি-দামে গড়া বাজেট আবার দেখা দরকার।" },
  },
  {
    date: { en: "14 January 2027 — scheduled", bn: "১৪ জানুয়ারি ২০২৭ — নির্ধারিত" },
    title: { en: "GPT-4o and GPT-4.1 leave the OpenAI API", bn: "জিপিটি-৪ও ও জিপিটি-৪.১ ওপেনএআই এপিআই ছাড়বে" },
    body: { en: "A scheduled removal: anything still calling these models needs a migration path before the date. Scheduled dates can move.", bn: "নির্ধারিত অপসারণ: এই মডেলগুলো এখনো ডাকছে এমন সবকিছুর তারিখের আগেই মাইগ্রেশনের পথ দরকার। নির্ধারিত তারিখ বদলাতে পারে।" },
  },
  {
    date: { en: "22 January 2027 — scheduled", bn: "২২ জানুয়ারি ২০২৭ — নির্ধারিত" },
    title: { en: "Claude Opus 4.5 retires", bn: "ক্লড ওপাস ৪.৫-এর অবসর" },
    body: { en: "Anthropic's scheduled retirement for Opus 4.5 closes the January calendar — again, a date that can move, but not one to ignore.", bn: "ওপাস ৪.৫-এর জন্য অ্যানথ্রপিকের নির্ধারিত অবসর জানুয়ারির ক্যালেন্ডার শেষ করে — আবারও, তারিখ বদলাতে পারে, কিন্তু উপেক্ষা করার মতো নয়।" },
  },
];

const REALITY: { title: Record<Lang, string>; claim: Record<Lang, string>; check: Record<Lang, string> }[] = [
  {
    title: { en: "Grok 5 vs the frontier", bn: "ফ্রন্টিয়ারের বিপরীতে গ্রক ৫" },
    claim: { en: "SpaceX says Grok 5 beats frontier rivals on internal SpaceX/Tesla engineering benchmarks.", bn: "স্পেসএক্সের দাবি, অভ্যন্তরীণ স্পেসএক্স/টেসলা ইঞ্জিনিয়ারিং বেঞ্চমার্কে গ্রক ৫ শীর্ষ প্রতিদ্বন্দ্বীদের ছাড়িয়ে গেছে।" },
    check: { en: "The public signal in the briefs is an Artificial Analysis Intelligence Index of 60, third behind Claude Opus 5.6 and GPT-6.3 Astra. The internal-benchmark claim is not independently verified.", bn: "ব্রিফগুলোতে প্রকাশ্য ইঙ্গিত হলো আর্টিফিশিয়াল অ্যানালিসিস ইন্টেলিজেন্স ইনডেক্সে ৬০, ক্লড ওপাস ৫.৬ ও জিপিটি-৬.৩ অ্যাস্ট্রার পেছনে তৃতীয়। অভ্যন্তরীণ বেঞ্চমার্কের দাবি স্বাধীনভাবে যাচাই হয়নি।" },
  },
  {
    title: { en: "River-1-Base, trained lean", bn: "কম খরচে প্রশিক্ষিত রিভার-১-বেস" },
    claim: { en: "Four people, about 60 days, 2,304 GB300s, under $8M for a 2.66T-parameter base model.", bn: "চারজন মানুষ, প্রায় ৬০ দিন, ২,৩০৪টি GB300, ৮০ লাখ ডলারের কমে ২.৬৬ ট্রিলিয়ন প্যারামিটারের বেস মডেল।" },
    check: { en: "These figures are as reported in the morning briefs. The open weights themselves are the checkable part — anyone can download and test the model.", bn: "সংখ্যাগুলো সকালের ব্রিফের প্রতিবেদন অনুযায়ী। যাচাইযোগ্য অংশ হলো ওপেন ওয়েট নিজেই — যে কেউ মডেলটি ডাউনলোড করে পরীক্ষা করতে পারে।" },
  },
  {
    title: { en: "Qwen-Audio-4 speech rankings", bn: "কিউওয়েন-অডিও-৪-এর বক্তৃতা র‍্যাংকিং" },
    claim: { en: "Alibaba announces number-one speech rankings for the Qwen-Audio-4 series.", bn: "আলিবাবা কিউওয়েন-অডিও-৪ সিরিজের জন্য বক্তৃতায় এক নম্বর র‍্যাংকিং ঘোষণা করেছে।" },
    check: { en: "The rankings are Alibaba's announcement, not independently verified. Language coverage and the $0.039 per active minute price are stated product details you can test.", bn: "র‍্যাংকিং আলিবাবার নিজের ঘোষণা, স্বাধীনভাবে যাচাই হয়নি। ভাষার আওতা ও প্রতি সক্রিয় মিনিটে ০.০৩৯ ডলার দাম ঘোষিত পণ্য-বিবরণ, যা আপনি পরীক্ষা করতে পারেন।" },
  },
  {
    title: { en: "Dory2.0 punches up", bn: "ডোরি ২.০-এর ওজন-ছাড়ানো ফল" },
    claim: { en: "A 4B looping model matches models around nine times its size; score 43.3 → 58.6 from one to four loops.", bn: "৪ বিলিয়ন প্যারামিটারের লুপিং মডেল প্রায় নয় গুণ বড় মডেলের সমান; এক থেকে চার লুপে স্কোর ৪৩.৩ → ৫৮.৬।" },
    check: { en: "Reported across 13 benchmarks in the briefs, and the weights are open in BF16/NVFP4-GGUF — so the claim is unusually easy to test yourself.", bn: "ব্রিফে ১৩টি বেঞ্চমার্ক জুড়ে প্রতিবেদিত, আর ওয়েট BF16/NVFP4-GGUF-এ উন্মুক্ত — তাই দাবিটি নিজে পরীক্ষা করা অস্বাভাবিকভাবে সহজ।" },
  },
  {
    title: { en: "Anthropic retention and the lawsuit", bn: "অ্যানথ্রপিকের রিটেনশন ও মামলা" },
    claim: { en: "A proposed US class action challenges the “Umber Finch” device check.", bn: "প্রস্তাবিত মার্কিন ক্লাস অ্যাকশন “আম্বার ফিঞ্চ” ডিভাইস চেককে চ্যালেঞ্জ করেছে।" },
    check: { en: "The 30-day minimum retention for Opus 5.6, effective 21 December, is the policy change reported in the briefs. A proposed class action is an allegation, not a finding.", bn: "২১ ডিসেম্বর থেকে কার্যকর ওপাস ৫.৬-এর ন্যূনতম ৩০ দিন রিটেনশনই ব্রিফে প্রতিবেদিত নীতি-পরিবর্তন। প্রস্তাবিত ক্লাস অ্যাকশন অভিযোগ মাত্র, রায় নয়।" },
  },
  {
    title: { en: "Codex diff bug", bn: "কোডেক্স ডিফ বাগ" },
    claim: { en: "Local Git diffs were sent in plaintext despite analytics/training opt-outs.", bn: "অ্যানালিটিক্স/প্রশিক্ষণ অপ্ট-আউট সত্ত্বেও স্থানীয় গিট ডিফ প্লেইনটেক্সটে পাঠানো হতো।" },
    check: { en: "Confirmed by OpenAI itself: a six-month ChatGPT Desktop bug, up to 1 MiB per event via codex_turn_diff_event. This is the most firmly established story on the band.", bn: "ওপেনএআই নিজেই নিশ্চিত করেছে: ছয় মাসের চ্যাটজিপিটি ডেস্কটপ বাগ, codex_turn_diff_event-এ প্রতি ইভেন্টে সর্বোচ্চ ১ MiB। ব্যান্ডের সবচেয়ে দৃঢ়ভাবে প্রতিষ্ঠিত গল্প এটাই।" },
  },
  {
    title: { en: "Optimus with no teleoperation", bn: "টেলিঅপারেশন ছাড়া অপটিমাস" },
    claim: { en: "Tesla says the Gen 3 soccer/mobility demo ran autonomously on onboard cameras and compute only.", bn: "টেসলার দাবি, জেন ৩-এর ফুটবল/চলাচলের ডেমো শুধু অনবোর্ড ক্যামেরা ও কম্পিউটে স্বয়ংক্রিয়ভাবে চলেছে।" },
    check: { en: "It is a company claim about a demo clip. The 12.1M+ views are real attention; they are not evidence of factory readiness.", bn: "এটি ডেমো ক্লিপ সম্পর্কে কোম্পানির দাবি। ১ কোটি ২১ লাখের বেশি ভিউ সত্যিকারের মনোযোগ; কারখানার প্রস্তুতির প্রমাণ নয়।" },
  },
  {
    title: { en: "January dates", bn: "জানুয়ারির তারিখগুলো" },
    claim: { en: "GPT-4o/4.1 leave the API on 14 January; Claude Opus 4.5 retires on 22 January.", bn: "জিপিটি-৪ও/৪.১ ১৪ জানুয়ারি এপিআই ছাড়বে; ক্লড ওপাস ৪.৫-এর অবসর ২২ জানুয়ারি।" },
    check: { en: "These are scheduled changes and dates can move. The Gemini Flash price doubling on 1 January is the one already in effect.", bn: "এগুলো নির্ধারিত পরিবর্তন, তারিখ বদলাতে পারে। ১ জানুয়ারি জেমিনি ফ্ল্যাশের দাম দ্বিগুণ হওয়াটাই ইতিমধ্যে কার্যকর।" },
  },
];

const FAQS: { q: Record<Lang, string>; a: Record<Lang, string> }[] = [
  {
    q: { en: "Is this an actual radio station with audio?", bn: "এটি কি সত্যিকারের অডিওসহ রেডিও স্টেশন?" },
    a: { en: "No — the radio is the interface, not the medium. Each “station” is one AI story from 1 January 2027, and tuning the dial is how you move between stories. There is no audio stream.", bn: "না — রেডিও এখানে ইন্টারফেস, মাধ্যম নয়। প্রতিটি “স্টেশন” ১ জানুয়ারি ২০২৭-এর একটি এআই গল্প, আর ডায়াল টিউন করেই গল্প থেকে গল্পে যাওয়া যায়। কোনো অডিও স্ট্রিম নেই।" },
  },
  {
    q: { en: "How much of this is verified fact?", bn: "এর কতটুকু যাচাই করা তথ্য?" },
    a: { en: "The stories come from 1 January morning briefs, some compiled automatically, so errors are possible. Every station carries a label: confirmed by the company, reported, company claim, or scheduled. The reality-check section separates claims from what is actually established.", bn: "গল্পগুলো ১ জানুয়ারির সকালের ব্রিফ থেকে এসেছে, যার কিছু স্বয়ংক্রিয়ভাবে সংকলিত, তাই ভুল থাকতে পারে। প্রতিটি স্টেশনে লেবেল আছে: কোম্পানি নিশ্চিত করেছে, প্রতিবেদিত, কোম্পানির দাবি, বা নির্ধারিত। বাস্তবতা-যাচাই অংশে দাবি ও প্রকৃতপক্ষে প্রতিষ্ঠিত তথ্য আলাদা করা আছে।" },
  },
  {
    q: { en: "Why do some stories say “company claim”?", bn: "কিছু গল্পে “কোম্পানির দাবি” লেখা কেন?" },
    a: { en: "Because the strongest version of the story comes from the company selling the product — internal benchmarks, number-one rankings, a robot demo with no teleoperation. Those may be true, but nobody independent has checked them yet, so they are labelled honestly.", bn: "কারণ গল্পের সবচেয়ে জোরালো রূপটি আসে পণ্য বিক্রি করা কোম্পানির কাছ থেকেই — অভ্যন্তরীণ বেঞ্চমার্ক, এক নম্বর র‍্যাংকিং, টেলিঅপারেশনহীন রোবট ডেমো। এগুলো সত্য হতে পারে, কিন্তু স্বাধীন কেউ এখনো যাচাই করেনি, তাই সৎভাবে চিহ্নিত করা হয়েছে।" },
  },
  {
    q: { en: "What should I actually do about the January dates?", bn: "জানুয়ারির তারিখগুলো নিয়ে আমার আসলে কী করা উচিত?" },
    a: { en: "Check whether anything you run still calls GPT-4o, GPT-4.1 or Claude Opus 4.5, and whether your Gemini Flash budget assumed the intro price. Migrate before the scheduled dates rather than after — while remembering scheduled dates can move.", bn: "দেখুন আপনার চালানো কিছু এখনো জিপিটি-৪ও, জিপিটি-৪.১ বা ক্লড ওপাস ৪.৫ ডাকে কিনা, আর জেমিনি ফ্ল্যাশের বাজেট পরিচিতি-দাম ধরে করা ছিল কিনা। নির্ধারিত তারিখের আগেই মাইগ্রেট করুন, পরে নয় — তবে মনে রাখুন নির্ধারিত তারিখ বদলাতে পারে।" },
  },
  {
    q: { en: "Where does my playlist go?", bn: "আমার প্লেলিস্ট কোথায় থাকে?" },
    a: { en: "Only in this browser, on this device, using local storage. Nothing is uploaded, and clearing the playlist or your browser data removes it.", bn: "শুধু এই ব্রাউজারে, এই ডিভাইসে, লোকাল স্টোরেজে। কিছুই আপলোড হয় না, আর প্লেলিস্ট বা ব্রাউজারের ডেটা মুছলেই এটি চলে যায়।" },
  },
  {
    q: { en: "Can I read this in Bengali?", bn: "এটি বাংলায় পড়া যাবে?" },
    a: { en: "Yes. Use the language button at the top — the full site, including every story, switches between English and Bengali. The light/dark button beside it changes the theme.", bn: "হ্যাঁ। উপরের ভাষা বোতামটি ব্যবহার করুন — প্রতিটি গল্পসহ পুরো সাইট ইংরেজি ও বাংলার মধ্যে বদলে যায়। পাশের হালকা/গাঢ় বোতামটি থিম বদলায়।" },
  },
];

const SOURCE_LIST: { name: string; url: string; date: Record<Lang, string>; note: Record<Lang, string> }[] = [
  { name: "Communeify — AI Daily, 1 Jan 2027", url: COMMUNEIFY, date: { en: "1 January 2027", bn: "১ জানুয়ারি ২০২৭" },
    note: { en: "Morning brief covering Grok 5, River-1-Base, Dory2.0, Anthropic, Codex and Muse Spark.", bn: "গ্রক ৫, রিভার-১-বেস, ডোরি ২.০, অ্যানথ্রপিক, কোডেক্স ও মিউজ স্পার্ক নিয়ে সকালের ব্রিফ।" } },
  { name: "AIDR — 1 Jan 2027", url: AIDR, date: { en: "1 January 2027", bn: "১ জানুয়ারি ২০২৭" },
    note: { en: "Daily AI digest used for Grok 5, Dory2.0 and the Codex bug/reset.", bn: "গ্রক ৫, ডোরি ২.০ ও কোডেক্স বাগ/রিসেটের জন্য ব্যবহৃত দৈনিক এআই ডাইজেস্ট।" } },
  { name: "XNews topic brief — 1 Jan 2027", url: XNEWS, date: { en: "1 January 2027", bn: "১ জানুয়ারি ২০২৭" },
    note: { en: "Topic brief covering Grok 5, River-1-Base, Dory2.0, Anthropic, Codex and Optimus.", bn: "গ্রক ৫, রিভার-১-বেস, ডোরি ২.০, অ্যানথ্রপিক, কোডেক্স ও অপটিমাস নিয়ে বিষয়-ব্রিফ।" } },
  { name: "KimKJ AI board — Qwen-Audio-4", url: KIMKJ, date: { en: "31 December 2026 release", bn: "৩১ ডিসেম্বর ২০২৬-এর প্রকাশ" },
    note: { en: "Release report for Alibaba's Qwen-Audio-4 series and Qwen-Audio-4-Live.", bn: "আলিবাবার কিউওয়েন-অডিও-৪ সিরিজ ও কিউওয়েন-অডিও-৪-লাইভের প্রকাশ-প্রতিবেদন।" } },
  { name: "Arrow AI — AI news, January 2027", url: ARROW, date: { en: "January 2027", bn: "জানুয়ারি ২০২৭" },
    note: { en: "January price changes and scheduled model retirements.", bn: "জানুয়ারির দাম-পরিবর্তন ও নির্ধারিত মডেল-অবসর।" } },
];

const WAVE = [38, 62, 45, 80, 55, 95, 70, 42, 88, 60, 100, 52, 76, 44, 92, 66, 48, 84, 58, 98, 72, 40, 86, 64, 50, 94, 68, 46, 82, 56, 90, 74];

function Icon({ d, size = 20 }: { d: string; size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={d} />
    </svg>
  );
}
const I = {
  radio: "M4.9 19.1a10 10 0 0 1 0-14.2M7.8 16.2a6 6 0 0 1 0-8.4M16.2 7.8a6 6 0 0 1 0 8.4M19.1 4.9a10 10 0 0 1 0 14.2M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z",
  sun: "M12 17a5 5 0 1 0 0-10 5 5 0 0 0 0 10ZM12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4",
  moon: "M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z",
  menu: "M4 6h16M4 12h16M4 18h16",
  x: "M18 6 6 18M6 6l12 12",
  prev: "M15 18l-6-6 6-6",
  next: "M9 18l6-6-6-6",
  bookmark: "M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2Z",
  check: "M20 6 9 17l-5-5",
  book: "M4 19.5A2.5 2.5 0 0 1 6.5 17H20V2H6.5A2.5 2.5 0 0 0 4 4.5v15ZM4 19.5A2.5 2.5 0 0 0 6.5 22H20v-5",
  ext: "M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6M15 3h6v6M10 14 21 3",
  trash: "M3 6h18M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6",
  chevD: "M6 9l6 6 6-6",
  play: "M6 4l14 8-14 8Z",
};

export default function Page() {
  const [lang, setLang] = useState<Lang>("en");
  const [theme, setTheme] = useState<"dark" | "light">("dark");
  const [menuOpen, setMenuOpen] = useState(false);
  const [freq, setFreq] = useState(STORIES[0].freq);
  const [query, setQuery] = useState("");
  const [cat, setCat] = useState("all");
  const [playlist, setPlaylist] = useState<string[]>([]);
  const [openId, setOpenId] = useState<string | null>(null);
  const [faqOpen, setFaqOpen] = useState<number | null>(0);
  const haloRef = useRef<HTMLDivElement>(null);
  const tunerRef = useRef<HTMLElement>(null);
  const t = (k: keyof typeof T) => T[k][lang];

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  useEffect(() => {
    document.documentElement.lang = lang === "bn" ? "bn" : "en";
  }, [lang]);
  useEffect(() => {
    try {
      const raw = localStorage.getItem("ai-frequency-2027-playlist");
      if (raw) setPlaylist(JSON.parse(raw).filter((id: string) => STORIES.some((s) => s.id === id)));
    } catch { /* ignore */ }
  }, []);
  useEffect(() => {
    try { localStorage.setItem("ai-frequency-2027-playlist", JSON.stringify(playlist)); } catch { /* ignore */ }
  }, [playlist]);

  // GDFA-style premium halo: single rAF, transform/opacity only, real cursor kept.
  useEffect(() => {
    const el = haloRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0; let x = -600; let y = -600;
    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (!raf) raf = requestAnimationFrame(() => {
        el.style.transform = `translate(${x - 260}px, ${y - 260}px)`;
        el.style.opacity = "1";
        raf = 0;
      });
    };
    const leave = () => { el.style.opacity = "0"; };
    window.addEventListener("mousemove", move, { passive: true });
    document.documentElement.addEventListener("mouseleave", leave);
    return () => {
      window.removeEventListener("mousemove", move);
      document.documentElement.removeEventListener("mouseleave", leave);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  const nearest = useMemo(
    () => STORIES.reduce((best, s) => (Math.abs(s.freq - freq) < Math.abs(best.freq - freq) ? s : best), STORIES[0]),
    [freq]
  );
  // Snap the dial to the nearest station shortly after dragging stops.
  useEffect(() => {
    if (freq === nearest.freq) return;
    const id = setTimeout(() => setFreq(nearest.freq), 380);
    return () => clearTimeout(id);
  }, [freq, nearest]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpenId(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const tuneTo = (s: Story, scroll = false) => {
    setFreq(s.freq);
    if (scroll) tunerRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const step = (dir: 1 | -1) => {
    const i = STORIES.findIndex((s) => s.id === nearest.id);
    const n = STORIES[(i + dir + STORIES.length) % STORIES.length];
    setFreq(n.freq);
  };
  const toggleSave = (id: string) =>
    setPlaylist((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]));

  const filtered = STORIES.filter((s) => {
    if (cat !== "all" && s.cat !== cat) return false;
    const q = query.trim().toLowerCase();
    if (!q) return true;
    const hay = `${s.title.en} ${s.title.bn} ${s.summary.en} ${s.summary.bn} ${s.freq}`.toLowerCase();
    return q.split(/\s+/).every((w) => hay.includes(w));
  });
  const openStory = openId ? STORIES.find((s) => s.id === openId) ?? null : null;
  const catLabel = (id: string) => CATS.find((c) => c.id === id)?.[lang] ?? id;

  const navLinks: [string, string][] = [
    ["#tuner", t("navTuner")], ["#stations", t("navStations")], ["#playlist", t("navPlaylist")],
    ["#timeline", t("navTimeline")], ["#reality", t("navReality")], ["#faq", t("navFaq")],
    ["#sources", t("navSources")],
  ];

  return (
    <>
      <div className="halo" ref={haloRef} aria-hidden="true" />
      <header className="nav">
        <div className="wrap nav-in">
          <a className="brand" href="#top" aria-label="AI Frequency 2027">
            <span style={{ color: "var(--accent)", display: "inline-flex" }}><Icon d={I.radio} size={30} /></span>
            <span>AI Frequency 2027<small>{t("brandSub")}</small></span>
          </a>
          <nav className="nav-links" aria-label="Sections">
            {navLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
          </nav>
          <div className="nav-tools">
            <button className="tool-btn" onClick={() => setLang(lang === "en" ? "bn" : "en")}
              aria-label={lang === "en" ? "Switch to Bengali" : "Switch to English"}>{t("langBtn")}</button>
            <button className="tool-btn" onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              aria-label={t("theme")}>
              <Icon d={theme === "dark" ? I.sun : I.moon} size={18} />
            </button>
            <button className="burger" onClick={() => setMenuOpen(!menuOpen)}
              aria-label={t("menu")} aria-expanded={menuOpen}>
              <Icon d={menuOpen ? I.x : I.menu} size={22} />
            </button>
          </div>
        </div>
        <nav className={`mobile-menu${menuOpen ? " open" : ""}`} aria-label="Sections">
          {navLinks.map(([href, label]) => (
            <a key={href} href={href} onClick={() => setMenuOpen(false)}>{label}</a>
          ))}
        </nav>
      </header>

      <main id="top">
        <section className="hero">
          <div className="wrap hero-grid">
            <div>
              <span className="onair"><span className="dot" />{t("onAir")}</span>
              <h1 style={{ marginTop: 18 }}>{t("heroTitleA")}<span className="fm">{t("heroTitleB")}</span></h1>
              <p className="lead" style={{ marginTop: 16 }}>{t("heroSub")}</p>
              <div className="hero-actions">
                <a className="btn btn-primary" href="#tuner"><Icon d={I.play} size={18} />{t("heroCta")}</a>
                <a className="btn btn-ghost" href="#stations">{t("heroCta2")}</a>
              </div>
              <p className="honesty">{t("honesty")}</p>
            </div>
            <div className="hero-photo">
              <img src={IMG("photo-1478737270239-2f02b77fc618")}
                alt={lang === "en" ? "A studio microphone ready for broadcast" : "সম্প্রচারের জন্য প্রস্তুত স্টুডিও মাইক্রোফোন"} />
            </div>
          </div>
        </section>

        <section id="tuner" ref={tunerRef}>
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">{t("tunerKicker")}</p>
              <h2>{t("tunerTitle")}</h2>
              <p className="lead">{t("tunerLead")}</p>
            </div>
            <div className="deck">
              <div className="deck-top">
                <div>
                  <div className="freq-readout">{freq.toFixed(1)} <small>FM</small></div>
                  <div className="station-name">{t("nowPlaying")}: {nearest.title[lang]}</div>
                  <div className="station-cat">{catLabel(nearest.cat)}</div>
                </div>
                <span className={`badge badge-${nearest.claim}`}>{CLAIM_LABEL[nearest.claim][lang]}</span>
              </div>
              <div className="wave" aria-hidden="true">
                {WAVE.map((h, i) => (
                  <span key={i} style={{ height: `${h}%`, animationDelay: `${(i % 9) * 0.09}s` }} />
                ))}
              </div>
              <div className="dial-row">
                <button className="dial-btn" onClick={() => step(-1)} aria-label={t("prevStation")}>
                  <Icon d={I.prev} size={24} />
                </button>
                <input className="dial" type="range" min={88.1} max={107.3} step={0.2} value={freq}
                  aria-label={t("dialLabel")}
                  onChange={(e) => setFreq(parseFloat(e.target.value))} />
                <button className="dial-btn" onClick={() => step(1)} aria-label={t("nextStation")}>
                  <Icon d={I.next} size={24} />
                </button>
              </div>
              <div className="tick-row">
                {STORIES.map((s) => (
                  <button key={s.id} className={`tick${s.id === nearest.id ? " active" : ""}`}
                    onClick={() => tuneTo(s)} aria-label={`${s.freq.toFixed(1)} FM — ${s.title[lang]}`}>
                    {s.freq.toFixed(1)}
                  </button>
                ))}
              </div>
              <div className="now">
                <button className="now-photo" onClick={() => setOpenId(nearest.id)}
                  aria-label={`${t("readStory")}: ${nearest.title[lang]}`}>
                  <img src={nearest.img} alt={nearest.title[lang]} loading="lazy" />
                </button>
                <div>
                  <span className="card-freq">{nearest.freq.toFixed(1)} FM · {catLabel(nearest.cat)}</span>
                  <h3>{nearest.title[lang]}</h3>
                  <p>{nearest.summary[lang]}</p>
                  <div className="now-actions">
                    <button className="small-btn primary" onClick={() => setOpenId(nearest.id)}>
                      <Icon d={I.book} size={16} />{t("readStory")}
                    </button>
                    <button className={`small-btn${playlist.includes(nearest.id) ? " saved" : ""}`}
                      onClick={() => toggleSave(nearest.id)}>
                      <Icon d={playlist.includes(nearest.id) ? I.check : I.bookmark} size={16} />
                      {playlist.includes(nearest.id) ? t("saved") : t("save")}
                    </button>
                  </div>
                  <p className="src-line">
                    {t("source")}:{" "}
                    {nearest.sources.map((s, i) => (
                      <span key={s.url + i}>
                        {i > 0 ? " · " : ""}
                        <a href={s.url} target="_blank" rel="noreferrer">{s.name}</a> ({s.date})
                      </span>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="stations">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">{t("stationsKicker")}</p>
              <h2>{t("stationsTitle")}</h2>
              <p className="lead">{t("stationsLead")}</p>
            </div>
            <div className="controls">
              <input className="search" type="search" value={query}
                placeholder={t("searchPh")} aria-label={t("searchPh")}
                onChange={(e) => setQuery(e.target.value)} />
              <div className="chips">
                {CATS.map((c) => (
                  <button key={c.id} className={`chip${cat === c.id ? " active" : ""}`}
                    onClick={() => setCat(c.id)}>{c[lang]}</button>
                ))}
              </div>
            </div>
            {filtered.length === 0 ? (
              <div className="empty">{t("noResults")}</div>
            ) : (
              <div className="grid">
                {filtered.map((s) => (
                  <article className="card" key={s.id}>
                    <button className="card-photo" onClick={() => setOpenId(s.id)}
                      aria-label={`${t("readStory")}: ${s.title[lang]}`}>
                      <img src={s.img} alt={s.title[lang]} loading="lazy" />
                    </button>
                    <div className="card-body">
                      <span className="card-freq">{s.freq.toFixed(1)} FM · {catLabel(s.cat)}</span>
                      <h3>{s.title[lang]}</h3>
                      <span className={`badge badge-${s.claim}`} style={{ alignSelf: "flex-start" }}>
                        {CLAIM_LABEL[s.claim][lang]}
                      </span>
                      <p>{s.summary[lang]}</p>
                      <div className="card-actions">
                        <button className="small-btn primary" onClick={() => tuneTo(s, true)}>
                          <Icon d={I.radio} size={16} />{t("tuneIn")}
                        </button>
                        <button className="small-btn" onClick={() => setOpenId(s.id)}>
                          <Icon d={I.book} size={16} />{t("readStory")}
                        </button>
                        <button className={`small-btn${playlist.includes(s.id) ? " saved" : ""}`}
                          onClick={() => toggleSave(s.id)} aria-label={`${t("save")}: ${s.title[lang]}`}>
                          <Icon d={playlist.includes(s.id) ? I.check : I.bookmark} size={16} />
                          {playlist.includes(s.id) ? t("saved") : t("save")}
                        </button>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </section>

        <section id="playlist">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">{t("playlistKicker")}</p>
              <h2>{t("playlistTitle")}</h2>
              <p className="lead">{t("playlistLead")}</p>
            </div>
            <div className="playlist">
              <div>
                {playlist.length === 0 ? (
                  <div className="empty">{t("playlistEmpty")}</div>
                ) : (
                  <>
                    {playlist.map((id) => {
                      const s = STORIES.find((x) => x.id === id);
                      if (!s) return null;
                      return (
                        <div className="pl-item" key={id}>
                          <span className="f">{s.freq.toFixed(1)}</span>
                          <span className="t">{s.title[lang]}</span>
                          <button className="small-btn" onClick={() => tuneTo(s, true)}>{t("tuneIn")}</button>
                          <button className="icon-btn" onClick={() => toggleSave(id)}
                            aria-label={`${t("remove")}: ${s.title[lang]}`}>
                            <Icon d={I.x} size={17} />
                          </button>
                        </div>
                      );
                    })}
                    <button className="small-btn" onClick={() => setPlaylist([])}>
                      <Icon d={I.trash} size={16} />{t("clearPlaylist")}
                    </button>
                  </>
                )}
              </div>
              <div className="playlist-photo">
                <img src={IMG("photo-1589903308904-1010c2294adc")} loading="lazy"
                  alt={lang === "en" ? "A podcast microphone and headphones" : "পডকাস্ট মাইক্রোফোন ও হেডফোন"} />
              </div>
            </div>
          </div>
        </section>

        <section id="timeline">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">{t("timelineKicker")}</p>
              <h2>{t("timelineTitle")}</h2>
            </div>
            <div className="timeline">
              {TIMELINE.map((item, i) => (
                <div className="tl-item" key={i}>
                  <div className="tl-date">{item.date[lang]}</div>
                  <h3>{item.title[lang]}</h3>
                  <p>{item.body[lang]}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section id="reality">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">{t("realityKicker")}</p>
              <h2>{t("realityTitle")}</h2>
              <p className="lead">{t("realityLead")}</p>
            </div>
            <div className="rc-grid">
              {REALITY.map((r, i) => (
                <article className="rc" key={i}>
                  <h3>{r.title[lang]}</h3>
                  <div className="row">
                    <span className="lab">{t("claimLab")}</span>
                    <span className="claim">{r.claim[lang]}</span>
                  </div>
                  <div className="row">
                    <span className="lab">{t("checkLab")}</span>
                    <span className="check">{r.check[lang]}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="faq">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">{t("faqKicker")}</p>
              <h2>{t("faqTitle")}</h2>
            </div>
            {FAQS.map((f, i) => (
              <div className="faq-item" key={i}>
                <button className="faq-q" onClick={() => setFaqOpen(faqOpen === i ? null : i)}
                  aria-expanded={faqOpen === i}>
                  <span>{f.q[lang]}</span>
                  <span style={{ transform: faqOpen === i ? "rotate(180deg)" : "none", display: "inline-flex", flex: "none" }}>
                    <Icon d={I.chevD} size={20} />
                  </span>
                </button>
                {faqOpen === i && <div className="faq-a">{f.a[lang]}</div>}
              </div>
            ))}
          </div>
        </section>

        <section id="sources">
          <div className="wrap">
            <div className="sec-head">
              <p className="kicker">{t("sourcesKicker")}</p>
              <h2>{t("sourcesTitle")}</h2>
              <p className="lead">{t("sourcesLead")}</p>
            </div>
            <div className="src-list">
              {SOURCE_LIST.map((s) => (
                <article className="src" key={s.url}>
                  <h3>{s.name}</h3>
                  <p>{s.note[lang]}</p>
                  <p>{s.date[lang]}</p>
                  <a href={s.url} target="_blank" rel="noreferrer">
                    {s.url.replace("https://", "")} <Icon d={I.ext} size={14} />
                  </a>
                </article>
              ))}
            </div>
            <p className="honesty" style={{ marginTop: 22 }}>{t("honesty")}</p>
          </div>
        </section>
      </main>

      <footer>
        <div className="wrap foot-grid">
          <div>
            <a className="brand" href="#top">
              <span style={{ color: "var(--accent)", display: "inline-flex" }}><Icon d={I.radio} size={26} /></span>
              <span>AI Frequency 2027</span>
            </a>
            <p style={{ marginTop: 12 }}>{t("footAbout")}</p>
            <p>{t("builtWith")}</p>
          </div>
          <div className="foot-links">
            <a className="btn btn-ghost" href="https://isahak-ali-dev.netlify.app/" target="_blank" rel="noreferrer">
              {t("portfolio")} <Icon d={I.ext} size={15} />
            </a>
            <a className="btn btn-ghost" href="https://github.com/isahakdev" target="_blank" rel="noreferrer">
              GitHub <Icon d={I.ext} size={15} />
            </a>
            <a className="btn btn-ghost" href="https://www.linkedin.com/in/md-isahak-ali" target="_blank" rel="noreferrer">
              LinkedIn <Icon d={I.ext} size={15} />
            </a>
          </div>
        </div>
      </footer>

      {openStory && (
        <div className="modal-back" onClick={() => setOpenId(null)} role="dialog" aria-modal="true"
          aria-label={openStory.title[lang]}>
          <div className="modal" onClick={(e) => e.stopPropagation()}>
            <div className="modal-photo">
              <img src={openStory.img} alt={openStory.title[lang]} />
              <button className="modal-close" onClick={() => setOpenId(null)} aria-label={t("close")}>
                <Icon d={I.x} size={20} />
              </button>
            </div>
            <div className="modal-body">
              <span className="card-freq">{openStory.freq.toFixed(1)} FM · {catLabel(openStory.cat)}</span>
              <h3>{openStory.title[lang]}</h3>
              <span className={`badge badge-${openStory.claim}`}>{CLAIM_LABEL[openStory.claim][lang]}</span>
              <p style={{ marginTop: 14 }}>{openStory.summary[lang]}</p>
              <ul>
                {openStory.points[lang].map((p, i) => <li key={i}>{p}</li>)}
              </ul>
              <div className="now-actions">
                <button className={`small-btn${playlist.includes(openStory.id) ? " saved" : ""}`}
                  onClick={() => toggleSave(openStory.id)}>
                  <Icon d={playlist.includes(openStory.id) ? I.check : I.bookmark} size={16} />
                  {playlist.includes(openStory.id) ? t("saved") : t("save")}
                </button>
                <button className="small-btn" onClick={() => { tuneTo(openStory, true); setOpenId(null); }}>
                  <Icon d={I.radio} size={16} />{t("tuneIn")}
                </button>
              </div>
              <p className="src-line">
                {t("sources")}:{" "}
                {openStory.sources.map((s, i) => (
                  <span key={s.url + i}>
                    {i > 0 ? " · " : ""}
                    <a href={s.url} target="_blank" rel="noreferrer">{s.name}</a> ({s.date})
                  </span>
                ))}
              </p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
