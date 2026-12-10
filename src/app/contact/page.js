import CalendlyEmbed from "@/components/CalendlyEmbed";
import DesignMonksContact from "@/components/DesignMonksContact";
import { contentMeta, getContent } from "@/lib/content";
import { whatsappUrl } from "@/lib/whatsappUrl";

export function generateMetadata() {
  return contentMeta("pageContact", "/contact");
}

export default async function ContactPage() {
  const [{ hero, direct, form, booking }, site, home] = await Promise.all([getContent("pageContact"), getContent("siteContent"), getContent("pageHome")]);
  const { contact } = site;
  const channels = [
    { label: direct.emailLabel, value: contact.email, href: `mailto:${contact.email}`, icon: "fa-solid fa-envelope" },
    { label: direct.whatsappLabel, value: direct.whatsappText, href: whatsappUrl(contact.whatsappNumber), icon: "fa-brands fa-whatsapp" },
    { label: direct.messengerLabel, value: direct.messengerName, href: direct.messengerUrl, icon: "fa-brands fa-facebook-messenger" },
  ];
  const socials = [
    { label: "Facebook", href: contact.facebookUrl },
    { label: "Instagram", href: contact.instagramUrl },
    { label: "LinkedIn", href: contact.linkedinUrl },
  ];

  return (
    <main className="sg-page">
      <section className="sg-phero on-iris hero-iris">
        <div className="container">
          <span className="section-subtitle">{hero.eyebrow}</span>
          <h1>{hero.title} <span className="combination-font">{hero.accent}</span></h1>
          <div className="sg-phero-foot">
            <div>
              <p>{hero.text}</p>
              <p>{hero.studioLine}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sg-band">
        <div className="container sg-cn-grid">
          <aside className="sg-cn-info on-ink">
            <h2>{direct.title}</h2>
            <ul className="sg-cn-channels">
              {channels.map((channel) => (
                <li key={channel.label}>
                  <a href={channel.href} target={channel.href.startsWith("http") ? "_blank" : undefined} rel="noopener noreferrer">
                    <i className={channel.icon} aria-hidden="true" />
                    <span><small>{channel.label}</small>{channel.value}</span>
                  </a>
                </li>
              ))}
            </ul>
            <div className="sg-cn-block">
              <small>{direct.locationsLabel}</small>
              <ul className="sg-cn-hubs">
                {direct.locations.map((hub) => <li key={hub.city}><strong>{hub.city}</strong><span>{hub.note}</span></li>)}
              </ul>
            </div>
            <div className="sg-cn-block">
              <small>{direct.followLabel}</small>
              <div className="sg-cn-socials">
                {socials.map((social) => <a key={social.label} href={social.href} target="_blank" rel="noopener noreferrer">{social.label}</a>)}
              </div>
            </div>
          </aside>

          <div className="sg-cn-form">
            <h2>{form.title}</h2>
            <p>{form.text}</p>
            <DesignMonksContact content={home.contactForm} />
          </div>
        </div>
      </section>

      <section className="sg-band" id="book">
        <div className="container">
          <div className="sg-cn-book-head">
            <span className="section-subtitle">{booking.eyebrow}</span>
            <h2>{booking.title} <span className="combination-font">{booking.accent}</span></h2>
            <p>{booking.text}</p>
          </div>
          <div className="sg-calendly-box">
            <CalendlyEmbed title="Book a call with Walid Abdullah" />
          </div>
        </div>
      </section>
    </main>
  );
}
