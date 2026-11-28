import SiteLayout from "@/components/layout/SiteLayout";
import PageHeader from "@/components/layout/PageHeader";
import { Section } from "@/components/layout/Section";
import { useContent } from "@/hooks/use-content";
import { facilities } from "@/data/infrastructure";

const Gallery = () => {
  const { content } = useContent();
  // Until photos are uploaded from the admin panel, show campus photos.
  const items =
    content.gallery.length > 0
      ? content.gallery
      : facilities.map((f) => ({ id: f.id, title: f.title, desc: "", src: f.img }));

  return (
    <SiteLayout>
      <PageHeader title="Photo Gallery" intro="Glimpses of academics, events and everyday life on campus." />
      <Section>
        <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <li key={item.id}>
              <figure>
                <img src={item.src} alt={item.title} loading="lazy" className="aspect-[4/3] w-full rounded-lg object-cover" />
                <figcaption className="mt-3">
                  <span className="font-medium">{item.title}</span>
                  {item.desc && <span className="mt-0.5 block text-sm text-muted-foreground">{item.desc}</span>}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </Section>
    </SiteLayout>
  );
};

export default Gallery;
