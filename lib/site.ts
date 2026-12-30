import type { IconName } from "@/components/Icon";

export const SITE_URL = "https://rat-browser-web.vercel.app";
export const SUPPORT_EMAIL = "siddharthgauri.apps@outlook.com";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.ratbrowserapp";

export const APP_NAME = "Rat Browser";
export const COPYRIGHT_YEAR = 2026;
export const PRIVACY_EFFECTIVE_DATE = "December 30, 2026";
export const DEVELOPER_NAME = "Siddharth Gauri";
export const MORE_APPS_URL =
  "https://play.google.com/store/apps/developer?id=Siddharth+Gauri";
export const SOCIAL_LINKS = [
  { name: "Portfolio", url: "https://sidd-jain-portfolio.vercel.app/" },
  { name: "LinkedIn", url: "https://www.linkedin.com/in/infosiddjain/" },
  { name: "X", url: "https://x.com/infosiddjain" },
  { name: "Instagram", url: "https://www.instagram.com/infosiddjain/" },
  { name: "Facebook", url: "https://www.facebook.com/infosiddjain" },
  { name: "GitHub", url: "https://github.com/infosiddjain" },
];
export const CONTACT_FORM_PROVIDER = "Hub Form";

export const NAV = [
  { href: "/#features", label: "Features", hideOnSmall: true },
  { href: "/privacy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
];

export const FEATURES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "check",
    title: "Downloads that land where you expect",
    body: "Download any file. Photos and videos go straight to your gallery, everything else to your phone's Downloads folder.",
  },
  {
    icon: "incognito",
    title: "Private tabs",
    body: "Pages in private tabs are never saved to your history, and their cache and form data aren't kept.",
  },
  {
    icon: "tabs",
    title: "Tabs made simple",
    body: "Keep as many pages open as you like, with normal and private tabs kept apart in a clean overview.",
  },
  {
    icon: "search",
    title: "One bar for everything",
    body: "Type a question or a web address. Search with Google, DuckDuckGo, Bing or Brave Search.",
  },
  {
    icon: "palette",
    title: "Make it yours",
    body: "Light, dark and gradient themes, wallpapers including your own photo, and the address bar at the top or bottom.",
  },
  {
    icon: "check",
    title: "Your daily round",
    body: "Put the sites you check every day on one card and tick them off with a tap each. Save pages to read later, and get one optional reminder a day.",
  },
  {
    icon: "headphones",
    title: "Keep listening",
    body: "Audio can keep playing when you switch apps or lock your screen, with play and pause in your notifications.",
  },
];

export const SCREENSHOTS = [
  { src: "/screens/8-themed.jpg", alt: "Start page with a dark theme and wallpaper", caption: "Themes & wallpapers" },
  { src: "/screens/6-private.jpg", alt: "A private tab", caption: "Private tabs" },
  { src: "/screens/5-tabs.jpg", alt: "Tab overview", caption: "Tab overview" },
  { src: "/screens/7-appearance.jpg", alt: "Appearance settings", caption: "Your style" },
];

// The app's "Privacy policy" link opens this page, so this is the single
// source of truth for the policy. Keep it in step with what the app does.
export const PRIVACY_SECTIONS: { id: string; title: string; body: string[] }[] = [
  {
    id: "who",
    title: "Who we are",
    body: [
      `${APP_NAME} is an Android web browser made by an independent developer, ${DEVELOPER_NAME} ("we", "us"). This policy explains what happens to your information when you use the ${APP_NAME} app and this website. If you have questions, contact us at ${SUPPORT_EMAIL}.`,
    ],
  },
  {
    id: "collect",
    title: "Information we collect",
    body: [
      `The ${APP_NAME} app does not collect personal information and does not send your data to us. There are no accounts or sign-ins, and the app contains no analytics, advertising or crash-reporting SDKs. The only Google component we add is the Google Play rating card (see \"Rating the app\" below).`,
      "We never see the websites you visit, what you search for, your downloads or your settings.",
      "The only time we receive information from you is when you choose to contact us (see \"Contacting us\" below).",
    ],
  },
  {
    id: "device",
    title: "Information stored on your device",
    body: [
      "To work, the app saves some things on your phone only: your settings, theme, start page shortcuts, browsing history, list of downloads, daily round (the sites you picked and the days you finished it), pages you saved to read later, and a count of how often the app was opened, which is used only to decide when to show the rating card. If you pick your own wallpaper, a copy of that one photo is kept inside the app. None of this leaves your device.",
      "You can turn browsing history off or delete single pages. Settings > Data > Clear browsing data closes all tabs and removes history, cookies, site data and cached pages. Shortcuts, your daily round, saved pages and downloads are removed one by one in the app. Uninstalling the app deletes everything it stored; files saved to your gallery or Downloads folder stay on your phone.",
      "Websites you visit may store cookies, cached files and site data on your device, as in any browser. Clearing browsing data removes them.",
      "To show icons on the start page and in the tab overview, the app requests each site's icon from that site itself. It does not do this for private tabs.",
    ],
  },
  {
    id: "downloads",
    title: "Downloads and your files",
    body: [
      "When you download a file, it is saved on your phone so you can find it in other apps: photos and videos go to your gallery (in a \"Rat Browser\" album), audio goes to your Music folder and other files go to your Downloads folder. Files are downloaded directly from the website to your device and are never sent to us.",
      "When you choose a wallpaper, the system photo picker lets you select a single photo. The app can only see the photo you pick, not the rest of your gallery.",
    ],
  },
  {
    id: "private-tabs",
    title: "Private tabs",
    body: [
      "Pages you open in private tabs are not added to your history. When you close the last private tab, their cookies and site data are removed (if the app is closed first, this happens the next time you open it). Android shares cookies between all tabs, so this also signs you out of websites in your normal tabs. Files you download and pages or shortcuts you save from a private tab are kept. Private tabs do not hide your activity from the websites you visit, your employer or school network, or your internet provider.",
    ],
  },
  {
    id: "background-audio",
    title: "Background audio and notifications",
    body: [
      "If you allow background play, audio from a web page can keep playing when you leave the app. While it plays, the app shows a notification with play and pause controls and the title of what is playing (\"Private tab\" for private tabs). The notification is removed when playback stops. This information stays on your device.",
    ],
  },
  {
    id: "reminder",
    title: "Daily reminder",
    body: [
      "The daily reminder is off until you turn it on. It is created on your phone at the time you choose and may name sites in your daily round or the title of a page you saved. On a locked screen, phones set to hide sensitive notifications show only \"Daily reminder\". There is no push service, and nothing about it is sent to us. You can turn it off in the app or in your phone's settings.",
    ],
  },
  {
    id: "rating",
    title: "Rating the app",
    body: [
      "From time to time the app may ask Google Play to show its own rating card. The card is provided and handled by Google Play under Google's privacy policy. Google Play does not tell the app whether you saw the card or rated. Reviews you post on Google Play are public.",
    ],
  },
  {
    id: "websites",
    title: "Websites, search engines and third parties",
    body: [
      "When you visit a website or run a search, your request (including your IP address and device type, as with any browser) goes directly to that website or to the search engine you chose: Google, DuckDuckGo, Bing or Brave Search. Those services handle your information under their own privacy policies, which we do not control.",
      `Web pages are shown using Android System WebView, a component of your device provided by Google. ${APP_NAME} does not add any tracking to the pages you visit.`,
    ],
  },
  {
    id: "contact-form",
    title: "Contacting us",
    body: [
      `If you contact us through the form on this website, we receive the topic, your name (optional), your email address and your message. The form is delivered to us by ${CONTACT_FORM_PROVIDER}, a form-processing service that handles it only on our behalf. If you email us, we receive your email address and your message.`,
      "We use this information only to reply to you and to fix the problem you reported. We keep it for up to 12 months, then delete it, or sooner if you ask.",
    ],
  },
  {
    id: "this-website",
    title: "This website",
    body: [
      "This website is hosted on Vercel. Like most web hosts, Vercel may briefly process technical information such as your IP address and browser type to deliver the site and protect it from abuse. The website does not use advertising or analytics cookies.",
    ],
  },
  {
    id: "permissions",
    title: "App permissions",
    body: [
      "Internet access: to load web pages and download files.",
      "Notifications (Android 13 and later, you can say no): to show play and pause controls while audio plays in the background, and the daily reminder if you turn it on.",
      "Run at startup: so the daily reminder still works after your phone restarts. The app does not open by itself.",
      "Foreground service and keep awake: so audio keeps playing when the screen is off.",
      "Storage (Android 9 and older only, you can say no): to save your downloads to the gallery and Downloads folder. Newer versions of Android don't need this permission.",
      `${APP_NAME} does not request access to your contacts, location, camera, microphone, phone or SMS.`,
    ],
  },
  {
    id: "sharing",
    title: "Sharing and selling",
    body: [
      "We do not sell, rent or share your personal information with anyone, and we do not use it for advertising. We would only disclose information we hold if required by law.",
    ],
  },
  {
    id: "security",
    title: "Security",
    body: [
      "Information on your device is stored in the app's private storage, which other apps cannot read. Messages sent through our contact form are encrypted in transit (HTTPS). No method of storage or transmission is completely secure, but we keep the information we hold to the minimum.",
    ],
  },
  {
    id: "your-rights",
    title: "Your choices and rights",
    body: [
      "You control the data in the app: clear history and browsing data in Settings at any time, or uninstall the app to delete everything it stored.",
      `Depending on where you live (for example the EU/UK under the GDPR, California under the CCPA, or India under the DPDP Act), you may have the right to access, correct or delete personal information we hold about you, or to object to how we use it. Email ${SUPPORT_EMAIL} and we will reply within 30 days. Since the app collects nothing, this normally applies only to messages you have sent us.`,
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      `${APP_NAME} is a general-audience browser and is not directed at children under 13. We do not knowingly collect personal information from children. If you believe a child has sent us personal information, contact us and we will delete it.`,
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "If we change this policy, we will post the new version on this page and update the effective date at the top. If a change affects how we handle your information in a significant way, we will also let you know in the app.",
    ],
  },
];

export const PRIVACY_TOC = [
  { id: "collect", label: "What we collect" },
  { id: "device", label: "On your device" },
  { id: "downloads", label: "Downloads" },
  { id: "reminder", label: "Reminder" },
  { id: "websites", label: "Third parties" },
  { id: "contact-form", label: "Contacting us" },
  { id: "permissions", label: "Permissions" },
  { id: "your-rights", label: "Your rights" },
  { id: "contact", label: "Contact" },
];
