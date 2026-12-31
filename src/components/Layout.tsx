import { Outlet } from "react-router-dom";
import NavbarMonogramSilver from "@/components/navbars/NavbarMonogramSilver";
import FooterTabPanel from "@/components/sections/footer/FooterTabPanel";

export default function Layout() {
  return (
    <div className="relative isolate min-h-svh flex flex-col bg-background text-foreground" data-button="silver" data-card="filled" data-pattern="contour">
      <header data-webild-section="Header">
        <NavbarMonogramSilver
          brand="The Resilient North"
          navItems={[
            {
              name: "Mornings",
              href: "#services"
            },
            {
              name: "About",
              href: "#about"
            },
            {
              name: "Editions",
              href: "#pricing-silver-tiers"
            },
            {
              name: "FAQ",
              href: "#faq-two-voice-accordion"
            },
            {
              name: "Updates",
              href: "#contact-form-portrait"
            }
          ]}
          primaryButton={{
            text: "Watch Live",
            href: "#pricing-silver-tiers"
          }}
          contact={[
            {
              label: "Email us",
              href: "#contact-form-portrait"
            },
            {
              label: "TikTok (@resilient.north)",
              href: "https://www.tiktok.com/@resilient.north"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/381f6cc4-5a75-40b4-8a7c-a37fd8873a0e-1798749789601.png"
        />
      </header>
      <main className="flex-grow" data-button="silver" data-card="filled" data-pattern="contour">
        <Outlet />
      </main>
      <footer data-webild-section="Footer" id="footer" data-section="footer">
        <FooterTabPanel
          titleHeavy="Forged,"
          titleSerif="not finished."
          imageSrc="https://img.b2bpic.net/free-photo/aerial-shot-person-standing-cliff-overlooking-lakes-fog-captured-iceland_181624-16055.jpg"
          imageAlt="Man standing at the edge of a rugged cliff overlooking the landscape"
          pagesTitle="Explore"
          pages={[
            {
              label: "Home",
              href: "#hero"
            },
            {
              label: "Books & Stories",
              href: "#services"
            },
            {
              label: "About",
              href: "#about"
            },
            {
              label: "Editions",
              href: "#pricing-silver-tiers"
            },
            {
              label: "FAQ",
              href: "#faq-two-voice-accordion"
            },
            {
              label: "Shop",
              href: "#"
            }
          ]}
          socialsTitle="Connect"
          socials={[
            {
              label: "Facebook"
            },
            {
              label: "YouTube"
            },
            {
              label: "Instagram"
            },
            {
              label: "TikTok",
              href: "https://www.tiktok.com/@resilient.north"
            },
            {
              label: "Updates",
              href: "#contact-form-portrait"
            }
          ]}
          buttonText="Get live updates"
          buttonHref="#contact-form-portrait"
          legal={[
            {
              label: "Privacy policy",
              href: "#"
            },
            {
              label: "Terms of service",
              href: "#"
            }
          ]}
          logoSrc="https://storage.googleapis.com/webild/generated/logos/381f6cc4-5a75-40b4-8a7c-a37fd8873a0e-1798749789601.png"
        />
      </footer>
    </div>
  );
}
