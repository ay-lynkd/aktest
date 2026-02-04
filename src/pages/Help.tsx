import { useState } from 'react';
import { Sidebar } from '../components/layout/Sidebar';
import { Input } from '../components/ui/Input';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { Search, ChevronDown, MessageCircle, FileText, Shield, CreditCard, Home, Calendar } from 'lucide-react';

const faqCategories = [
  {
    icon: Home,
    title: 'Getting Started',
    questions: [
      { q: 'How do I create an account?', a: 'You can create an account by clicking the "Sign up" button and filling in your details. You can also sign up using Google or GitHub.' },
      { q: 'How do I search for spaces?', a: 'Use the search bar on the homepage or go to the Search page. You can filter by location, type, price, and more.' },
      { q: 'What types of spaces can I book?', a: 'We offer hotels, homes, coworking spaces, shops, event venues, warehouses, parking, billboards, land, and studios.' },
    ],
  },
  {
    icon: CreditCard,
    title: 'Payments & Pricing',
    questions: [
      { q: 'How do payments work?', a: 'Payments are processed securely through our platform. You can pay with credit card, debit card, or bank transfer.' },
      { q: 'What fees are charged?', a: 'We charge a service fee of 10% on top of the booking amount. This covers platform maintenance and support.' },
      { q: 'Can I get a refund?', a: 'Refund policies vary by host. Check the cancellation policy on each listing before booking.' },
    ],
  },
  {
    icon: Calendar,
    title: 'Bookings & Reservations',
    questions: [
      { q: 'How do I modify a booking?', a: 'Go to your Bookings page and click on the booking you want to modify. Some changes may require host approval.' },
      { q: 'What is instant book?', a: 'Instant book allows you to book immediately without waiting for host approval. Look for the "Instant" badge on listings.' },
      { q: 'How do I cancel a booking?', a: 'Go to your Bookings page, select the booking, and click "Cancel". Cancellation fees may apply based on the policy.' },
    ],
  },
  {
    icon: Shield,
    title: 'Trust & Safety',
    questions: [
      { q: 'Is my payment secure?', a: 'Yes, all payments are processed through secure, encrypted connections. We never store your full card details.' },
      { q: 'What if something goes wrong?', a: 'Our support team is available 24/7. Contact us through the messaging system or email support@bookanyspace.com' },
      { q: 'Are hosts verified?', a: 'Yes, all hosts go through a verification process. Look for the "Verified" badge on their profile.' },
    ],
  },
];

export function Help() {
  const [searchQuery, setSearchQuery] = useState('');
  const [expandedQuestion, setExpandedQuestion] = useState<string | null>(null);
  

  const filteredFAQs = searchQuery
    ? faqCategories.flatMap(cat => 
        cat.questions.filter(q => 
          q.q.toLowerCase().includes(searchQuery.toLowerCase()) ||
          q.a.toLowerCase().includes(searchQuery.toLowerCase())
        ).map(q => ({ ...q, category: cat.title }))
      )
    : [];

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <Sidebar className="hidden lg:flex" />
      
      <main className="flex-1 overflow-y-auto">
        <div className="max-w-4xl mx-auto p-6 lg:p-8">
          <h1 className="text-2xl font-bold text-[var(--text-primary)] mb-2">
            Help Center
          </h1>
          <p className="text-[var(--text-secondary)] mb-8">
            Find answers to common questions or contact our support team
          </p>

          {/* Search */}
          <div className="relative mb-8">
            <div className="absolute left-4 top-0 bottom-0 flex items-center justify-center pointer-events-none">
              <Search className="w-5 h-5 text-[var(--text-tertiary)]" />
            </div>
            <input
              type="text"
              placeholder="Search for answers..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-12 pr-4 py-4 bg-[var(--bg-elevated)] border border-[var(--border-primary)] rounded-xl text-lg focus:outline-none focus:border-accent-500"
            />
          </div>

          {/* Quick Contact */}
          <div className="grid sm:grid-cols-2 gap-4 mb-8">
            <div className="bg-accent-50 dark:bg-accent-900/20 rounded-xl p-6">
              <div className="w-12 h-12 rounded-xl bg-accent-100 dark:bg-accent-800 flex items-center justify-center mb-4">
                <MessageCircle className="w-6 h-6 text-accent-600" />
              </div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-1">
                Contact Support
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                Get help from our support team
              </p>
              <Button size="sm">Start Chat</Button>
            </div>
            <div className="bg-[var(--bg-secondary)] rounded-xl p-6">
              <div className="w-12 h-12 rounded-xl bg-[var(--bg-tertiary)] flex items-center justify-center mb-4">
                <FileText className="w-6 h-6 text-[var(--text-secondary)]" />
              </div>
              <h3 className="font-semibold text-[var(--text-primary)] mb-1">
                Documentation
              </h3>
              <p className="text-sm text-[var(--text-secondary)] mb-4">
                Browse our detailed guides
              </p>
              <Button variant="secondary" size="sm">View Docs</Button>
            </div>
          </div>

          {/* FAQ */}
          {searchQuery ? (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                Search Results ({filteredFAQs.length})
              </h2>
              {filteredFAQs.length === 0 ? (
                <p className="text-[var(--text-secondary)]">
                  No results found. Try a different search term.
                </p>
              ) : (
                filteredFAQs.map((item, i) => (
                  <FAQItem
                    key={i}
                    question={item.q}
                    answer={item.a}
                    category={item.category}
                    isOpen={expandedQuestion === item.q}
                    onToggle={() => setExpandedQuestion(expandedQuestion === item.q ? null : item.q)}
                  />
                ))
              )}
            </div>
          ) : (
            <div className="space-y-8">
              {faqCategories.map((category, catIndex) => (
                <div key={catIndex}>
                  <div className="flex items-center gap-2 mb-4">
                    <category.icon className="w-5 h-5 text-accent-600" />
                    <h2 className="text-lg font-semibold text-[var(--text-primary)]">
                      {category.title}
                    </h2>
                  </div>
                  <div className="space-y-2">
                    {category.questions.map((item, qIndex) => (
                      <FAQItem
                        key={qIndex}
                        question={item.q}
                        answer={item.a}
                        isOpen={expandedQuestion === `${catIndex}-${qIndex}`}
                        onToggle={() => setExpandedQuestion(expandedQuestion === `${catIndex}-${qIndex}` ? null : `${catIndex}-${qIndex}`)}
                      />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Contact Form */}
          <div className="mt-12 pt-8 border-t border-[var(--border-primary)]">
            <h2 className="text-lg font-semibold text-[var(--text-primary)] mb-4">
              Still need help?
            </h2>
            <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] p-6">
              <div className="grid md:grid-cols-2 gap-4 mb-4">
                <Input label="Name" placeholder="Your name" />
                <Input label="Email" type="email" placeholder="your@email.com" />
              </div>
              <div className="mb-4">
                <label className="block text-sm font-medium text-[var(--text-secondary)] mb-1.5">
                  Message
                </label>
                <textarea
                  rows={4}
                  placeholder="Describe your issue..."
                  className="w-full bg-[var(--bg-secondary)] border border-[var(--border-secondary)] rounded-lg px-4 py-3 text-sm focus:outline-none focus:border-accent-500"
                />
              </div>
              <div className="flex items-center gap-2 mb-4">
                <input type="file" id="attachment" className="hidden" />
                <label 
                  htmlFor="attachment"
                  className="text-sm text-accent-600 hover:underline cursor-pointer"
                >
                  Attach a file
                </label>
              </div>
              <Button>Send Message</Button>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}

function FAQItem({ 
  question, 
  answer, 
  category,
  isOpen, 
  onToggle 
}: { 
  question: string; 
  answer: string;
  category?: string;
  isOpen: boolean; 
  onToggle: () => void;
}) {
  return (
    <div className="bg-[var(--bg-elevated)] rounded-xl border border-[var(--border-primary)] overflow-hidden">
      <button
        onClick={onToggle}
        className="w-full flex items-center justify-between p-4 text-left hover:bg-[var(--bg-secondary)] transition-colors"
      >
        <div>
          {category && (
            <Badge variant="neutral" size="sm" className="mb-1">
              {category}
            </Badge>
          )}
          <p className="font-medium text-[var(--text-primary)]">{question}</p>
        </div>
        <ChevronDown className={`w-5 h-5 text-[var(--text-tertiary)] transition-transform ${isOpen ? 'rotate-180' : ''}`} />
      </button>
      {isOpen && (
        <div className="px-4 pb-4">
          <p className="text-[var(--text-secondary)] leading-relaxed">
            {answer}
          </p>
        </div>
      )}
    </div>
  );
}
