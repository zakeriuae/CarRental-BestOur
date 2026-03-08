import { useState } from "react";
import { ArrowLeft, Search } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { faqData } from "@/data/mockData";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/customer/Header";
import BottomNav from "@/components/customer/BottomNav";
import { PageTransition, FadeIn, StaggerContainer, StaggerItem } from "@/components/animations/MotionWrappers";

const categoryIcons: Record<string, string> = {
  "Accidents": "🚨",
  "Booking & Requirements": "📋",
  "Pricing, Insurance & Fines": "💰",
};

const Support = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [showAll, setShowAll] = useState(false);

  const filteredFaq = faqData
    .map((cat) => ({
      ...cat,
      questions: cat.questions.filter(
        (q) =>
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase())
      ),
    }))
    .filter((cat) => cat.questions.length > 0);

  const displayedFaq = showAll ? filteredFaq : filteredFaq.slice(0, 2);

  return (
    <div className="min-h-screen bg-background pb-20 md:pb-6">
      <Header />
      <PageTransition>
        <div className="max-w-3xl mx-auto px-4 md:px-6 pt-4 pb-20">
          <FadeIn>
            <h1 className="text-xl font-bold text-foreground mb-1">Support & FAQ</h1>
            <p className="text-sm text-muted-foreground mb-4">Find answers to common questions</p>
          </FadeIn>

          <FadeIn delay={0.1}>
            <div className="relative mb-6">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search questions..." value={searchQuery} onChange={(e) => setSearchQuery(e.target.value)} className="pl-10" />
            </div>
          </FadeIn>

          <StaggerContainer>
            {displayedFaq.map((cat) => (
              <StaggerItem key={cat.category}>
                <div className="mb-6">
                  <h2 className="text-base font-bold text-foreground mb-2 flex items-center gap-2">
                    <span>{categoryIcons[cat.category] || "❓"}</span>
                    {cat.category}
                  </h2>
                  <Accordion type="single" collapsible>
                    {cat.questions.map((q, i) => (
                      <AccordionItem key={i} value={`${cat.category}-${i}`}>
                        <AccordionTrigger className="text-sm text-left">{q.q}</AccordionTrigger>
                        <AccordionContent className="text-sm text-muted-foreground">{q.a}</AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </StaggerItem>
            ))}
          </StaggerContainer>

          {filteredFaq.length > 2 && !showAll && (
            <FadeIn delay={0.3}>
              <button onClick={() => setShowAll(true)} className="text-sm text-accent font-medium">
                Show more categories
              </button>
            </FadeIn>
          )}

          {filteredFaq.length === 0 && (
            <FadeIn className="text-center py-8 text-muted-foreground">
              <p>No results found for "{searchQuery}"</p>
            </FadeIn>
          )}
        </div>
      </PageTransition>
      <BottomNav />
    </div>
  );
};

export default Support;
