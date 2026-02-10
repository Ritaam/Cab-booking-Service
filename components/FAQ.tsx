'use client';

import { useState } from 'react';
import { FiChevronDown, FiChevronUp } from 'react-icons/fi';

interface FAQItem {
    question: string;
    answer: string;
}

export default function FAQ() {
    const [openIndex, setOpenIndex] = useState<number | null>(null);

    const faqs: FAQItem[] = [
        {
            question: 'Can I book in advance if there are no cab availability?',
            answer: 'Of course you can! Just click on book my enquiry and fill the details. We will get back to you if there are any cars available as per your requirement.',
        },
        {
            question: "What's the minimum amount I need to pay for booking?",
            answer: 'Min 5% to Max 15% depend on the drop location, and rest of the amount you need to pay in cash to the respective driver.',
        },
        {
            question: "Can I cancel any time? What's the process?",
            answer: 'Of course you can before the last minute of your departure. Once schedule departure time is over, we will treat as no show and no refund will be issued.',
        },
        {
            question: 'Can I get service locally?',
            answer: 'No, we provide only intercity cab service, minimum 40Km.',
        },
        {
            question: 'Who is providing me the service?',
            answer: 'Mostly the cabs which are coming to the city and while going back without passengers, they will drop you at your destination.',
        },
        {
            question: 'In case of any emergency will I get the details from the service provider?',
            answer: 'Absolutely! As all the travel partners are registered with valid documents. We are just a call away from you.',
        },
        {
            question: 'Do I have to pay toll tax?',
            answer: 'Yes, you have to pay one-way toll tax, if applicable.',
        },
        {
            question: 'Is there any hidden tax or charges do I need to pay?',
            answer: 'No, not at all. All charges are transparent and displayed upfront.',
        },
        {
            question: 'Will I get charged anything extra if I ask for home drop from my drop location?',
            answer: 'Within 10 KM no extra charges. After 10 KM you will be charged as per travel agency rate/km.',
        },
        {
            question: 'Can I share my trip with my family member and friends?',
            answer: 'Yes, you can travel along with family members and friends within the cab capacity.',
        },
        {
            question: 'What if the cab broke down? Will I get replacement?',
            answer: 'Depends on the availability and distance. If we are unable to provide the replacement, we will refund. T&C apply.',
        },
    ];

    const toggleFAQ = (index: number) => {
        setOpenIndex(openIndex === index ? null : index);
    };

    return (
        <section className="section-padding bg-gray-50 dark:bg-gray-900">
            <div className="container-custom">
                <div className="text-center mb-16">
                    <h2 className="mb-4 animate-fade-in">
                        Frequently Asked <span className="gradient-text">Questions</span>
                    </h2>
                    <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
                        Got questions? We've got answers!
                    </p>
                </div>

                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <div
                            key={index}
                            className="glass-card overflow-hidden animate-fade-in"
                            style={{ animationDelay: `${index * 0.05}s` }}
                        >
                            <button
                                onClick={() => toggleFAQ(index)}
                                className="w-full px-6 py-5 flex items-center justify-between text-left hover:bg-white/50 dark:hover:bg-gray-800/50 transition-colors"
                            >
                                <span className="font-semibold text-gray-800 dark:text-white pr-4">
                                    {faq.question}
                                </span>
                                {openIndex === index ? (
                                    <FiChevronUp className="text-blue-600 flex-shrink-0" size={24} />
                                ) : (
                                    <FiChevronDown className="text-gray-400 flex-shrink-0" size={24} />
                                )}
                            </button>
                            {openIndex === index && (
                                <div className="px-6 pb-5 text-gray-600 dark:text-gray-400 animate-fade-in">
                                    {faq.answer}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
