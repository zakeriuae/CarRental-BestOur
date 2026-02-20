import { useState } from "react";
import { ArrowLeft, Search, MessageCircle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { faqData } from "@/data/mockData";
import { Input } from "@/components/ui/input";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import Header from "@/components/customer/Header";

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
    <div className="min-h-screen bg-background">
      <Header />

      <div className="px-4 pt-4 pb-20">
        <h1 className="text-xl font-bold text-foreground mb-1">Support & FAQ</h1>
        <p className="text-sm text-muted-foreground mb-4">Find answers to common questions</p>

        {/* Search */}
        <div className="relative mb-6">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search questions..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10"
          />
        </div>

        {/* FAQ Categories */}
        {displayedFaq.map((cat) => (
          <div key={cat.category} className="mb-6">
            <h2 className="text-base font-bold text-foreground mb-2 flex items-center gap-2">
              <MessageCircle className="h-4 w-4 text-accent" />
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
        ))}

        {filteredFaq.length > 2 && !showAll && (
          <button onClick={() => setShowAll(true)} className="text-sm text-accent font-medium">
            Show more categories
          </button>
        )}

        {filteredFaq.length === 0 && (
          <div className="text-center py-8 text-muted-foreground">
            <p>No results found for "{searchQuery}"</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Support;
