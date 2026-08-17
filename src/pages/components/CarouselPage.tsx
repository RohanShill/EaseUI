import { Carousel } from "@/components";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";

export default function CarouselPage() {
  const sampleSlides = [
    {
      id: 1,
      image:
        "https://images.unsplash.com/photo-1470225620780-dba8ba36b745?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      title: "Carousel Slide 1",
      description: "Beautiful carousel component for showcasing images",
      alt: "Slide 1",
    },
    {
      id: 2,
      image:
        "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      title: "Carousel Slide 2",
      description: "Smooth transitions and auto-play functionality",
      alt: "Slide 2",
    },
    {
      id: 3,
      image:
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      title: "Carousel Slide 3",
      description: "Fully customizable and responsive design",
      alt: "Slide 3",
    },
    {
      id: 4,
      image:
        "https://images.unsplash.com/photo-1487180144351-b8472da7d491?ixlib=rb-4.1.0&auto=format&fit=crop&w=1200&q=80",
      title: "Carousel Slide 4",
      description: "Perfect for hero sections and galleries",
      alt: "Slide 4",
    },
  ];

  const basicCode = `import { Carousel } from "@/components";

const slides = [
  {
    id: 1,
    image: "https://...",
    title: "Slide 1",
    description: "Description here",
    alt: "Slide 1"
  },
  // ... more slides
];

<Carousel slides={slides} />`;

  const autoPlayCode = `import { Carousel } from "@/components";

<Carousel
  slides={slides}
  autoPlay={true}
  autoPlayInterval={5000}
/>`;

  const noAutoPlayCode = `import { Carousel } from "@/components";

<Carousel
  slides={slides}
  autoPlay={false}
/>`;

  const noControlsCode = `import { Carousel } from "@/components";

<Carousel
  slides={slides}
  showControls={false}
  showIndicators={true}
/>`;

  const noIndicatorsCode = `import { Carousel } from "@/components";

<Carousel
  slides={slides}
  showControls={true}
  showIndicators={false}
/>`;

  const darkVariantCode = `import { Carousel } from "@/components";

<Carousel
  slides={slides}
  variant="dark"
  size="lg"
/>`;

  const gradientVariantCode = `import { Carousel } from "@/components";

<Carousel
  slides={slides}
  variant="gradient"
  size="xl"
/>`;

  const propsData = [
    {
      prop: "slides",
      type: "CarouselSlide[]",
      default: "-",
      description: "Array of slide objects with image, title, description, etc.",
    },
    {
      prop: "autoPlay",
      type: "boolean",
      default: "true",
      description: "Enable/disable automatic slide rotation",
    },
    {
      prop: "autoPlayInterval",
      type: "number",
      default: "5000",
      description: "Interval in milliseconds between auto-play slides",
    },
    {
      prop: "showControls",
      type: "boolean",
      default: "true",
      description: "Show/hide previous and next navigation buttons",
    },
    {
      prop: "showIndicators",
      type: "boolean",
      default: "true",
      description: "Show/hide indicator dots at the bottom",
    },
    {
      prop: "onSlideChange",
      type: "(index: number) => void",
      default: "-",
      description: "Callback function when slide changes",
    },
    {
      prop: "variant",
      type: '"light" | "dark" | "gradient"',
      default: '"light"',
      description: "Visual style variant of the carousel",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg" | "xl" | "full"',
      default: '"md"',
      description: "Height size of the carousel",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional CSS classes to apply",
    },
  ];

  const slideTypeData = [
    {
      prop: "id",
      type: "string | number",
      default: "-",
      description: "Unique identifier for the slide",
    },
    {
      prop: "image",
      type: "string",
      default: "-",
      description: "URL of the slide image",
    },
    {
      prop: "title",
      type: "string",
      default: "-",
      description: "Optional title displayed on the slide",
    },
    {
      prop: "description",
      type: "string",
      default: "-",
      description: "Optional description displayed on the slide",
    },
    {
      prop: "alt",
      type: "string",
      default: "-",
      description: "Alt text for accessibility (defaults to slide index)",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Carousel
        </p>
        <p className="text-lg text-gray-600">
          A responsive carousel component for displaying image galleries and slideshows.
        </p>
      </header>

      {/* Basic Usage */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Basic Usage</h2>
        <ComponentDemo code={basicCode}>
          <Carousel slides={sampleSlides} size="md" />
        </ComponentDemo>
      </section>

      {/* Auto-play Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Auto-play Control</h2>
        <div className="space-y-6">
          {/* With Auto-play */}
          <ComponentDemo code={autoPlayCode}>
            <Carousel slides={sampleSlides} autoPlay={true} size="md" />
          </ComponentDemo>

          {/* Without Auto-play */}
          <ComponentDemo code={noAutoPlayCode}>
            <Carousel slides={sampleSlides} autoPlay={false} size="md" />
          </ComponentDemo>
        </div>
      </section>

      {/* Controls Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Controls & Indicators</h2>
        <div className="space-y-6">
          {/* No Controls */}
          <ComponentDemo code={noControlsCode}>
            <Carousel
              slides={sampleSlides}
              showControls={false}
              showIndicators={true}
              size="md"
            />
          </ComponentDemo>

          {/* No Indicators */}
          <ComponentDemo code={noIndicatorsCode}>
            <Carousel
              slides={sampleSlides}
              showControls={true}
              showIndicators={false}
              size="md"
            />
          </ComponentDemo>
        </div>
      </section>

      {/* Size Variants */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Size Variants</h2>
        <div className="space-y-6">
          {/* Small */}
          <ComponentDemo code={`import { Carousel } from "@/components";

<Carousel slides={slides} size="sm" />`}>
            <Carousel slides={sampleSlides} size="sm" />
          </ComponentDemo>

          {/* Large */}
          <ComponentDemo code={`import { Carousel } from "@/components";

<Carousel slides={slides} size="lg" />`}>
            <Carousel slides={sampleSlides} size="lg" />
          </ComponentDemo>

          {/* Extra Large */}
          <ComponentDemo code={`import { Carousel } from "@/components";

<Carousel slides={slides} size="xl" />`}>
            <Carousel slides={sampleSlides} size="xl" />
          </ComponentDemo>
        </div>
      </section>

      {/* Variant Styles */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Variants</h2>
        <div className="space-y-6">
          {/* Dark Variant */}
          <ComponentDemo code={darkVariantCode}>
            <Carousel slides={sampleSlides} variant="dark" size="lg" />
          </ComponentDemo>

          {/* Gradient Variant */}
          <ComponentDemo code={gradientVariantCode}>
            <Carousel slides={sampleSlides} variant="gradient" size="xl" />
          </ComponentDemo>
        </div>
      </section>

      {/* Props Reference */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Carousel Props</h2>
        <PropsTable data={propsData} />
      </section>

      {/* Slide Type Reference */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">CarouselSlide Type</h2>
        <PropsTable data={slideTypeData} />
      </section>
    </div>
  );
}
