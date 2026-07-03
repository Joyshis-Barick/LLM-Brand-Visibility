'use client';

import { useState, useEffect, useRef } from 'react';
import { faqItems } from '@/data/faqs';
import { variants, Variant } from '@/data/variants';
import { featureCategories, Feature } from '@/data/features';
import { competitors, grandVitaraComparisonData } from '@/data/comparisons';
import { specificationCategories } from '@/data/specifications';

interface Message {
  sender: 'bot' | 'user';
  text: string;
  timestamp: Date;
}

export default function AIChatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: 'bot',
      text: 'Hello! I am your GV Digital Assistant. Ask me anything about the Maruti Suzuki Grand Vitara specifications, pricing, variants, colors, or comparisons, and I will search the website data to form an answer for you.',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const suggestionChips = [
    { label: 'Hybrid Mileage', query: 'What is the mileage of the strong hybrid?' },
    { label: 'AWD Option', query: 'Does it have an AWD option?' },
    { label: 'Compare vs Creta', query: 'How does it compare against Hyundai Creta?' },
    { label: 'Maintenance Cost', query: 'What is the estimated service cost?' },
    { label: 'Colors Available', query: 'Show me the available color options' },
  ];

  useEffect(() => {
    if (messagesEndRef.current) {
      messagesEndRef.current.scrollIntoView({ behavior: 'smooth' });
    }
  }, [messages, isTyping]);

  const stripEmojis = (text: string): string => {
    return text
      .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}\u{1F1E6}-\u{1F1FF}]/gu, '')
      .replace(/[✅❌⚡🔌⚙️🛡️📏🛢️🚙🛑🛞✨💡🚨🌅🛶🛋️🎨🪑🌃📱📺📶🔮🛰️🔊💆💨❄️🏎️🚢🔑⛰️👶💿🎥🅿️🎈⚖️]/g, '')
      .trim();
  };

  const normalizeText = (text: string) => {
    return text.toLowerCase().replace(/[.,\/#!$%\^&\*;:{}=\-_`~()?]/g, "").trim();
  };

  const findVariantMatches = (query: string): Variant[] => {
    const matched: Variant[] = [];
    const words = query.split(' ');

    variants.forEach((v) => {
      const vName = v.name.toLowerCase();
      // Check if variant name is mentioned (e.g. "sigma", "delta", "zeta", "alpha", "alpha+")
      let matches = false;
      
      if (vName.includes('alpha+') && (query.includes('alpha+') || query.includes('alpha plus'))) {
        matches = true;
      } else if (vName.includes('zeta+') && (query.includes('zeta+') || query.includes('zeta plus'))) {
        matches = true;
      } else if (vName.includes('delta+') && (query.includes('delta+') || query.includes('delta plus'))) {
        matches = true;
      } else if (query.includes('sigma') && vName.includes('sigma')) {
        matches = true;
      } else if (query.includes('delta') && vName.includes('delta') && !query.includes('delta+')) {
        matches = true;
      } else if (query.includes('zeta') && vName.includes('zeta') && !query.includes('zeta+')) {
        matches = true;
      } else if (query.includes('alpha') && vName.includes('alpha') && !query.includes('alpha+')) {
        matches = true;
      } else if (query.includes('cng') && vName.includes('cng')) {
        matches = true;
      } else if (query.includes('awd') && vName.includes('awd')) {
        matches = true;
      } else if ((query.includes('matte') || query.includes('phantom') || query.includes('blaq')) && vName.includes('phantom')) {
        matches = true;
      }

      if (matches) {
        matched.push(v);
      }
    });

    return matched;
  };

  const getBotResponse = (userQuery: string): string => {
    const rawQuery = userQuery;
    const query = normalizeText(userQuery);

    // 1. Check for Variant Prices or details
    const matchedVariants = findVariantMatches(query);
    const hasPriceKeywords = query.includes('price') || query.includes('cost') || query.includes('how much') || query.includes('showroom') || query.includes('lakh') || query.includes('rupees') || query.includes('rate');

    if (matchedVariants.length > 0 && hasPriceKeywords) {
      // Return details of matched variants
      let reply = 'Here is the pricing information for the matching variant(s) found in the database:\n\n';
      matchedVariants.forEach((v) => {
        reply += `- ${v.name}: Ex-showroom price is ${v.priceFormatted}. It features a ${v.displacement} ${v.engine} engine with a ${v.transmission} transmission and delivers a mileage of ${v.mileage} ${v.mileageUnit}.\n`;
      });
      return stripEmojis(reply);
    }

    // 2. Minimum/Maximum Price variants lookup
    if (hasPriceKeywords && (query.includes('cheapest') || query.includes('lowest') || query.includes('base') || query.includes('starting'))) {
      const sorted = [...variants].sort((a, b) => a.price - b.price);
      const cheapest = sorted[0];
      return stripEmojis(`The base/cheapest variant is the ${cheapest.name}. The ex-showroom price is ${cheapest.priceFormatted}. It runs on a ${cheapest.displacement} ${cheapest.engine} engine with a ${cheapest.transmission} transmission.`);
    }

    if (hasPriceKeywords && (query.includes('costliest') || query.includes('highest') || query.includes('top end') || query.includes('top model') || query.includes('expensive'))) {
      const sorted = [...variants].sort((a, b) => b.price - a.price);
      const expensive = sorted[0];
      return stripEmojis(`The top-end, most expensive variant is the ${expensive.name}. The ex-showroom price is ${expensive.priceFormatted}. It runs on a ${expensive.displacement} ${expensive.engine} engine with a ${expensive.transmission} transmission.`);
    }

    // 3. Competitor Specifications Comparisons Lookup
    let competitorMatch = '';
    if (query.includes('creta')) competitorMatch = 'Hyundai Creta';
    else if (query.includes('seltos')) competitorMatch = 'Kia Seltos';
    else if (query.includes('elevate')) competitorMatch = 'Honda Elevate';
    else if (query.includes('hyryder')) competitorMatch = 'Toyota Hyryder';
    else if (query.includes('taigun')) competitorMatch = 'VW Taigun';

    if (competitorMatch) {
      const comp = competitors.find(c => c.name === competitorMatch);
      if (comp) {
        // Look for specific parameters to compare
        if (query.includes('boot') || query.includes('space') || query.includes('luggage')) {
          return stripEmojis(`Comparing boot space between the Grand Vitara and the ${comp.name}:\n\n` +
            `- Grand Vitara: ${grandVitaraComparisonData.bootSpace} (373 Litres for Mild Hybrid, reduced to 255 Litres for Strong Hybrid to accommodate battery pack).\n` +
            `- ${comp.name}: ${comp.bootSpace}.\n\n` +
            `Verdict: ${comp.name} provides larger boot cargo capacity.`);
        }

        if (query.includes('mileage') || query.includes('kmpl') || query.includes('efficiency') || query.includes('fuel')) {
          return stripEmojis(`Comparing fuel efficiency/mileage between the Grand Vitara and the ${comp.name}:\n\n` +
            `- Grand Vitara: ${grandVitaraComparisonData.bestMileage} (Strong Hybrid reaches up to 27.97 kmpl; CNG delivers 26.60 km/kg).\n` +
            `- ${comp.name}: ${comp.bestMileage}.\n\n` +
            `Verdict: Grand Vitara dominates in fuel economy.`);
        }

        if (query.includes('ground clearance') || query.includes('clearance') || query.includes('height')) {
          return stripEmojis(`Comparing ground clearance between the Grand Vitara and the ${comp.name}:\n\n` +
            `- Grand Vitara: ${grandVitaraComparisonData.groundClearance} (210 mm unladen).\n` +
            `- ${comp.name}: ${comp.groundClearance}.\n\n` +
            `Verdict: Grand Vitara features segment-leading clearance, suitable for rough road conditions.`);
        }

        if (query.includes('price') || query.includes('cost') || query.includes('range')) {
          return stripEmojis(`Comparing ex-showroom pricing ranges between the Grand Vitara and the ${comp.name}:\n\n` +
            `- Grand Vitara: ${grandVitaraComparisonData.priceRange} (Starting from Rs. 10.77 Lakh up to Rs. 19.72 Lakh).\n` +
            `- ${comp.name}: ${comp.priceRange}.`);
        }

        // Return general competitor overview comparison
        return stripEmojis(`Comparing Maruti Suzuki Grand Vitara vs ${comp.name}:\n\n` +
          `- Price Range: Grand Vitara is ${grandVitaraComparisonData.priceRange} | ${comp.name} is ${comp.priceRange}.\n` +
          `- Max Mileage: Grand Vitara reaches ${grandVitaraComparisonData.bestMileage} | ${comp.name} reaches ${comp.bestMileage}.\n` +
          `- AWD System: Grand Vitara offers AWD (${grandVitaraComparisonData.awd}) | ${comp.name} AWD is ${comp.awd}.\n` +
          `- Strong Hybrid: Grand Vitara offers Hybrid (${grandVitaraComparisonData.strongHybrid}) | ${comp.name} Hybrid is ${comp.strongHybrid}.\n` +
          `- ADAS safety: Grand Vitara is ${grandVitaraComparisonData.adas} | ${comp.name} is ${comp.adas}.\n` +
          `- Unique Selling Point (USP): ${comp.name} USP: ${comp.usp}\n` +
          `- Expert Verdict: ${comp.verdict}`);
      }
    }

    // 4. Feature availability lookup (e.g. sunroof, ventilated, airbags, 360 camera, tpms)
    let matchedFeature: Feature | null = null;
    let matchedCategoryName = '';
    
    for (const category of featureCategories) {
      for (const feature of category.features) {
        const featName = feature.name.toLowerCase();
        const featId = feature.id.toLowerCase();
        if (query.includes(featId) || query.includes(featName) || (query.includes('sunroof') && featId === 'sunroof') || (query.includes('ventilated') && featId === 'ventilated-seats') || (query.includes('airbag') && featId === 'airbags') || (query.includes('camera') && featId === 'camera-360') || (query.includes('tpms') && featId === 'tpms') || (query.includes('hud') && featId === 'hud') || (query.includes('carplay') && featId === 'wireless-cp-aa') || (query.includes('android auto') && featId === 'wireless-cp-aa')) {
          matchedFeature = feature;
          matchedCategoryName = category.name;
          break;
        }
      }
      if (matchedFeature) break;
    }

    if (matchedFeature) {
      return stripEmojis(`Feature Details found in ${matchedCategoryName}:\n\n` +
        `• Feature Name: ${matchedFeature.name}\n` +
        `• Description: ${matchedFeature.description}\n` +
        `• Availability: ${matchedFeature.availableIn}`);
    }

    // 5. Look for specific technical specifications in categories
    let specMatch = '';
    specificationCategories.forEach((cat) => {
      cat.specs.forEach((spec) => {
        const specLabel = normalizeText(spec.label);
        // Match specific labels (e.g. length, width, wheelbase, displacement, turning radius, suspension, brakes, tyres)
        if (query.includes(specLabel) || (query.includes('displacement') && specLabel.includes('displacement')) || (query.includes('turning radius') && specLabel.includes('turning radius')) || (query.includes('tyre') && specLabel.includes('tyre')) || (query.includes('wheel') && specLabel.includes('wheel')) || (query.includes('length') && specLabel.includes('length')) || (query.includes('width') && specLabel.includes('width')) || (query.includes('height') && specLabel.includes('height')) || (query.includes('wheelbase') && specLabel.includes('wheelbase')) || (query.includes('tank') && specLabel.includes('tank')) || (query.includes('seating') && specLabel.includes('seating'))) {
          specMatch += `• ${spec.label}: ${spec.value}\n`;
        }
      });
    });

    if (specMatch) {
      return stripEmojis(`Here are the matching technical specifications found:\n\n${specMatch}`);
    }

    // 6. Detailed Variant Features list lookup (e.g. "what features does Zeta have?")
    if (query.includes('feature') && (query.includes('zeta') || query.includes('sigma') || query.includes('delta') || query.includes('alpha'))) {
      let targetVariant = '';
      if (query.includes('sigma')) targetVariant = 'sigma';
      else if (query.includes('delta')) targetVariant = 'delta';
      else if (query.includes('zeta')) targetVariant = 'zeta';
      else if (query.includes('alpha')) targetVariant = 'alpha';

      const list: string[] = [];
      featureCategories.forEach((cat) => {
        cat.features.forEach((feat) => {
          const avail = feat.availableIn.toLowerCase();
          if (avail.includes('all variants')) {
            list.push(feat.name);
          } else if (targetVariant === 'delta' && (avail.includes('delta') || avail.includes('standard on base'))) {
            list.push(feat.name);
          } else if (targetVariant === 'zeta' && (avail.includes('delta') || avail.includes('zeta') || avail.includes('standard on base'))) {
            list.push(feat.name);
          } else if (targetVariant === 'alpha' && (avail.includes('delta') || avail.includes('zeta') || avail.includes('alpha') || avail.includes('standard on base'))) {
            list.push(feat.name);
          }
        });
      });

      if (list.length > 0) {
        return stripEmojis(`Here are the key features available in the ${targetVariant.toUpperCase()} trim hierarchy:\n\n` +
          list.map(item => `- ${item}`).join('\n'));
      }
    }

    // 7. General semantic search fallback in FAQ list
    let bestMatch: { score: number; answer: string } = { score: 0, answer: '' };

    faqItems.forEach((faq) => {
      const faqQ = normalizeText(faq.question);
      const userWords = query.split(' ');
      let matches = 0;
      userWords.forEach((word) => {
        if (word.length > 2 && faqQ.includes(word)) {
          matches++;
        }
      });

      if (matches > bestMatch.score) {
        bestMatch = { score: matches, answer: faq.answer };
      }
    });

    if (bestMatch.score >= 2) {
      return stripEmojis(bestMatch.answer);
    }

    // 8. General keywords keyword extraction from site text data
    let wordMatches = '';
    // Look up words in specifications
    specificationCategories.forEach((cat) => {
      cat.specs.forEach((spec) => {
        const specVal = normalizeText(spec.value);
        const specLab = normalizeText(spec.label);
        const userWords = query.split(' ');
        let matchCount = 0;
        userWords.forEach((word) => {
          if (word.length > 2 && (specVal.includes(word) || specLab.includes(word))) {
            matchCount++;
          }
        });
        if (matchCount >= 2) {
          wordMatches += `• ${spec.label}: ${spec.value}\n`;
        }
      });
    });

    if (wordMatches) {
      return stripEmojis(`Here is what I found on the website regarding your query:\n\n${wordMatches}`);
    }

    // Generic fallback
    return stripEmojis(`I searched the website specifications, variants, pricing, and comparison tables, but could not form a highly specific answer for your question. Can you rephrase or ask about:\n\n` +
      `- Variant pricing (e.g. price of Sigma, delta, zeta, alpha)\n` +
      `- Fuel efficiency and mileage comparisons\n` +
      `- Ground clearance, boot space, or vehicle dimensions\n` +
      `- Features availability (such as sunroof, ventilated seats, 360 camera, or airbags)\n` +
      `- Comparisons vs Creta, Seltos, Elevate, or Hyryder\n` +
      `- Estimated service costs, warranties, or battery reliability.`);
  };

  const handleSendMessage = (text: string) => {
    if (!text.trim()) return;

    // Add user message
    const userMsg: Message = { sender: 'user', text, timestamp: new Date() };
    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    // Simulate bot thinking/typing
    setTimeout(() => {
      const responseText = getBotResponse(text);
      const botMsg: Message = { sender: 'bot', text: responseText, timestamp: new Date() };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 850);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleSendMessage(inputValue);
    }
  };

  return (
    <>
      {/* Floating Chat Icon (Bottom Right) */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Open AI Assistant"
        className="fixed bottom-6 right-6 z-50 w-14 h-14 bg-gradient-to-r from-blue-600 to-indigo-700 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-105 transition-all cursor-pointer select-none group"
      >
        {isOpen ? (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
            <line x1="18" y1="6" x2="6" y2="18"></line>
            <line x1="6" y1="6" x2="18" y2="18"></line>
          </svg>
        ) : (
          <div className="relative">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"></path>
            </svg>
            <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-emerald-500"></span>
            </span>
          </div>
        )}
      </button>

      {/* Chat Window Box */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 z-50 w-[90vw] sm:w-[400px] h-[520px] bg-white border border-gray-250/70 rounded-3xl flex flex-col shadow-2xl overflow-hidden animate-slide-up transition-all duration-300">
          
          {/* Chat Header */}
          <div className="bg-[#0A1628] text-white p-4 flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 bg-blue-600/30 border border-blue-500/40 rounded-full flex items-center justify-center text-blue-400 font-bold text-sm">
                GV
              </div>
              <div>
                <h4 className="font-extrabold text-sm tracking-wide">GV AI Assistant</h4>
                <div className="flex items-center gap-1.5 mt-0.5">
                  <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full inline-block"></span>
                  <span className="text-[10px] text-gray-400 font-medium">Expert Agent Online</span>
                </div>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-gray-400 hover:text-white transition-colors cursor-pointer"
              aria-label="Minimize Chatbot"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <line x1="18" y1="6" x2="6" y2="18"></line>
                <line x1="6" y1="6" x2="18" y2="18"></line>
              </svg>
            </button>
          </div>

          {/* Messages Panel */}
          <div className="flex-grow p-4 overflow-y-auto space-y-3.5 bg-[#F8FAFC]/75">
            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}
              >
                <div
                  className={`max-w-[85%] rounded-2xl p-3.5 text-xs sm:text-sm leading-relaxed shadow-sm whitespace-pre-line ${
                    msg.sender === 'user'
                      ? 'bg-gradient-to-r from-blue-600 to-indigo-700 text-white rounded-br-none'
                      : 'bg-white text-gray-800 border border-gray-200/80 rounded-bl-none'
                  }`}
                >
                  {msg.text}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="bg-white text-gray-800 border border-gray-200/80 rounded-2xl rounded-bl-none p-3.5 max-w-[80%] flex items-center gap-1 shadow-sm">
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-100"></span>
                  <span className="w-1.5 h-1.5 bg-gray-400 rounded-full animate-bounce delay-200"></span>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions Panel */}
          <div className="px-4 py-2 bg-white border-t border-gray-150 overflow-x-auto flex gap-2 scrollbar-none select-none">
            {suggestionChips.map((chip, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(chip.query)}
                className="flex-shrink-0 text-[10px] sm:text-xs font-bold text-blue-600 bg-blue-50/80 hover:bg-blue-100 border border-blue-200/50 px-3 py-1.5 rounded-full transition-colors cursor-pointer"
              >
                {chip.label}
              </button>
            ))}
          </div>

          {/* Message Input Panel */}
          <div className="p-3 bg-white border-t border-gray-200 flex items-center gap-2">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="Ask about mileage, colors, price..."
              className="flex-grow bg-gray-100 border border-gray-200 focus:border-blue-500 rounded-full px-4 py-2.5 text-xs sm:text-sm text-gray-800 outline-none transition-colors"
            />
            <button
              onClick={() => handleSendMessage(inputValue)}
              aria-label="Send message"
              className="w-10 h-10 bg-blue-600 hover:bg-blue-700 text-white rounded-full flex items-center justify-center shadow-md transition-colors cursor-pointer shrink-0"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" className="translate-x-0.5">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </div>

        </div>
      )}
    </>
  );
}
