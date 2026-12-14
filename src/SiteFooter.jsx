// Compact academy footer. Contact details come from the shared site configuration.
import { useState } from "react";
import { SITE } from "./data.js";
import { Icon } from "./shared.jsx";

const SITE_URL = "https://fggroup.in";

const LINKS = [
  ["Contact us", `${SITE_URL}/contact`],
  ["Secure payment", "https://razorpay.com/"],
  ["Blog", `${SITE_URL}/fgiit/all-blogs`],
  ["Franchise", `${SITE_URL}/fitness-brand-franchise`],
  ["Careers", `${SITE_URL}/career`],
  ["Terms & conditions", `${SITE_URL}/fgiit-terms-condition`],
];

// Font Awesome brand icons (same path data as @fortawesome/free-brands-svg-icons)
const SOCIAL = [
  {
    cls: "fb",
    href: "https://www.facebook.com/FgiitFitnessAcademy/",
    label: "FGIIT on Facebook",
    w: 512,
    d: "M512 256C512 114.6 397.4 0 256 0S0 114.6 0 256C0 376 82.7 476.8 194.2 504.5V334.2H141.4V256h52.8V222.3c0-87.1 39.4-127.5 125-127.5c16.2 0 44.2 3.2 55.7 6.4V172c-6-.6-16.5-1-29.6-1c-42 0-58.2 15.9-58.2 57.2V256h83.6l-14.4 78.2H287V510.1C413.8 494.8 512 386.9 512 256h0z",
  },
  {
    cls: "insta",
    href: "https://www.instagram.com/fgiit_fitness_academy/",
    label: "FGIIT on Instagram",
    w: 448,
    d: "M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z",
  },
  {
    cls: "you",
    href: "https://www.youtube.com/@fgiit_fitness_academy",
    label: "FGIIT on YouTube",
    w: 576,
    d: "M549.655 124.083c-6.281-23.65-24.787-42.276-48.284-48.597C458.781 64 288 64 288 64S117.22 64 74.629 75.486c-23.497 6.322-42.003 24.947-48.284 48.597-11.412 42.867-11.412 132.305-11.412 132.305s0 89.438 11.412 132.305c6.281 23.65 24.787 41.5 48.284 47.821C117.22 448 288 448 288 448s170.78 0 213.371-11.486c23.497-6.321 42.003-24.171 48.284-47.821 11.412-42.867 11.412-132.305 11.412-132.305s0-89.438-11.412-132.305zm-317.51 213.508V175.185l142.739 81.205-142.739 81.201z",
  },
  {
    cls: "in",
    href: "https://www.linkedin.com/in/fgiit-fitness-academy-321bba286/",
    label: "FGIIT on LinkedIn",
    w: 448,
    d: "M100.28 448H7.4V148.9h92.88zM53.79 108.1C24.09 108.1 0 83.5 0 53.8a53.79 53.79 0 0 1 107.58 0c0 29.7-24.1 54.3-53.79 54.3zM447.9 448h-92.68V302.4c0-34.7-.7-79.2-48.29-79.2-48.29 0-55.69 37.7-55.69 76.7V448h-92.78V148.9h89.08v40.8h1.3c12.4-23.5 42.69-48.3 87.88-48.3 94 0 111.28 61.9 111.28 142.3V448z",
  },
];

const BRANCHES = [
  {
    id: "vesu",
    name: "Vesu",
    address:
      "M-11 & 12, 2nd Floor, Safal Square, Opp. Prime Shoppers, Vesu, Rundh, Surat, Gujarat - 395007",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3721.3152737271894!2d72.770764!3d21.139848000000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be0530a562711f1%3A0x3f5ec296b19e2f33!2sFGIIT%20-%20Nutrition%20%26%20Dietitian%20Courses%20In%20Surat%2C%20Personal%20Trainer%20Courses%20In%20Surat%2C%20Diploma%20Courses%20In%20Surat!5e0!3m2!1sen!2sin!4v1743491511364!5m2!1sen!2sin",
  },
  {
    id: "adajan",
    name: "Adajan (Academic Center - Surat Division)",
    address:
      "201-Time Square, Gaurav Path Road, TP 10 Main Rd, opp. Shree Bharti Residency, Surat, Gujarat 394510",
    map: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3719.7969846182373!2d72.7696569!3d21.200222300000004!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04dc214d910a7%3A0x94149c2d93e524c4!2sFitness%20With%20Gomzi%20Adajan%20-%20Best%20Fitness%20Centre%20in%20Adajan%20%7C%20Best%20Weight%20Loss%20Centre%20in%20Adajan!5e0!3m2!1sen!2sin!4v1731922108719!5m2!1sen!2sin",
  },
  {
    id: "katargam",
    name: "Katargam (Central Office - Surat, Gujarat)",
    address:
      "GOMZI, Abhushan Bungalows, 2, Char Rasta, near Alkapuri, Shraddha Society, Katargam, Surat, Gujarat 395004",
    map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d29751.882904953705!2d72.835695!3d21.232429000000003!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be04ec5b3b07867%3A0xe19d6dbe04ec5f3d!2sVagha%20Heritage!5e0!3m2!1sen!2sin!4v1773487596583!5m2!1sen!2sin",
  },
  {
    id: "Vadodara",
    name: "⁠Padra Road, Vadodara",
    address:
      "FF 308, Jaldhara Complex, Old Padra Rd, Manisha Char Rasta, Sukrutinagar, Diwalipura, Vadodara, Gujarat 390007",
    map: "https://www.google.com/maps/embed?pb=!1m14!1m8!1m3!1d14766.085749910555!2d73.162951!3d22.296111!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x395fc795409f563b%3A0x3974d32a30fa7b04!2sMid%20City%20Gym!5e0!3m2!1sen!2sin!4v1773487396679!5m2!1sen!2sin",
  },
];

export default function SiteFooter() {
  const [selected, setSelected] = useState("katargam");
  const branch = BRANCHES.find((item) => item.id === selected);
  const labels = {
    vesu: "Vesu",
    adajan: "Adajan",
    katargam: "Katargam",
    Vadodara: "Vadodara",
  };
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(branch.address)}`;
  const hasWhatsApp = Boolean(SITE.whatsapp);
  const contactUrl = hasWhatsApp
    ? `https://wa.me/${SITE.whatsapp}`
    : `${SITE_URL}/contact`;
  const year = new Intl.DateTimeFormat("en", {
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date());

  return (
    <footer className="fgf" aria-label="Academy information">
      <div className="fgf-container fgf-main">
        <div className="fgf-about">
          <a
            className="fgf-brand"
            href="#top"
            aria-label="FGIIT Fitness Academy home"
          >
            <img
              src="./fgiit-logo.png"
              alt="FGIIT Fitness Academy logo"
              width="50"
              height="50"
              loading="lazy"
            />
            <span>
              <strong>FGIIT Fitness Academy</strong>
              <small>Practical learning. Lasting confidence.</small>
            </span>
          </a>
          <p>
            Fitness education, hands-on workshops, and learning resources for
            your career growth. Part of{" "}
            <a href={SITE_URL} target="_blank" rel="noreferrer">
              FG Group.
            </a>
          </p>
          <div className="fgf-socials" aria-label="Follow FGIIT">
            {SOCIAL.map((social) => (
              <a
                key={social.cls}
                className={`fgf-social ${social.cls}`}
                href={social.href}
                aria-label={social.label}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  viewBox={`0 0 ${social.w} 512`}
                  width="17"
                  height="17"
                  aria-hidden="true"
                >
                  <path fill="currentColor" d={social.d} />
                </svg>
              </a>
            ))}
          </div>
        </div>

        <div className="fgf-office">
          <h2>
            {selected === "katargam"
              ? "Head office"
              : `${labels[selected]} academy`}
          </h2>
          <address aria-live="polite">
            <a href={mapUrl} target="_blank" rel="noreferrer">
              {branch.address}
            </a>
          </address>
          {SITE.phone && (
            <a
              className="fgf-office-link"
              href={`tel:${SITE.phone.replace(/[^+\d]/g, "")}`}
            >
              {SITE.phone}
            </a>
          )}
          <a
            className="fgf-office-link"
            href={mapUrl}
            target="_blank"
            rel="noreferrer"
          >
            Map &amp; directions <Icon name="arrow" size={14} />
          </a>
          <a
            className="fgf-office-link"
            href={contactUrl}
            target="_blank"
            rel="noreferrer"
          >
            {hasWhatsApp ? "Chat on WhatsApp" : "Contact our team"}
          </a>
        </div>

        <nav className="fgf-branches" aria-label="Academy branches">
          <h2>Branches</h2>
          {BRANCHES.map((item) => (
            <button
              type="button"
              key={item.id}
              onClick={() => setSelected(item.id)}
              aria-pressed={selected === item.id}
            >
              {labels[item.id]}
            </button>
          ))}
        </nav>

        <div className="fgf-resources">
          <h2>Useful links</h2>
          <nav className="fgf-links" aria-label="Useful links">
            {LINKS.map(([label, href]) => (
              <a
                key={label}
                href={href}
                {...(href.startsWith("http")
                  ? { target: "_blank", rel: "noreferrer" }
                  : {})}
              >
                {label}
              </a>
            ))}
            <a href="#faq">FAQs</a>
          </nav>
          <div className="fgf-app-links" aria-label="Download the FGIIT app">
            <a
              href="https://play.google.com/store/apps/details?id=com.fgiit&pcampaignid=web_share"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="./footer/googleplay.webp"
                alt="Get FGIIT on Google Play"
                width="100"
                height="30"
                loading="lazy"
              />
            </a>
            <a
              href="https://apps.apple.com/in/app/fgiit-academy/id6468647053"
              target="_blank"
              rel="noreferrer"
            >
              <img
                src="./footer/appstore.webp"
                alt="Download FGIIT on the App Store"
                width="100"
                height="30"
                loading="lazy"
              />
            </a>
          </div>
        </div>
      </div>

      <div className="fgf-bottom">
        <div className="fgf-container fgf-bottom-inner">
          <p>© {year} FG Group. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
