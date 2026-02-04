import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Sidebar } from '../components/layout/Sidebar';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { EmptyState } from '../components/ui/EmptyState';
import { mockEnquiries } from '../data/mockAssets';
import { Search, Send, Paperclip, ChevronLeft } from 'lucide-react';

export function Messages() {
  const [selectedEnquiry, setSelectedEnquiry] = useState(mockEnquiries[0]);
  const [messageInput, setMessageInput] = useState('');

  return (
    <div className="flex h-screen bg-[var(--bg-primary)]">
      <Sidebar className="hidden lg:flex" />
      
      <main className="flex-1 overflow-hidden">
        <div className="h-full flex">
          {/* Conversation List */}
          <div className={`w-full md:w-80 border-r border-[var(--border-primary)] flex flex-col ${selectedEnquiry ? 'hidden md:flex' : 'flex'}`}>
            <div className="p-4 border-b border-[var(--border-primary)]">
              <h1 className="text-xl font-bold text-[var(--text-primary)] mb-4">Messages</h1>
              <div className="relative">
                <div className="absolute left-3 top-0 bottom-0 flex items-center justify-center pointer-events-none">
                  <Search className="w-4 h-4 text-[var(--text-tertiary)]" />
                </div>
                <input
                  type="text"
                  placeholder="Search messages..."
                  className="w-full pl-9 pr-4 py-2 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-lg text-sm focus:outline-none focus:border-accent-500"
                />
              </div>
            </div>
            
            <div className="flex-1 overflow-y-auto">
              {mockEnquiries.map((enquiry) => (
                <button
                  key={enquiry.id}
                  onClick={() => setSelectedEnquiry(enquiry)}
                  className={`w-full p-4 text-left border-b border-[var(--border-primary)] transition-colors ${
                    selectedEnquiry?.id === enquiry.id
                      ? 'bg-accent-50 dark:bg-accent-900/20'
                      : 'hover:bg-[var(--bg-secondary)]'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 rounded-lg bg-[var(--bg-tertiary)] flex-shrink-0 overflow-hidden">
                      <img
                        src={enquiry.asset.images[0]}
                        alt={enquiry.asset.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-medium text-[var(--text-primary)] truncate">
                          {enquiry.asset.title}
                        </p>
                        <span className="text-xs text-[var(--text-tertiary)] flex-shrink-0">
                          {new Date(enquiry.createdAt).toLocaleDateString(undefined, { month: 'short', day: 'numeric' })}
                        </span>
                      </div>
                      <p className="text-sm text-[var(--text-secondary)] truncate mt-1">
                        {enquiry.message}
                      </p>
                      <Badge size="sm" variant="warning" className="mt-2">
                        {enquiry.status}
                      </Badge>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Chat Area */}
          {selectedEnquiry ? (
            <div className="flex-1 flex flex-col">
              {/* Header */}
              <div className="p-4 border-b border-[var(--border-primary)] flex items-center gap-3">
                <button 
                  onClick={() => setSelectedEnquiry(null as unknown as typeof mockEnquiries[0])}
                  className="md:hidden p-2 -ml-2"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <div className="w-10 h-10 rounded-lg bg-[var(--bg-tertiary)] overflow-hidden">
                  <img
                    src={selectedEnquiry.asset.images[0]}
                    alt={selectedEnquiry.asset.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="font-medium text-[var(--text-primary)] truncate">
                    {selectedEnquiry.asset.title}
                  </p>
                  <p className="text-xs text-[var(--text-secondary)]">
                    {selectedEnquiry.asset.location.city}
                  </p>
                </div>
                <Link to={`/listing/${selectedEnquiry.asset.id}`}>
                  <Button variant="secondary" size="sm">View Space</Button>
                </Link>
              </div>

              {/* Asset Reference Card */}
              <div className="p-4 bg-[var(--bg-secondary)] border-b border-[var(--border-primary)]">
                <div className="flex gap-3">
                  <div className="w-16 h-16 rounded-lg bg-[var(--bg-tertiary)] overflow-hidden flex-shrink-0">
                    <img
                      src={selectedEnquiry.asset.images[0]}
                      alt={selectedEnquiry.asset.title}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[var(--text-primary)]">
                      {selectedEnquiry.asset.title}
                    </p>
                    <p className="text-sm text-[var(--text-secondary)]">
                      ${selectedEnquiry.asset.price.amount}/{selectedEnquiry.asset.price.unit}
                    </p>
                    <p className="text-sm text-[var(--text-tertiary)] mt-1">
                      {selectedEnquiry.message}
                    </p>
                  </div>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                <div className="flex justify-start">
                  <div className="max-w-[80%] bg-[var(--bg-secondary)] rounded-2xl rounded-tl-none px-4 py-3">
                    <p className="text-[var(--text-primary)]">
                      Hi, I'm interested in this space. Is it available for the dates I mentioned?
                    </p>
                    <span className="text-xs text-[var(--text-tertiary)] mt-1 block">
                      10:30 AM
                    </span>
                  </div>
                </div>
                <div className="flex justify-end">
                  <div className="max-w-[80%] bg-accent-600 rounded-2xl rounded-tr-none px-4 py-3">
                    <p className="text-white">
                      Thanks for your interest! Yes, the space is available. Would you like to schedule a viewing?
                    </p>
                    <span className="text-xs text-accent-100 mt-1 block">
                      11:15 AM
                    </span>
                  </div>
                </div>
              </div>

              {/* Input */}
              <div className="p-4 border-t border-[var(--border-primary)]">
                <div className="flex items-center gap-2">
                  <button className="p-2 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]">
                    <Paperclip className="w-5 h-5" />
                  </button>
                  <input
                    type="text"
                    placeholder="Type a message..."
                    value={messageInput}
                    onChange={(e) => setMessageInput(e.target.value)}
                    className="flex-1 bg-[var(--bg-secondary)] border border-[var(--border-primary)] rounded-full px-4 py-2 text-sm focus:outline-none focus:border-accent-500"
                  />
                  <Button size="sm" className="rounded-full">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex-1 hidden md:flex items-center justify-center">
              <EmptyState
                icon="inbox"
                title="Select a conversation"
                description="Choose a message from the list to view the conversation"
              />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
