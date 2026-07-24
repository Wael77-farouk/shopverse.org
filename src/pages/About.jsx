import React, { useState } from 'react'
import Title from '../components/Title'
import NewsletterBox from '../components/NewsLetterBox'

const accordionData = [
    {
        title: 'Our Commitment to Quality and Diversity',
        content:
            'At our pharmacy, we believe every skin type and every need is different. Our collection covers all skin types and concerns, ensuring every customer finds the right product for them — whether it\'s sensitive, oily, dry, or any specific condition.',
    },
    {
        title: 'Quality and Efficacy',
        content:
            'We carefully select our products from trusted, medically-approved brands, and every product goes through thorough review before reaching you, so we can guarantee safe and effective results for your skin.',
    },
    {
        title: 'Personalized Solutions',
        content:
            "We don't just sell products — we help you choose the routine that fits your exact situation, with guidance before purchase so you get the best possible results.",
    },
    {
        title: 'Expert Guidance and Support',
        content:
            'Our team is made up of pharmacists and skincare specialists, ready to answer any question and guide you to the right solution, before and after purchase.',
    },
]

const AccordionItem = ({ item, isOpen, onClick }) => (
    <div className='border-b border-gray-200'>
        <button
            onClick={onClick}
            className='w-full flex items-center justify-between py-4 text-left'
        >
            <span className='text-gray-900 font-semibold'>{item.title}</span>
            <span className='text-gray-500 text-xl font-bold'>
                {isOpen ? '−' : '+'}
            </span>
        </button>
        {isOpen && (
            <p className='text-gray-600 text-sm leading-relaxed pb-4 -mt-2'>
                {item.content}
            </p>
        )}
    </div>
)

const About = () => {
    const [openIndex, setOpenIndex] = useState(0)

    return (
        <div>
            <div className='text-2xl text-center pt-8 border-t'>
                <Title text1={'ABOUT'} text2={'US'} />
            </div>

            <div className='my-10 flex flex-col md:flex-row gap-16'>
                <img
                    className='w-full md:max-w-[450px] rounded-lg object-cover'
                    src="https://images.pexels.com/photos/31552021/pexels-photo-31552021.jpeg?auto=compress&cs=tinysrgb&w=1200"
                    alt="Skincare products flat lay"
                />
                <div className='flex flex-col justify-center gap-6 md:w-2/4 text-gray-600'>
                    <p>
                        Our pharmacy is your first destination for skincare, hair care,
                        body care, and baby care products in Egypt. Our mission is to
                        provide tailored routines designed to meet the diverse needs of
                        our customers, offering personalized solutions for radiant,
                        healthy-looking skin, hair, body, and baby care.
                    </p>
                    <p className='mb-4'>
                        We work with trusted, medically-approved brands from around the
                        world, and our goal is to simplify your skincare journey without
                        complication, delivering real results you can actually see.
                    </p>

                    {/* Accordion */}
                    <div>
                        {accordionData.map((item, index) => (
                            <AccordionItem
                                key={index}
                                item={item}
                                isOpen={openIndex === index}
                                onClick={() =>
                                    setOpenIndex(openIndex === index ? null : index)
                                }
                            />
                        ))}
                    </div>
                </div>
            </div>

            <div className='text-xl py-4'>
                <Title text1={'WHY'} text2={'CHOOSE US'} />
            </div>
            <div className='flex flex-col md:flex-row text-sm mb-20'>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Quality Assurance:</b>
                    <p className='text-gray-600'>
                        We meticulously select and vet each product to ensure it meets
                        our stringent quality standards.
                    </p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Convenience:</b>
                    <p className='text-gray-600'>
                        With our user-friendly interface and hassle-free ordering
                        process, shopping has never been easier.
                    </p>
                </div>
                <div className='border px-10 md:px-16 py-8 sm:py-20 flex flex-col gap-5'>
                    <b>Exceptional Customer Service:</b>
                    <p className='text-gray-600'>
                        Our team of dedicated professionals is here to assist you along
                        the way, ensuring your satisfaction is our top priority.
                    </p>
                </div>
            </div>

            <NewsletterBox />
        </div>
    )
}

export default About