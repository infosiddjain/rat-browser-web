import type { IconName } from "@/components/Icon";

// Change these before going live.
export const SITE_URL = "https://ratbrowser.app"; // your website address
export const SUPPORT_EMAIL = "support@ratbrowser.app";
export const PLAY_STORE_URL =
  "https://play.google.com/store/apps/details?id=com.ratbrowserapp";

export const APP_NAME = "Rat Browser";
export const COPYRIGHT_YEAR = 2026;
export const PRIVACY_EFFECTIVE_DATE = "October 30, 2026";

export const NAV = [
  { href: "/#features", label: "Features", hideOnSmall: true },
  { href: "/privacy", label: "Privacy" },
  { href: "/contact", label: "Contact" },
];

export const FEATURES: { icon: IconName; title: string; body: string }[] = [
  {
    icon: "shield",
    title: "Built-in ad blocker",
    body: "Blocks common ads and trackers so pages are cleaner and lighter. See the count per page and switch it off for any site.",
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

// Same text as the in-app policy (RatBrowserApp/src/screens/PrivacyScreen.tsx).
// Keep the two in sync.
export const PRIVACY_SECTIONS: { id: string; title: string; body: string[] }[] = [
  {
    id: "device",
    title: "What stays on your device",
    body: [
      "Your settings, shortcuts, theme and wallpaper are saved only on your device. If you choose your own wallpaper, a copy of that photo is kept inside the app.",
      "Your browsing history is saved only on your device. You can turn it off, delete single pages, or clear it all in Settings.",
      "Files you download are stored inside the app until you delete them or save them to your device.",
      "Websites you visit may store cookies and cached files on your device, like in any browser. You can remove them in Settings > Clear browsing data.",
    ],
  },
  {
    id: "private-tabs",
    title: "Private tabs",
    body: [
      "Pages you open in private tabs are not added to your history, and their cache and form data aren't kept. Private tabs don't hide your activity from the websites you visit or your internet provider.",
    ],
  },
  {
    id: "ad-blocker",
    title: "Ad blocker",
    body: [
      "The ad blocker runs entirely on your device. It checks the addresses a page tries to load against a built-in list and blocks known ad and tracking services. It does not send the pages you visit anywhere.",
    ],
  },
  {
    id: "background-audio",
    title: "Background audio",
    body: [
      "When audio keeps playing in the background, the app shows a notification with play and pause controls. It shows the title of what is playing and is removed when you stop playback.",
    ],
  },
  {
    id: "websites",
    title: "Websites and search engines",
    body: [
      "When you visit a website or run a search, your request goes directly to that website or search engine. They may collect information under their own privacy policies, which we don't control.",
    ],
  },
  {
    id: "permissions",
    title: "Permissions",
    body: [
      `${APP_NAME} uses internet access to load web pages. It does not ask for your contacts, location, camera or microphone unless a website requests them and you allow it.`,
    ],
  },
  {
    id: "children",
    title: "Children",
    body: [
      `${APP_NAME} is not directed at children under 13 and does not knowingly collect information from them.`,
    ],
  },
  {
    id: "changes",
    title: "Changes to this policy",
    body: [
      "If we change this policy, we will update the date at the top of this page. Significant changes will be shown in the app.",
    ],
  },
];

export const PRIVACY_TOC = [
  { id: "device", label: "On your device" },
  { id: "private-tabs", label: "Private tabs" },
  { id: "ad-blocker", label: "Ad blocker" },
  { id: "websites", label: "Websites" },
  { id: "permissions", label: "Permissions" },
  { id: "contact", label: "Contact" },
];
