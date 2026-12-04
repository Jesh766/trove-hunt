import { CategorySlug } from "@/types/product";

export interface GuideArticle {
  slug: string;
  title: string;
  eyebrow: string;
  category: CategorySlug;
  readingTime: string;
  summary: string;
  sections: {
    heading: string;
    body: string;
  }[];
  takeaways: string[];
}

export const GUIDES: GuideArticle[] = [
  {
    slug: "how-to-choose-a-monitor-light-bar",
    title: "How to Choose a Monitor Light Bar for Eye Comfort",
    eyebrow: "Desk Setup Guide",
    category: "desk-setup",
    readingTime: "4 min read",
    summary:
      "What asymmetric optics, colour temperature ranges, and bezel clamps actually do—and how to tell if a monitor light bar fits your display.",
    sections: [
      {
        heading: "Why Asymmetric Optics Matter",
        body: "Unlike standard desk lamps that flood light in all directions, a dedicated monitor light bar uses angled optics to project light downward onto your keyboard and desk surface while keeping direct glare off the monitor panel.",
      },
      {
        heading: "Check Your Monitor Bezel First",
        body: "Most monitor light bars rely on a weighted counterweight clip. If you use an ultra-thin frameless display or a heavily curved screen, check the clamp clearance and whether a top-mounted webcam sits in the middle.",
      },
      {
        heading: "Colour Temperature and Power",
        body: "Look for stepless dimming and colour temperature adjustment between warm evening tones (around 2700K–3000K) and neutral daylight (around 5000K–6500K). USB-powered bars can draw power from a monitor hub or wall adapter.",
      },
    ],
    takeaways: [
      "Prioritize asymmetric beam optics to avoid screen reflections.",
      "Measure your monitor bezel thickness and webcam placement before ordering.",
      "Stepless brightness and colour temperature controls make evening work more comfortable.",
    ],
  },
  {
    slug: "ergonomic-laptop-stand-wfh-guide",
    title: "Ergonomic Laptop Stand & Desk Height Guide for WFH",
    eyebrow: "Workspace Ergonomics",
    category: "desk-setup",
    readingTime: "4 min read",
    summary:
      "Elevating your laptop screen reduces neck strain—but only when paired with the right external keyboard and viewing angle.",
    sections: [
      {
        heading: "Eye-Level Screen Alignment",
        body: "When a laptop sits flat on a desk, you naturally hunch downward. Raising the top third of the display closer to eye level helps keep your neck neutral during long workdays.",
      },
      {
        heading: "Fixed vs. 360-Degree Rotating Risers",
        body: "Compact 6-angle folding risers are light enough for backpacks and cafés, while heavier rotating stands make it easy to turn your screen during desk-side discussions.",
      },
      {
        heading: "Do Not Skip an External Keyboard",
        body: "Typing on an elevated laptop keyboard strains your wrists. Always pair a laptop stand with an external Bluetooth or wired keyboard and mouse.",
      },
    ],
    takeaways: [
      "Aim to align the top edge of your screen near eye height.",
      "Open-frame aluminum stands help passive airflow under the laptop chassis.",
      "Pair any raised stand with an external keyboard and mouse.",
    ],
  },
  {
    slug: "usb-c-power-delivery-explained",
    title: "USB-C Power Delivery Explained: 20W vs Higher-Wattage Chargers",
    eyebrow: "Charging Basics",
    category: "tech-accessories",
    readingTime: "5 min read",
    summary:
      "Understanding USB-C PD wattage, cable ratings, and when a compact 20W adapter is enough versus when you need more headroom.",
    sections: [
      {
        heading: "What 20W Power Delivery Covers",
        body: "A compact 20W USB-C PD adapter is well suited for modern smartphones, earbuds, and e-readers, offering noticeably faster top-ups than legacy 5W–10W bricks in a pocket-sized form factor.",
      },
      {
        heading: "Check Your Cable Connector Type",
        body: "Fast Power Delivery speeds require a USB-C to USB-C cable for PD negotiation, whereas USB-A to USB-C cables are typically used for standard 3A charging on older wall bricks and power banks.",
      },
      {
        heading: "Power Banks With Built-In Cables",
        body: "For daily commutes, high-capacity 20000mAh power banks with integrated Type-C cables reduce the chance of leaving a charging cord behind.",
      },
    ],
    takeaways: [
      "Match your wall adapter wattage to your primary device (20W for phones, higher for laptops).",
      "Keep a spare USB-C cable rated for the connector type your adapter uses.",
      "Built-in power bank cables simplify everyday carry.",
    ],
  },
  {
    slug: "manual-vs-electric-milk-frothers",
    title: "Choosing a Handheld Milk Frother for Home Coffee & Matcha",
    eyebrow: "Home & Kitchen",
    category: "home-kitchen",
    readingTime: "3 min read",
    summary:
      "How rechargeable 3-speed handheld frothers compare with battery-powered whisks for daily lattes, cold coffee, and matcha.",
    sections: [
      {
        heading: "USB Rechargeable vs. AA Batteries",
        body: "Disposable AA batteries lose torque as they drain, leading to weak foam. USB-rechargeable handheld frothers maintain steadier motor speed and avoid recurring battery swaps.",
      },
      {
        heading: "Multi-Speed Control",
        body: "Lower speeds gently blend matcha or protein powder without splashing, while higher speeds incorporate air quickly into warm milk for microfoam.",
      },
      {
        heading: "Care and Cleaning",
        body: "Look for detachable stainless steel whisks that rinse clean in warm water. Avoid submerging the motorised handle housing.",
      },
    ],
    takeaways: [
      "USB-rechargeable motors deliver steadier torque than disposable-cell frothers.",
      "Detachable 304 stainless steel whisks are easiest to keep hygienic.",
      "Use a tall mug to prevent splashes at high speed.",
    ],
  },
  {
    slug: "travel-electric-kettle-buying-guide",
    title: "Portable Travel Kettles vs. Standard 1.5L Electric Kettles",
    eyebrow: "Kitchen & Travel",
    category: "viral-products",
    readingTime: "4 min read",
    summary:
      "Deciding between a compact 500ml cool-touch travel kettle and a full-size 1.5L stainless steel kitchen kettle.",
    sections: [
      {
        heading: "When a 500ml Travel Kettle Makes Sense",
        body: "If you travel frequently or live in a hostel or studio room, a tumbler-sized 500ml kettle packs easily into luggage and boils enough water for one or two cups of tea or coffee.",
      },
      {
        heading: "When to Choose a 1.5L Kitchen Kettle",
        body: "For households or shared kitchens, a 1500W 1.5-litre kettle with a 360-degree swivel base boils larger batches quickly for chai, pour-over coffee, or instant cooking prep.",
      },
      {
        heading: "Safety Features to Look For",
        body: "Automatic shut-off, boil-dry protection, and cool-touch outer walls are worthwhile baseline safety features in both sizes.",
      },
    ],
    takeaways: [
      "Choose 500ml for cabin bags, solo desks, and hotel stays.",
      "Choose 1.5L for family kitchens and faster multi-cup boiling.",
      "Avoid boiling thick milk directly inside standard water kettles.",
    ],
  },
  {
    slug: "multi-device-bluetooth-keyboards-guide",
    title: "Multi-Device Bluetooth Keyboards for Phone, Tablet & Laptop",
    eyebrow: "Desk Setup",
    category: "desk-setup",
    readingTime: "4 min read",
    summary:
      "How Easy-Switch wireless keyboards streamline switching between a work laptop, personal tablet, and smartphone.",
    sections: [
      {
        heading: "Seamless Device Switching",
        body: "Multi-device Bluetooth keyboards let you pair up to three devices and toggle between them with dedicated function keys, saving desk space over keeping separate keyboards.",
      },
      {
        heading: "Scissor Switches vs. Mechanical Switches",
        body: "Low-profile scissor keyboards are slim, quiet, and easy to carry in a laptop sleeve, making them practical for shared rooms and cafés.",
      },
      {
        heading: "Cross-OS Key Layouts",
        body: "If you switch between Windows and macOS or iPadOS, look for dual-printed modifier legends and customisable shortcut keys.",
      },
    ],
    takeaways: [
      "3-channel Bluetooth switching keeps compact desks clutter-free.",
      "Check OS compatibility across Windows, macOS, and Android/iPadOS.",
      "Low-profile wireless boards travel well in everyday laptop bags.",
    ],
  },
  {
    slug: "indoor-smart-security-camera-checklist",
    title: "Indoor 360° Smart Cameras: What to Check Before Buying",
    eyebrow: "Smart Home",
    category: "trending-gadgets",
    readingTime: "4 min read",
    summary:
      "Key things to check—from local microSD storage and night vision range to Wi-Fi band compatibility—before placing an indoor camera.",
    sections: [
      {
        heading: "Local Storage vs. Cloud Subscriptions",
        body: "Many pan-and-tilt indoor cameras support microSD cards for continuous or motion-triggered local recording, letting you avoid mandatory monthly cloud fees.",
      },
      {
        heading: "Pan, Tilt, and Placement",
        body: "A 360-degree horizontal pan range covers an entire living room or entryway from a single shelf or ceiling mount, while infrared night vision keeps footage clear in low light.",
      },
      {
        heading: "Network & Privacy Basics",
        body: "Most indoor smart cameras connect over 2.4GHz Wi-Fi. Place cameras only in common areas you intend to monitor and keep firmware updated via the companion app.",
      },
    ],
    takeaways: [
      "Confirm microSD card support if you prefer local recording.",
      "Check 2.4GHz Wi-Fi availability in the room you plan to monitor.",
      "Use two-way audio and motion zones to reduce false alerts.",
    ],
  },
  {
    slug: "e-ink-readers-vs-tablets-reading",
    title: "E-Ink Readers vs. Tablets for Daily Reading",
    eyebrow: "Lifestyle Finds",
    category: "lifestyle-finds",
    readingTime: "4 min read",
    summary:
      "Why a dedicated 300 ppi glare-free e-reader feels different from reading on a glass tablet or phone screen.",
    sections: [
      {
        heading: "Glare-Free Paper-Like Displays",
        body: "E-Ink displays reflect ambient light rather than shining a backlight directly into your eyes, making them easy to read outdoors or under bright room lamps.",
      },
      {
        heading: "Zero Notifications, Longer Battery",
        body: "Without social apps or background alerts, e-readers keep reading sessions focused and run for weeks between USB-C charges.",
      },
      {
        heading: "When a Tablet Still Wins",
        body: "If you mostly read colour PDFs, magazines, or annotated textbooks, a larger colour tablet remains more versatile.",
      },
    ],
    takeaways: [
      "300 ppi E-Ink screens render crisp text without harsh screen glare.",
      "Dedicated e-readers minimize distractions and charge infrequently.",
      "Choose a tablet if your reading relies heavily on colour diagrams.",
    ],
  },
  {
    slug: "insulated-stainless-steel-flask-guide",
    title: "Insulated Stainless Steel Flasks: What Actually Matters",
    eyebrow: "Everyday Carry",
    category: "lifestyle-finds",
    readingTime: "3 min read",
    summary:
      "Comparing 304/18-8 stainless steel grades, lid styles, and capacities (700ml vs 1000ml) for Indian commutes and gym bags.",
    sections: [
      {
        heading: "Why Steel Grade Matters",
        body: "Food-grade 304 (18/8) stainless steel resists rust and avoids imparting a metallic taste to water, chai, or coffee.",
      },
      {
        heading: "Picking the Right Capacity",
        body: "A 700ml flask slides neatly into backpack side pockets and car cup holders, while a 1000ml flask suits full-day travel or shared outings.",
      },
      {
        heading: "Flip Lids vs. Screw Caps",
        body: "Flip lids make pouring hot drinks convenient at a desk, while wide-mouth screw caps are easy to clean and drop ice cubes into.",
      },
    ],
    takeaways: [
      "Look for 304 (18/8) food-grade stainless steel with double-wall insulation.",
      "Match 700ml or 1000ml capacity to your bag and daily routine.",
      "Hand-wash vacuum flasks to protect the outer finish and seal.",
    ],
  },
  {
    slug: "minimalist-desk-maintenance-essentials",
    title: "Simple Maintenance Tools for a Cleaner Desk & Tech Setup",
    eyebrow: "Budget & Care",
    category: "budget-finds",
    readingTime: "3 min read",
    summary:
      "Small, practical desk habits—from paperless LCD scratchpads to refillable screen cleaners—that keep workspaces tidy.",
    sections: [
      {
        heading: "Cut Down on Loose Sticky Notes",
        body: "A compact 8.5-inch LCD writing pad handles quick phone numbers, meeting reminders, and rough calculations with one-tap erase—keeping paper scraps off your desk.",
      },
      {
        heading: "Keep Screens Smudge-Free",
        body: "Pocket-sized refillable spray-and-microfiber cleaners safely wipe fingerprints from laptop displays, tablets, and phone screens without harsh disposable wipes.",
      },
      {
        heading: "Standardize Charging Cables",
        body: "Keeping one reliable Type-C cable dedicated to your desk and one in your bag prevents daily cable-hunting.",
      },
    ],
    takeaways: [
      "Reusable LCD writing pads replace stacks of disposable sticky notes.",
      "Washable microfiber screen cleaners keep laptop panels spotless.",
      "Dedicated desk and bag cables reduce everyday clutter.",
    ],
  },
];

export function getGuideBySlug(slug: string): GuideArticle | undefined {
  return GUIDES.find((g) => g.slug === slug);
}
