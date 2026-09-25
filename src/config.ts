export const SITE = {
  website: "https://dossiewu.github.io/", // replace this with your deployed domain
  author: "Xunhui Wu",
  profile: "www.linkedin.com/in/dossiewu/",
  desc: "Neuroscience Ph.D. candidate developing in vivo optical and computational methods to study neural circuit dynamics, pharmacology, and behavior.",
  title: "<Xunhui Wu />",
  ogImage: "astropaper-og.jpg",
  lightAndDarkMode: false,
  postPerIndex: 4,
  postPerPage: 4,
  scheduledPostMargin: 15 * 60 * 1000, // 15 minutes
  showArchives: true,
  showBackButton: true, // show back button in post detail
  editPost: {
    enabled: true,
    text: "Edit page",
    url: "https://github.com/dossiewu/dossiewu.github.io/edit/main/",
  },
  dynamicOgImage: true,
  dir: "ltr", // "rtl" | "auto"
  lang: "en", // html lang code. Set this empty and default will be "en"
  timezone: "America/Chicago", // Default global timezone (IANA format) https://en.wikipedia.org/wiki/List_of_tz_database_time_zones
} as const;
