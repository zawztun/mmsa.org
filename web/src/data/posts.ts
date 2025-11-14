export type Locale = "en" | "my";

export type Post = {
  slug: string;
  title: string;
  summary: string;
  content: string;
  date: string;
};

const postsEn: Post[] = [
  {
    slug: "cultural-festival-preview",
    title: "Cultural Festival Preview",
    summary: "A look at performances and exhibits from MMSA's upcoming festival.",
    content:
      "Join us for a celebration of Myanmar's multiethnic heritage with music, dance, and food.",
    date: "2025-11-01",
  },
  {
    slug: "community-outreach-update",
    title: "Community Outreach Update",
    summary: "Highlights from recent outreach activities and future plans.",
    content:
      "Our volunteers engaged with local communities to promote cultural understanding and support.",
    date: "2025-10-20",
  },
];

const postsMy: Post[] = [
  {
    slug: "ယဉ်ကျေးမှု-ပွဲတော်-အစမ်းကြို",
    title: "ယဉ်ကျေးမှု ပွဲတော် အစမ်းကြို",
    summary: "လာမည့် ပွဲတော်မှ ဖျော်ဖြေမှုများ နှင့် ပြပွဲများ အစိတ်အပိုင်းများ။",
    content:
      "မြန်မာနိုင်ငံ၏ မျိုးစုံမျိုးစား ယဉ်ကျေးမှုကို ဂီတ၊ နೃತ্য နှင့် မုန့်ဟင်းတို့ဖြင့် တစ်နေရာတည်းတွင်အံ့မခန်း ကျင်းပမည်။",
    date: "2025-11-01",
  },
  {
    slug: "အဖွဲ့အစည်း-အရပ္သား-လှုပ်ရှားမှု",
    title: "အဖွဲ့အစည်း အရပ်သား လှုပ်ရှားမှု",
    summary: "လတ်တလော လှုပ်ရှားမှုများမှ အထင်ကြီးချက်များ နှင့် ရည်မှန်းချက်များ။",
    content:
      "သဘောတူညီမှုနှင့် ယဉ်ကျေးမှုနားလည်မှုကို တိုးတက်စေရန် ရွာတိုင်းပြည်တစ်ဝန်းတွင် မွေ့လျော်မှုများ ပြုလုပ်ခဲ့ပါသည်။",
    date: "2025-10-20",
  },
];

export function getPosts(locale: Locale): Post[] {
  return locale === "my" ? postsMy : postsEn;
}

export function getPost(locale: Locale, slug: string): Post | undefined {
  const list = getPosts(locale);
  return list.find((p) => p.slug === slug);
}

export function getLatest(locale: Locale, count = 2): Post[] {
  return getPosts(locale)
    .slice()
    .sort((a, b) => (a.date < b.date ? 1 : -1))
    .slice(0, count);
}