import React, { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { motion, AnimatePresence } from 'framer-motion';
import '../styles/faq.css';

const FAQ_ITEMS = [
  {
    q: 'How do I purchase?',
    a: 'Each item has a "Buy Now" button that opens WhatsApp. Send us a message with the product name and we\'ll confirm availability and arrange the order. We do not use an online cart or payment on the site—all purchases are completed via WhatsApp.',
  },
  {
    q: 'Are items one-of-a-kind?',
    a: 'Yes. We source unique pieces from local markets, so each product is typically available in a single unit. Once it\'s sold, it\'s gone.',
  },
  {
    q: 'Do you ship?',
    a: 'Shipping and delivery options are discussed when you contact us on WhatsApp. We\'ll provide details based on your location.',
  },
  {
    q: 'Can I return or exchange?',
    a: 'Please ask about our return and exchange policy when you place your order. We\'ll clarify terms before you complete the purchase.',
  },
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState(null);

  return (
    <>
      <Helmet>
        <title>Abera - FAQ</title>
        <meta name="description" content="Frequently asked questions about Abera: how to purchase, shipping, and one-of-a-kind women's wear." />
        <meta name="keywords" content="Abera FAQ, how to buy, women's wear" />
        <link rel="canonical" href={typeof window !== 'undefined' ? window.location.href : ''} />
      </Helmet>
      <div className="faq-page">
        <motion.h1
          className="faq-title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          Frequently Asked Questions
        </motion.h1>
        <div className="faq-list">
          {FAQ_ITEMS.map((item, i) => (
            <motion.div
              key={i}
              className="faq-item"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: i * 0.08 }}
            >
              <button
                type="button"
                className="faq-question"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
                aria-expanded={openIndex === i}
                aria-controls={`faq-answer-${i}`}
                id={`faq-question-${i}`}
              >
                {item.q}
              </button>
              <AnimatePresence>
                {openIndex === i && (
                  <motion.div
                    id={`faq-answer-${i}`}
                    className="faq-answer"
                    role="region"
                    aria-labelledby={`faq-question-${i}`}
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                  >
                    {item.a}
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </>
  );
}
