import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export interface FaqItem {
  category: string;
  question: string;
  answer: string;
}

export function FaqSection({
  items,
  grouped = false,
}: {
  items: FaqItem[];
  grouped?: boolean;
}) {
  if (!grouped) {
    return (
      <Accordion type="single" collapsible className="w-full">
        {items.map((item) => (
          <AccordionItem key={item.question} value={item.question}>
            <AccordionTrigger>{item.question}</AccordionTrigger>
            <AccordionContent>{item.answer}</AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
    );
  }

  const categories = Array.from(new Set(items.map((item) => item.category)));

  return (
    <div className="space-y-10">
      {categories.map((category) => {
        const categoryItems = items.filter((item) => item.category === category);
        return (
          <div key={category}>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-accent">
              {category}
            </h3>
            <Accordion type="single" collapsible className="mt-3 w-full">
              {categoryItems.map((item) => (
                <AccordionItem key={item.question} value={item.question}>
                  <AccordionTrigger>{item.question}</AccordionTrigger>
                  <AccordionContent>{item.answer}</AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        );
      })}
    </div>
  );
}
