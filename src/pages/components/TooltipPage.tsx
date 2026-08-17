import { Tooltip } from "@/components";
import { Button } from "@/components";
import ComponentDemo from "../ComponentsDemo";
import PropsTable from "@/components/Personal/PropsTable";
import { Info, AlertCircle, CheckCircle, Trash2 } from "lucide-react";

export default function TooltipPage() {
  const positionCode = `import { Tooltip } from "@/components";

<Tooltip content="Top position" position="top">
  <Button>Hover me</Button>
</Tooltip>`;

  const darkVariantCode = `import { Tooltip } from "@/components";

<Tooltip content="Dark tooltip" variant="dark">
  <Button variant="primary" size="sm">
    Dark
  </Button>
</Tooltip>`;

  const lightVariantCode = `import { Tooltip } from "@/components";

<Tooltip content="Light tooltip" variant="light">
  <Button variant="outline" size="sm">
    Light
  </Button>
</Tooltip>`;

  const primaryVariantCode = `import { Tooltip } from "@/components";

<Tooltip content="Primary tooltip" variant="primary">
  <Button variant="primary" size="sm">
    Primary
  </Button>
</Tooltip>`;

  const successVariantCode = `import { Tooltip } from "@/components";

<Tooltip content="Success message" variant="success">
  <Button variant="ok" size="sm">
    Success
  </Button>
</Tooltip>`;

  const warningVariantCode = `import { Tooltip } from "@/components";

<Tooltip content="Warning message" variant="warning">
  <Button className="bg-yellow-500 hover:bg-yellow-600 text-white" size="sm">
    Warning
  </Button>
</Tooltip>`;

  const errorVariantCode = `import { Tooltip } from "@/components";

<Tooltip content="Error message" variant="error">
  <Button variant="destructive" size="sm">
    Error
  </Button>
</Tooltip>`;

  const customContent = `import { Tooltip } from "@/components";
import { AlertCircle } from "lucide-react";

<Tooltip
  content={
    <div className="flex items-center gap-2">
      <AlertCircle size={16} />
      <span>Hover for help</span>
    </div>
  }
>
  <Button>Help Icon</Button>
</Tooltip>`;

  const propsData = [
    {
      prop: "content",
      type: "React.ReactNode",
      default: "-",
      description: "The content to display in the tooltip",
    },
    {
      prop: "children",
      type: "React.ReactNode",
      default: "-",
      description: "The element that triggers the tooltip on hover",
    },
    {
      prop: "position",
      type: '"top" | "bottom" | "left" | "right"',
      default: '"top"',
      description: "Position of the tooltip relative to the trigger element",
    },
    {
      prop: "variant",
      type: '"dark" | "light" | "primary" | "success" | "warning" | "error"',
      default: '"dark"',
      description: "Color variant of the tooltip",
    },
    {
      prop: "size",
      type: '"sm" | "md" | "lg"',
      default: '"md"',
      description: "Size of the tooltip (affects padding and font size)",
    },
    {
      prop: "delay",
      type: "number",
      default: "200",
      description: "Delay in milliseconds before showing the tooltip on hover",
    },
    {
      prop: "hasArrow",
      type: "boolean",
      default: "true",
      description: "Whether to show the arrow pointer on the tooltip",
    },
    {
      prop: "disabled",
      type: "boolean",
      default: "false",
      description: "Disable the tooltip from showing",
    },
    {
      prop: "className",
      type: "string",
      default: "-",
      description: "Additional CSS classes to apply to the tooltip",
    },
  ];

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-12">
      <header className="space-y-2">
        <p
          className="text-4xl font-bold tracking-tight"
          style={{ color: "var(--text-color)" }}
        >
          Tooltip
        </p>
        <p className="text-lg text-gray-600">
          A small popup that displays additional information when you hover over an element.
        </p>
      </header>

      {/* Positions Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Positions</h2>
        <ComponentDemo code={positionCode}>
          <div className="grid grid-cols-2 gap-8 p-8">
            <div className="flex justify-center items-center h-32">
              <Tooltip content="Top position" position="top">
                <Button variant="primary" size="sm">
                  Top
                </Button>
              </Tooltip>
            </div>

            <div className="flex justify-center items-center h-32">
              <Tooltip content="Bottom position" position="bottom">
                <Button variant="primary" size="sm">
                  Bottom
                </Button>
              </Tooltip>
            </div>

            <div className="flex justify-center items-center h-32">
              <Tooltip content="Left position" position="left">
                <Button variant="primary" size="sm">
                  Left
                </Button>
              </Tooltip>
            </div>

            <div className="flex justify-center items-center h-32">
              <Tooltip content="Right position" position="right">
                <Button variant="primary" size="sm">
                  Right
                </Button>
              </Tooltip>
            </div>
          </div>
        </ComponentDemo>
      </section>

      {/* Color Variants Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Color Variants</h2>
        <div className="space-y-6">
          {/* Dark Variant */}
          <ComponentDemo code={darkVariantCode}>
            <Tooltip content="Dark tooltip" variant="dark">
              <Button variant="primary" size="sm">
                Dark
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Light Variant */}
          <ComponentDemo code={lightVariantCode}>
            <Tooltip content="Light tooltip" variant="light">
              <Button variant="outline" size="sm">
                Light
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Primary Variant */}
          <ComponentDemo code={primaryVariantCode}>
            <Tooltip content="Primary tooltip" variant="primary">
              <Button variant="primary" size="sm">
                Primary
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Success Variant */}
          <ComponentDemo code={successVariantCode}>
            <Tooltip content="Success message" variant="success">
              <Button variant="ok" size="sm">
                Success
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Warning Variant */}
          <ComponentDemo code={warningVariantCode}>
            <Tooltip content="Warning message" variant="warning">
              <Button className="bg-yellow-500 hover:bg-yellow-600 text-white" size="sm">
                Warning
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Error Variant */}
          <ComponentDemo code={errorVariantCode}>
            <Tooltip content="Error message" variant="error">
              <Button variant="destructive" size="sm">
                Error
              </Button>
            </Tooltip>
          </ComponentDemo>
        </div>
      </section>

      {/* Delay Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Show Delay</h2>
        <div className="space-y-6">
          {/* No Delay */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="Appears instantly" delay={0}>
  <Button variant="primary" size="sm">
    No Delay
  </Button>
</Tooltip>`}>
            <Tooltip content="Appears instantly" delay={0}>
              <Button variant="primary" size="sm">
                No Delay
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* 300ms Delay */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="Appears after 300ms" delay={300}>
  <Button variant="primary" size="sm">
    300ms Delay
  </Button>
</Tooltip>`}>
            <Tooltip content="Appears after 300ms" delay={300}>
              <Button variant="primary" size="sm">
                300ms Delay
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* 500ms Delay */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="Appears after 500ms" delay={500}>
  <Button variant="primary" size="sm">
    500ms Delay
  </Button>
</Tooltip>`}>
            <Tooltip content="Appears after 500ms" delay={500}>
              <Button variant="primary" size="sm">
                500ms Delay
              </Button>
            </Tooltip>
          </ComponentDemo>
        </div>
      </section>

      {/* Size Variants Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Size Variants</h2>
        <div className="space-y-6">
          {/* Small Size */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="Small tooltip" size="sm" variant="primary">
  <Button variant="primary" size="sm">
    Small
  </Button>
</Tooltip>`}>
            <Tooltip content="Small tooltip" size="sm" variant="primary">
              <Button variant="primary" size="sm">
                Small
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Medium Size */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="Medium tooltip" size="md" variant="primary">
  <Button variant="primary" size="sm">
    Medium
  </Button>
</Tooltip>`}>
            <Tooltip content="Medium tooltip" size="md" variant="primary">
              <Button variant="primary" size="sm">
                Medium
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Large Size */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="Large tooltip with more text here" size="lg" variant="primary">
  <Button variant="primary" size="sm">
    Large
  </Button>
</Tooltip>`}>
            <Tooltip content="Large tooltip with more text here" size="lg" variant="primary">
              <Button variant="primary" size="sm">
                Large
              </Button>
            </Tooltip>
          </ComponentDemo>
        </div>
      </section>

      {/* Arrow Control Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Arrow Control</h2>
        <div className="space-y-6">
          {/* With Arrow */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="With arrow" hasArrow={true} variant="dark">
  <Button variant="primary" size="sm">
    With Arrow
  </Button>
</Tooltip>`}>
            <Tooltip content="With arrow" hasArrow={true} variant="dark">
              <Button variant="primary" size="sm">
                With Arrow
              </Button>
            </Tooltip>
          </ComponentDemo>

          {/* Without Arrow */}
          <ComponentDemo code={`import { Tooltip } from "@/components";

<Tooltip content="Without arrow" hasArrow={false} variant="dark">
  <Button variant="primary" size="sm">
    No Arrow
  </Button>
</Tooltip>`}>
            <Tooltip content="Without arrow" hasArrow={false} variant="dark">
              <Button variant="primary" size="sm">
                No Arrow
              </Button>
            </Tooltip>
          </ComponentDemo>
        </div>
      </section>

      {/* Custom Content Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">Custom Content</h2>
        <ComponentDemo code={customContent}>
          <div className="flex gap-4 p-8 flex-wrap">
            <Tooltip
              content={
                <div className="flex items-center gap-2">
                  <Info size={16} />
                  <span>Information tooltip</span>
                </div>
              }
              variant="primary"
            >
              <Button variant="primary" size="sm">
                <Info size={16} />
              </Button>
            </Tooltip>

            <Tooltip
              content={
                <div className="flex items-center gap-2">
                  <CheckCircle size={16} />
                  <span>Successfully saved</span>
                </div>
              }
              variant="success"
            >
              <Button variant="ok" size="sm">
                <CheckCircle size={16} />
              </Button>
            </Tooltip>

            <Tooltip
              content={
                <div className="flex items-center gap-2">
                  <AlertCircle size={16} />
                  <span>This action cannot be undone</span>
                </div>
              }
              variant="error"
              position="bottom"
            >
              <Button variant="destructive" size="sm">
                <Trash2 size={16} />
              </Button>
            </Tooltip>
          </div>
        </ComponentDemo>
      </section>

      {/* API Reference Section */}
      <section className="space-y-4">
        <h2 className="text-2xl font-semibold">API Reference</h2>
        <PropsTable data={propsData} />
      </section>
    </div>
  );
}
