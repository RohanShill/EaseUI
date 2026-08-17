import { useNavigate } from "react-router";
import { Button } from "@/components/Button/Button";
import {
  ArrowRight,
  Sparkles,
  Zap,
  Palette,
  Layers,
  Code2,
  Package,
  Github,
  Copy,
  Check,
} from "lucide-react";
import { useState, useEffect, useRef } from "react";

const components = [
  {
    name: "Button",
    description: "Animated buttons with GSAP hover effects & multiple variants",
    icon: "🔘",
    path: "/components/button",
  },
  {
    name: "Card",
    description: "Flexible cards with entrance animations & hover interactions",
    icon: "🃏",
    path: "/components/card",
  },
  {
    name: "Modal",
    description: "Accessible modals with smooth transitions & backdrops",
    icon: "📦",
    path: "/components/modal",
  },
  {
    name: "Input",
    description: "Styled inputs with validation states & floating labels",
    icon: "✏️",
    path: "/components/input",
  },
  {
    name: "Tooltip",
    description: "Lightweight tooltips with smart positioning & delays",
    icon: "💬",
    path: "/components/tooltip",
  },
  {
    name: "Carousel",
    description: "Responsive carousels with smooth slide transitions",
    icon: "🎠",
    path: "/components/carousel",
  },
  {
    name: "Navbar",
    description: "Responsive navigation bars with theme toggle support",
    icon: "🧭",
    path: "/components/navbar",
  },
];

const features = [
  {
    icon: <Zap className="w-6 h-6" />,
    title: "GSAP Animations",
    description:
      "Every component ships with buttery smooth entrance and hover animations powered by GSAP.",
  },
  {
    icon: <Palette className="w-6 h-6" />,
    title: "Variant System",
    description:
      "Built with class-variance-authority for type-safe, composable component variants.",
  },
  {
    icon: <Layers className="w-6 h-6" />,
    title: "Fully Composable",
    description:
      "Use asChild pattern with Radix Slot for maximum flexibility and composition.",
  },
  {
    icon: <Code2 className="w-6 h-6" />,
    title: "TypeScript First",
    description:
      "Complete type definitions with IntelliSense support for a great developer experience.",
  },
  {
    icon: <Package className="w-6 h-6" />,
    title: "Tree Shakeable",
    description:
      "Import only what you need. Each component is independently exportable.",
  },
  {
    icon: <Sparkles className="w-6 h-6" />,
    title: "Dark Mode Ready",
    description:
      "Built-in dark mode support with CSS custom properties and smooth transitions.",
  },
];

const installCmd = "npm install dev-ease-ui";

// Floating orb component for background decoration
function FloatingOrb({
  size,
  color,
  top,
  left,
  delay,
}: {
  size: number;
  color: string;
  top: string;
  left: string;
  delay: number;
}) {
  return (
    <div
      className="absolute rounded-full opacity-20 blur-3xl pointer-events-none"
      style={{
        width: size,
        height: size,
        background: color,
        top,
        left,
        animation: `float ${6 + delay}s ease-in-out infinite ${delay}s`,
      }}
    />
  );
}

const HomePage = () => {
  const navigate = useNavigate();
  const [copied, setCopied] = useState(false);
  const [visibleSections, setVisibleSections] = useState<Set<string>>(
    new Set()
  );
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisibleSections((prev) => new Set(prev).add(entry.target.id));
          }
        });
      },
      { threshold: 0.1 }
    );

    Object.values(sectionRefs.current).forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(installCmd);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sectionClass = (id: string) =>
    `transition-all duration-700 ${
      visibleSections.has(id)
        ? "opacity-100 translate-y-0"
        : "opacity-0 translate-y-8"
    }`;

  return (
    <div className="relative overflow-hidden">
      {/* Background decorations */}
      <FloatingOrb
        size={500}
        color="linear-gradient(135deg, #6366f1, #8b5cf6)"
        top="-10%"
        left="-5%"
        delay={0}
      />
      <FloatingOrb
        size={400}
        color="linear-gradient(135deg, #06b6d4, #3b82f6)"
        top="30%"
        left="80%"
        delay={2}
      />
      <FloatingOrb
        size={350}
        color="linear-gradient(135deg, #f472b6, #c084fc)"
        top="70%"
        left="10%"
        delay={4}
      />

      {/* ─── HERO ─── */}
      <section className="relative flex flex-col items-center justify-center text-center px-6 pt-24 pb-20 md:pt-36 md:pb-28">
        {/* Badge */}
        <div
          className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full text-sm font-medium 
          bg-indigo-50 text-indigo-700 border border-indigo-200
          dark:bg-indigo-950/40 dark:text-indigo-300 dark:border-indigo-800
          animate-fadeIn"
          style={{ animationDelay: "0.1s", animationFillMode: "both" }}
        >
          <Sparkles className="w-4 h-4" />
          Open-source React UI library
        </div>

        {/* Heading */}
        <h1
          className="text-5xl md:text-7xl font-extrabold tracking-tight leading-tight max-w-4xl 
          bg-gradient-to-br from-gray-900 via-indigo-900 to-indigo-600 
          dark:from-white dark:via-indigo-200 dark:to-indigo-400 
          bg-clip-text text-transparent
          animate-fadeIn"
          style={{ animationDelay: "0.2s", animationFillMode: "both" }}
        >
          Build beautiful UIs
          <br />
          with <span className="text-indigo-600 dark:text-indigo-400">Ease</span>
        </h1>

        {/* Subtitle */}
        <p
          className="mt-6 text-lg md:text-xl text-gray-500 dark:text-gray-400 max-w-2xl leading-relaxed
          animate-fadeIn"
          style={{ animationDelay: "0.35s", animationFillMode: "both" }}
        >
          A modern, animated React component library with GSAP-powered
          interactions, CVA variants, and dark mode — designed to make your
          interfaces feel alive.
        </p>

        {/* CTA buttons */}
        <div
          className="flex flex-col sm:flex-row items-center gap-4 mt-10
          animate-fadeIn"
          style={{ animationDelay: "0.5s", animationFillMode: "both" }}
        >
          <Button
            variant="primary"
            size="lg"
            animation="none"
            hoverAnimation="jiggle"
            onClick={() => navigate("/components/button")}
            className="gap-2 text-base"
          >
            Get Started
            <ArrowRight className="w-4 h-4" />
          </Button>

          <a
            href="https://github.com/Devendradhote001/Easeui-project"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button
              variant="outline"
              size="lg"
              animation="none"
              hoverAnimation="jiggle"
              className="gap-2 text-base"
            >
              <Github className="w-4 h-4" />
              GitHub
            </Button>
          </a>
        </div>

        {/* Install command */}
        <div
          className="mt-8 flex items-center gap-3 px-5 py-3 rounded-xl font-mono text-sm
          bg-gray-950 text-gray-300 border border-gray-800
          animate-fadeIn cursor-pointer group"
          style={{ animationDelay: "0.65s", animationFillMode: "both" }}
          onClick={handleCopy}
          title="Click to copy"
        >
          <span className="text-indigo-400">$</span>
          <span>{installCmd}</span>
          {copied ? (
            <Check className="w-4 h-4 text-green-400 transition-all" />
          ) : (
            <Copy className="w-4 h-4 text-gray-500 group-hover:text-gray-300 transition-colors" />
          )}
        </div>
      </section>

      {/* ─── FEATURES ─── */}
      <section
        id="features"
        ref={(el) => {
          sectionRefs.current["features"] = el;
        }}
        className={`relative max-w-6xl mx-auto px-6 py-20 ${sectionClass("features")}`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Why <span className="text-indigo-600 dark:text-indigo-400">EaseUI</span>?
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Every feature is designed to help you ship faster while keeping your
            UI polished and accessible.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, i) => (
            <div
              key={feature.title}
              className="group relative p-6 rounded-2xl border border-gray-200 dark:border-gray-800 
                bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm
                hover:border-indigo-300 dark:hover:border-indigo-700
                hover:shadow-lg hover:shadow-indigo-100 dark:hover:shadow-indigo-950/30
                transition-all duration-300 hover:-translate-y-1"
              style={{
                animationDelay: `${i * 0.1}s`,
                animationFillMode: "both",
              }}
            >
              <div
                className="w-12 h-12 rounded-xl flex items-center justify-center mb-4
                bg-indigo-50 text-indigo-600 
                dark:bg-indigo-950/50 dark:text-indigo-400
                group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/50
                transition-colors duration-300"
              >
                {feature.icon}
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-2">
                {feature.title}
              </h3>
              <p className="text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ─── COMPONENTS SHOWCASE ─── */}
      <section
        id="components"
        ref={(el) => {
          sectionRefs.current["components"] = el;
        }}
        className={`relative max-w-6xl mx-auto px-6 py-20 ${sectionClass("components")}`}
      >
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Component Library
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Explore our growing collection of beautifully crafted, animated
            components.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {components.map((comp, i) => (
            <div
              key={comp.name}
              onClick={() => navigate(comp.path)}
              className="group cursor-pointer p-5 rounded-2xl border border-gray-200 dark:border-gray-800
                bg-white/60 dark:bg-gray-900/60 backdrop-blur-sm
                hover:border-indigo-300 dark:hover:border-indigo-700
                hover:shadow-lg hover:shadow-indigo-100 dark:hover:shadow-indigo-950/30
                transition-all duration-300 hover:-translate-y-1"
              style={{
                animationDelay: `${i * 0.08}s`,
                animationFillMode: "both",
              }}
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl">{comp.icon}</span>
                <div className="flex-1">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">
                      {comp.name}
                    </h3>
                    <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-indigo-500 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="mt-1 text-sm text-gray-500 dark:text-gray-400 leading-relaxed">
                    {comp.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button
            variant="outline"
            size="default"
            animation="none"
            hoverAnimation="jiggle"
            onClick={() => navigate("/components/button")}
            className="gap-2"
          >
            View All Components
            <ArrowRight className="w-4 h-4" />
          </Button>
        </div>
      </section>

      {/* ─── CODE PREVIEW ─── */}
      <section
        id="quickstart"
        ref={(el) => {
          sectionRefs.current["quickstart"] = el;
        }}
        className={`relative max-w-4xl mx-auto px-6 py-20 ${sectionClass("quickstart")}`}
      >
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white">
            Quick Start
          </h2>
          <p className="mt-4 text-gray-500 dark:text-gray-400 max-w-xl mx-auto">
            Get up and running in under a minute.
          </p>
        </div>

        <div className="rounded-2xl overflow-hidden border border-gray-800 bg-gray-950 shadow-2xl shadow-indigo-950/20">
          {/* Window header */}
          <div className="flex items-center gap-2 px-4 py-3 border-b border-gray-800 bg-gray-900">
            <div className="w-3 h-3 rounded-full bg-red-500" />
            <div className="w-3 h-3 rounded-full bg-yellow-500" />
            <div className="w-3 h-3 rounded-full bg-green-500" />
            <span className="ml-3 text-xs text-gray-500 font-mono">
              App.tsx
            </span>
          </div>
          {/* Code */}
          <pre className="p-6 text-sm leading-relaxed overflow-x-auto">
            <code>
              <span className="text-purple-400">import</span>
              <span className="text-gray-300">{" { "}</span>
              <span className="text-yellow-300">Button</span>
              <span className="text-gray-300">{", "}</span>
              <span className="text-yellow-300">Card</span>
              <span className="text-gray-300">{", "}</span>
              <span className="text-yellow-300">Modal</span>
              <span className="text-gray-300">{" } "}</span>
              <span className="text-purple-400">from</span>
              <span className="text-green-400"> 'dev-ease-ui'</span>
              <span className="text-gray-300">;</span>
              {"\n"}
              <span className="text-purple-400">import</span>
              <span className="text-green-400"> 'dev-ease-ui/style.css'</span>
              <span className="text-gray-300">;</span>
              {"\n\n"}
              <span className="text-purple-400">export default</span>
              <span className="text-blue-400"> function</span>
              <span className="text-yellow-300"> App</span>
              <span className="text-gray-300">() {"{"}</span>
              {"\n"}
              <span className="text-gray-300">{"  "}</span>
              <span className="text-purple-400">return</span>
              <span className="text-gray-300"> (</span>
              {"\n"}
              <span className="text-gray-500">{"    "}</span>
              <span className="text-blue-300">{"<"}</span>
              <span className="text-red-400">Button</span>
              {"\n"}
              <span className="text-gray-300">{"      "}</span>
              <span className="text-cyan-300">variant</span>
              <span className="text-gray-300">=</span>
              <span className="text-green-400">"primary"</span>
              {"\n"}
              <span className="text-gray-300">{"      "}</span>
              <span className="text-cyan-300">animation</span>
              <span className="text-gray-300">=</span>
              <span className="text-green-400">"scaleIn"</span>
              {"\n"}
              <span className="text-gray-300">{"      "}</span>
              <span className="text-cyan-300">hoverAnimation</span>
              <span className="text-gray-300">=</span>
              <span className="text-green-400">"jiggle"</span>
              {"\n"}
              <span className="text-blue-300">{"    >"}</span>
              {"\n"}
              <span className="text-gray-300">{"      "}Click me ✨</span>
              {"\n"}
              <span className="text-blue-300">{"    </"}</span>
              <span className="text-red-400">Button</span>
              <span className="text-blue-300">{">"}</span>
              {"\n"}
              <span className="text-gray-300">{"  )"}</span>
              {"\n"}
              <span className="text-gray-300">{"}"}</span>
            </code>
          </pre>
        </div>
      </section>

      {/* ─── CTA ─── */}
      <section
        id="cta"
        ref={(el) => {
          sectionRefs.current["cta"] = el;
        }}
        className={`relative max-w-4xl mx-auto px-6 py-20 mb-10 ${sectionClass("cta")}`}
      >
        <div
          className="relative rounded-3xl overflow-hidden p-12 md:p-16 text-center
          bg-gradient-to-br from-indigo-600 via-indigo-700 to-purple-700
          shadow-2xl shadow-indigo-500/25"
        >
          {/* Decorative glow */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.15),transparent_50%)]" />

          <h2 className="relative text-3xl md:text-4xl font-bold text-white mb-4">
            Ready to build something amazing?
          </h2>
          <p className="relative text-indigo-200 mb-8 max-w-lg mx-auto">
            Start using EaseUI today and give your React apps the premium look
            and feel they deserve.
          </p>
          <div className="relative flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              variant="dark"
              size="lg"
              animation="none"
              hoverAnimation="jiggle"
              onClick={() => navigate("/components/button")}
              className="gap-2 text-base bg-white text-indigo-700 hover:bg-gray-100"
            >
              Explore Components
              <ArrowRight className="w-4 h-4" />
            </Button>
            <a
              href="https://www.npmjs.com/package/dev-ease-ui"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Button
                variant="outline"
                size="lg"
                animation="none"
                hoverAnimation="jiggle"
                className="gap-2 text-base border-white/30 text-white hover:bg-white/10"
              >
                <Package className="w-4 h-4" />
                View on npm
              </Button>
            </a>
          </div>
        </div>
      </section>

      {/* ─── FOOTER ─── */}
      <footer className="border-t border-gray-200 dark:border-gray-800 py-8 px-6">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-lg text-gray-900 dark:text-white">
              EaseUI
            </span>
            <span className="text-sm text-gray-400">
              v1.0.6
            </span>
          </div>
        
          <a
            href="https://github.com/Devendradhote001/Easeui-project"
            target="_blank"
            rel="noopener noreferrer"
            className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
          >
            <Github className="w-5 h-5" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default HomePage;
