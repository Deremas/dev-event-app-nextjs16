export type EventItem = {
  image: string;
  title: string;
  slug: string;
  location: string;
  date: string;
  time: string;
};

export const events: EventItem[] = [
  {
    image: "/images/event1.png",
    title: "Next.js Conf 2026",
    slug: "nextjs-conf-2026",
    location: "San Francisco, CA (Hybrid)",
    date: "Mar 10–11, 2026",
    time: "09:00 AM PST",
  },
  {
    image: "/images/event2.png",
    title: "React Summit Amsterdam",
    slug: "react-summit-amsterdam-2026",
    location: "Amsterdam, Netherlands",
    date: "Feb 4–6, 2026",
    time: "09:30 CET",
  },
  {
    image: "/images/event3.png",
    title: "JSConf EU 2026",
    slug: "jsconf-eu-2026",
    location: "Berlin, Germany",
    date: "Jun 15–17, 2026",
    time: "10:00 CET",
  },
  {
    image: "/images/event4.png",
    title: "Google I/O 2026",
    slug: "google-io-2026",
    location: "Mountain View, CA (Hybrid)",
    date: "May 20–22, 2026",
    time: "10:00 AM PDT",
  },
  {
    image: "/images/event5.png",
    title: "HackFest Global 2026",
    slug: "hackfest-global-2026",
    location: "Virtual",
    date: "Jan 24–26, 2026",
    time: "12:00 PM UTC",
  },
  {
    image: "/images/event6.png",
    title: "DevOpsDays London 2026",
    slug: "devopsdays-london-2026",
    location: "London, UK",
    date: "Apr 21–22, 2026",
    time: "09:00 AM BST",
  },
  {
    image: "/images/event-full.png",
    title: "PyCon US 2026",
    slug: "pycon-us-2026",
    location: "Salt Lake City, UT",
    date: "Apr 8–15, 2026",
    time: "09:00 AM MT",
  },
];
