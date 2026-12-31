import HeroShrinkSignedCard from "@/components/sections/hero/HeroShrinkSignedCard";
import ServicesSplitCoverSlide from "@/components/sections/features/ServicesSplitCoverSlide";
import AboutTwoVoiceStatement from "@/components/sections/about/AboutTwoVoiceStatement";
import TestimonialFanStack from "@/components/sections/testimonial/TestimonialFanStack";
import PricingSilverTiers from "@/components/sections/pricing/PricingSilverTiers";
import BooksAmazonCatalog from "@/components/sections/features/BooksAmazonCatalog";
import FaqTwoVoiceAccordion from "@/components/sections/faq/FaqTwoVoiceAccordion";
import ContactFormPortrait from "@/components/sections/contact/ContactFormPortrait";
import ContourLinesBackground from "@/components/backgrounds/ContourLinesBackground";
import LoaderMonogramDraw from "@/components/loaders/LoaderMonogramDraw";

const AMAZON_AUTHOR_URL = "https://www.amazon.com/stores/Josh-Snyder/author/B0HRBQGZHB?ref=ap_rdr&shoppingPortalEnabled=true";

export default function HomePage() {
  return (
    <>
      <ContourLinesBackground
        className="text-foreground/8"
      />

      <LoaderMonogramDraw
        label="The Resilient North"
        onComplete={() => {}}
      />

      <div id="hero" data-webild-section="HeroShrinkSignedCard" data-webild-section-id="HeroShrinkSignedCard-1" data-section="hero" data-scene>
        <HeroShrinkSignedCard
          introDelay={2.6}
          eyebrow="Live daily at 9 AM Mountain · Facebook & YouTube"
          title="The Resilient North"
          serifTitle="FORGED, NOT FINISHED."
          primaryButton={{
            text: "Watch Live Daily",
            href: "#pricing-silver-tiers"
          }}
          secondaryButton={{
            text: "Explore the books",
            href: "#services"
          }}
          imageSrc="https://img.b2bpic.net/free-photo/seascape-mountain_181624-25990.jpg"
          imageAlt="nordic mountain landscape at dawn"
          marquee={[
            "For others, adversity is the end",
            "For us, it is the forge"
          ]}
          signaturePaths={[
            "M111 86 C115 65 120 44 126 23",
            "M115 27 C139 14 171 15 169 33 C167 49 141 55 120 55 C136 56 147 68 159 82 C163 86 168 85 174 79",
            "M191 49 C187 60 183 73 183 80 C183 86 189 86 199 76",
            "M195 33 L197 31",
            "M239 50 C234 44 217 45 215 54 C214 61 236 62 235 74 C234 84 216 86 209 79",
            "M253 66 C268 66 286 60 286 52 C286 46 270 46 260 56 C250 67 250 82 266 83 C278 84 288 78 296 71",
            "M94 99 C160 91 236 89 310 95"
          ]}
          ariaLabel="Introduction to The Resilient North"
        />
      </div>

      <div id="services" data-webild-section="ServicesSplitCoverSlide" data-webild-section-id="ServicesSplitCoverSlide-1" data-section="services" data-scene>
        <ServicesSplitCoverSlide
          items={[
            {
              serif: "Daily",
              title: "Morning",
              description: "Forged in the Mornings — a free live reading every day at 9 AM Mountain built around recovery, grit, and Norse tradition. Primarily on Facebook and YouTube, also on Instagram (@the.resilient.north) and TikTok.",
              imageSrc: "https://img.b2bpic.net/free-photo/determined-climber-gazes-sky-rocky-mountain-tops_482257-125483.jpg",
              imageAlt: "Determined climber gazes at the sky and rocky mountain tops",
              href: "https://www.facebook.com/share/1EesNKTBiW/?mibextid=wwXIfr",
              linkText: "Watch on Facebook"
            },
            {
              serif: "The",
              title: "Reader",
              description: "Forged, Not Finished: Ancient Norse Wisdom for a Life Still Becoming — one short daily page to steady your mind and rebuild after adversity. $24.99 paperback · $6.99 Kindle · hardcover on Amazon.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-woman-wearing-linen-clothing-home_23-2150695675.jpg",
              imageAlt: "Front view woman wearing linen clothing at home",
              href: AMAZON_AUTHOR_URL,
              linkText: "Buy on Amazon"
            },
            {
              serif: "The",
              title: "Ravenwick",
              description: "Adventures in the North — Ætt 1: The Ravenwick Stories and Ætt II: The Völva’s Tales. Warm, adventurous kids books with hidden wooden wolf tokens tucked inside for readers who look closely. $12.99 paperback · $5.99 Kindle.",
              imageSrc: "https://img.b2bpic.net/free-photo/front-view-smiley-man-reading_23-2150062126.jpg",
              imageAlt: "Front view smiley man reading",
              href: AMAZON_AUTHOR_URL,
              linkText: "Shop on Amazon"
            }
          ]}
          coverImageSrc="https://img.b2bpic.net/free-photo/mystery-fog-shrouds-tranquil-scene-wilderness-adventure-generated-by-ai_188544-21004.jpg"
          coverImageAlt="Mystery fog shrouds tranquil scene of wilderness adventure generated by AI"
          caption="Northern Ridge, 2026"
          linkText="Explore"
        />
      </div>

      <div id="about" data-webild-section="AboutTwoVoiceStatement" data-webild-section-id="AboutTwoVoiceStatement-1" data-section="about">
        <AboutTwoVoiceStatement
          monogram="TRN"
          label="Founder's mission"
          text="With Norse tradition and recovery, Josh Snyder helps you rebuild after adversity."
          serifWords={[
            "rebuild",
            "adversity"
          ]}
          description="The Resilient North brings together Forged in the Mornings — a free daily live reading at 9 AM Mountain — with Forged, Not Finished and The Ravenwick Stories."
          links={[
            {
              text: "Facebook",
              href: "https://www.facebook.com/share/1EesNKTBiW/?mibextid=wwXIfr",
              primary: true
            },
            {
              text: "YouTube",
              href: "https://www.youtube.com/@theresilientnorth"
            },
            {
              text: "Instagram",
              href: "https://www.instagram.com/the.resilient.north/"
            },
            {
              text: "TikTok",
              href: "https://www.tiktok.com/@resilient.north"
            },
            {
              text: "Amazon Books",
              href: AMAZON_AUTHOR_URL
            }
          ]}
          note="Primary lives: Facebook & YouTube · also on Instagram (@the.resilient.north) & TikTok"
        />
      </div>

      <div id="testimonial" data-webild-section="TestimonialFanStack" data-webild-section-id="TestimonialFanStack-1" data-section="testimonial">
        <TestimonialFanStack
          monogram="The Resilient North"
          heavyTitle="What readers"
          serifTitle="say"
          items={[
            {
              quote: "The morning readings have been my anchor through a difficult year.",
              name: "Grace Ramirez",
              role: "Daily reader",
              imageSrc: "https://img.b2bpic.net/free-photo/beautiful-young-woman-sitting-bed-morning-reading-book-wearing-white-knitted-sweater-drinking-coffee_285396-9221.jpg",
              imageAlt: "Beautiful young woman sitting on bed in morning, reading book, wearing white knitted sweater, drinking coffee"
            },
            {
              quote: "Simple, honest, and grounded in real life.",
              name: "Connor Hayes",
              role: "TikTok follower",
              imageSrc: "https://img.b2bpic.net/free-photo/senior-male-enjoying-view-while-drinking-coffee-gloomy-sky_181624-53146.jpg",
              imageAlt: "Senior male enjoying the view while drinking a coffee under a gloomy sky"
            },
            {
              quote: "Changed how I meet hard mornings before they spiral.",
              name: "Imogen Hughes",
              role: "Book owner",
              imageSrc: "https://img.b2bpic.net/free-photo/woman-with-mug-looking-out-window_23-2147737675.jpg",
              imageAlt: "Woman with mug looking out window"
            },
            {
              quote: "A quiet ritual I actually stick to every single day.",
              name: "Nathan Bennett",
              role: "Daily reader",
              imageSrc: "https://img.b2bpic.net/free-photo/modern-man-reading-while-having-breakfast_23-2149075004.jpg",
              imageAlt: "Modern man reading while having breakfast"
            },
            {
              quote: "The stories stick with you long after you close the book.",
              name: "Katie Barnes",
              role: "Ravenwick reader",
              imageSrc: "https://img.b2bpic.net/free-photo/smiley-woman-traveling-with-backpack_23-2148523862.jpg",
              imageAlt: "Smiley woman traveling with backpack"
            }
          ]}
        />
      </div>

      <div id="pricing-silver-tiers" data-webild-section="PricingSilverTiers" data-webild-section-id="PricingSilverTiers-1" data-section="pricing-silver-tiers">
        <PricingSilverTiers
          heavyTitle="Free daily,"
          serifTitle="books when ready"
          description="Join Forged in the Mornings live for free on Facebook or YouTube, or pick up a paperback or ebook when you're ready."
          items={[
            {
              name: "Daily",
              price: "$0",
              period: "every morning · 9 AM Mountain",
              description: "Forged in the Mornings — join the live reading every day, free.",
              features: [
                "Facebook — The Resilient North (primary)",
                "YouTube — @theresilientnorth (primary)",
                "Instagram — @the.resilient.north · TikTok last"
              ],
              cta: {
                text: "Facebook",
                href: "https://www.facebook.com/share/1EesNKTBiW/?mibextid=wwXIfr"
              },
              secondaryCta: {
                text: "YouTube",
                href: "https://www.youtube.com/@theresilientnorth"
              }
            },
            {
              name: "Kids Books",
              price: "$12.99",
              period: "paperback · $5.99 Kindle",
              description: "Ætt 1: The Ravenwick Stories & Ætt II: The Völva’s Tales — adventurous kids books with hidden wooden wolves inside.",
              features: [
                "Paperback — $12.99",
                "Kindle — $5.99 ($9.99 The First Hoard)",
                "Hidden wooden wolf tokens"
              ],
              cta: {
                text: "Shop on Amazon",
                href: AMAZON_AUTHOR_URL
              }
            },
            {
              name: "Forged, Not Finished",
              price: "$24.99",
              period: "paperback · $6.99 Kindle",
              description: "Ancient Norse Wisdom for a Life Still Becoming — one short daily page each morning to steady your mind.",
              features: [
                "Paperback — $24.99 · Hardcover on Amazon",
                "Kindle — $6.99 (Kindle+ available)",
                "Companion to the daily lives"
              ],
              featured: true,
              badge: "Daily reader",
              cta: {
                text: "Buy on Amazon",
                href: AMAZON_AUTHOR_URL
              }
            }
          ]}
        />
      </div>

      <div id="books-amazon" data-webild-section="BooksAmazonCatalog" data-webild-section-id="BooksAmazonCatalog-1" data-section="books-amazon">
        <BooksAmazonCatalog
          eyebrow="Josh Snyder · 17 titles on Amazon"
          heavyTitle="Browse"
          serifTitle="the books"
          description="Available directly on Josh Snyder’s Amazon author page — including Forged, Not Finished, The Ravenwick Stories, and The Völva’s Tales."
          ctaText="See all 17 titles"
          ctaHref={AMAZON_AUTHOR_URL}
          items={[
            {
              title: "Forged, Not Finished",
              subtitle: "Ancient Norse Wisdom for a Life Still Becoming",
              series: "Daily reader",
              price: "$6.99 Kindle · $24.99 paperback",
              format: "Kindle+ · Hardcover on Amazon",
              imageSrc: "https://m.media-amazon.com/images/I/81EDhLysBmL._AC_CR0%2C0%2C0%2C0_SY315_.jpg",
              imageAlt: "Cover of Forged, Not Finished: Ancient Norse Wisdom for a Life Still Becoming by Josh Snyder",
              href: AMAZON_AUTHOR_URL
            },
            {
              title: "The Ravenwick Stories: The First Hoard",
              series: "Collection · Ætt 1: The Ravenwick Stories",
              price: "$9.99 Kindle",
              format: "Kindle+ · Paperback on Amazon",
              imageSrc: "https://m.media-amazon.com/images/I/71qXlqysf2L._AC_CR0%2C0%2C0%2C0_SY315_.jpg",
              imageAlt: "Cover of The Ravenwick Stories: The First Hoard by Josh Snyder",
              href: AMAZON_AUTHOR_URL
            },
            {
              title: "Freydis and the House by the Water",
              series: "Book 1 of 10 · Ætt 1: The Ravenwick Stories",
              price: "$5.99 Kindle",
              format: "Kindle+ · Paperback on Amazon",
              imageSrc: "https://m.media-amazon.com/images/I/A1Cqz5sd0XL._AC_CR0%2C0%2C0%2C0_SY315_.jpg",
              imageAlt: "Cover of Freydis and the House by the Water by Josh Snyder",
              href: AMAZON_AUTHOR_URL
            },
            {
              title: "The Children by the Woods",
              series: "Book 2 of 10 · Ætt 1: The Ravenwick Stories",
              price: "$5.99 Kindle",
              format: "Kindle+ · Paperback on Amazon",
              imageSrc: "https://m.media-amazon.com/images/I/61sc1N0pmfL._AC_CR0%2C0%2C0%2C0_SY315_.jpg",
              imageAlt: "Cover of The Children by the Woods by Josh Snyder",
              href: AMAZON_AUTHOR_URL
            },
            {
              title: "The Boat We Built Together",
              series: "Book 4 of 10 · Ætt 1: The Ravenwick Stories",
              price: "$5.99 Kindle · $12.99 paperback",
              format: "Kindle & Paperback on Amazon",
              imageSrc: "https://m.media-amazon.com/images/I/81j73tu2WQL._AC_CR0%2C0%2C0%2C0_SY315_.jpg",
              imageAlt: "Cover of The Boat We Built Together by Josh Snyder",
              href: AMAZON_AUTHOR_URL
            },
            {
              title: "The Tree That Holds the World",
              series: "Book 4 of 5 · Ætt II: The Völva’s Tales",
              price: "$12.99 paperback",
              format: "Paperback on Amazon",
              imageSrc: "https://m.media-amazon.com/images/I/71hBnTblwqL._AC_CR0%2C0%2C0%2C0_SY315_.jpg",
              imageAlt: "Cover of The Tree That Holds the World by Josh Snyder",
              href: AMAZON_AUTHOR_URL
            }
          ]}
          series={[
            {
              name: "Ætt 1: The Ravenwick Stories",
              count: "10 books + collection",
              titles: "Freydis and the House by the Water · The Children by the Woods · A Place at our Fire · The Boat We Built Together · The Boat That Carries Too Much · The Gift of Uppsala · The Stories of the Gods · The Stormy Voyage Home · Skadi and the Wild Wind · The Feast of a Hundred Hands · The First Hoard"
            },
            {
              name: "Ætt II: The Völva’s Tales",
              count: "5-book series",
              titles: "Where Fire Met Ice · The World Made from a Giant · The First Breath · The Tree That Holds the World · 5th title on Amazon"
            }
          ]}
        />
      </div>

      <div id="faq-two-voice-accordion" data-webild-section="FaqTwoVoiceAccordion" data-webild-section-id="FaqTwoVoiceAccordion-1" data-section="faq-two-voice-accordion">
        <FaqTwoVoiceAccordion
          titleHeavy="Common"
          titleSerif="questions"
          description="Clear answers on the morning live reading, where to follow along, the book editions, and the hidden wooden wolves inside Ravenwick."
          linkText="Get live updates"
          items={[
            {
              title: "What is Forged in the Mornings?",
              description: "A short live reading every day at 9 AM Mountain, built around recovery, grit, and Norse tradition. Lives run primarily on Facebook and YouTube, and you can also find us on Instagram (@the.resilient.north) and TikTok."
            },
            {
              title: "Where can I follow and watch?",
              description: "Watch live each morning on Facebook (The Resilient North) and YouTube (@theresilientnorth). You can also follow along on Instagram (@the.resilient.north) and TikTok (@resilient.north)."
            },
            {
              title: "Where can I find the books?",
              description: "All 17 titles are available directly on Josh Snyder’s Amazon author page — including Forged, Not Finished: Ancient Norse Wisdom for a Life Still Becoming, Adventures in the North — Ætt 1: The Ravenwick Stories, and Ætt II: The Völva’s Tales."
            },
            {
              title: "How much are the books?",
              description: "Individual kids books are $12.99 in paperback and $5.99 on Kindle (The First Hoard collection is $9.99 on Kindle). Forged, Not Finished is $24.99 in paperback, $6.99 on Kindle, and also offered in hardcover on Amazon. Select titles are included with Kindle+."
            },
            {
              title: "What are the hidden wooden wolves?",
              description: "Small wooden wolf tokens woven into The Ravenwick Stories as quiet markers for readers who look closely."
            }
          ]}
          linkHref="#contact-form-portrait"
        />
      </div>

      <div id="contact-form-portrait" data-webild-section="ContactFormPortrait" data-webild-section-id="ContactFormPortrait-1" data-section="contact-form-portrait">
        <ContactFormPortrait
          heavyTitle="Updates"
          serifTitle="& Releases"
          description="Sign up for Forged in the Mornings reminders (daily at 9 AM Mountain on Facebook and YouTube), plus announcements when new Ravenwick and Völva’s Tales releases go live."
          fields={[
            {
              name: "name",
              label: "Name",
              type: "text",
              required: true
            },
            {
              name: "email",
              label: "Email address",
              type: "email",
              required: true
            },
            {
              name: "interest",
              label: "Reading interest",
              type: "text"
            },
            {
              name: "message",
              label: "Message (optional)",
              type: "textarea"
            }
          ]}
          submitText="Signup coming soon"
          successText="Thank you. Live reminders and book updates will start soon."
          sendingText="Sending..."
          errorText="Not sent, please try again"
          imageSrc="https://img.b2bpic.net/free-photo/silhouette-one-person-hiking-mountain-peak-generated-by-ai_188544-44541.jpg"
        />
      </div>
    </>
  );
}
