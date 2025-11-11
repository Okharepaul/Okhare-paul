import React from 'react'
import AnimatedHeaderSection from '../components/AnimatedHeaderSection'
import { socials } from '../constants';
import Marquee from '../components/Marquee'
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';

const Contact = () => {

    const text = `Got a question, how or project Idea?
    I'd love to hear from you and discuss further!`;

    const items = [
        "Just Imagine, I code", 
        "Just Imagine, I code", 
        "Just Imagine, I code",
        "Just Imagine, I code",
        "Just Imagine, I code",
    ]

    useGSAP(()=>{
        gsap.from(".social-link", {
            y: 100,
            opacity: 0,
            delay: 0.5,
            duration: 1,
            stagger: 0.3,
            ease: "back-out",
            scrollTrigger: {
                trigger: ".social-link"
            }
        })
    }, [])

  return (
    <section 
    id='contact'
    className='flex flex-col justify-between min-h-screen bg-black'>

        <div>
            <AnimatedHeaderSection
                subTitle={"You Dream It, I code it"}
                title={"Contact"}
                text={text}
                textColor={"text-white"}
                withScrollTrigger={true} 
            />

            <div className='flex px-10 font-light text-white uppercase lg:text-[32px]
            text-[26px] leading-none mb-10'>

                <div className='flex flex-col w-full gap-10'>
                    <div className='social-link'>
                        <h2>E-mail</h2>
                        <div className='w-full h-px my-2 bg-white/30'/>
                        <a 
                        href='mailto:okharepaul247@gmail.com'
                        aria-label='Send email to Okhare Paul'
                        className='text-xl tracking-wider lowercase md:text-[2xl]
                        lg:text-[3xl]'>
                            Okharepaul247@gmail.com
                        </a>
                    </div>

                    <div className='social-link'>
                        <h2>Phone</h2>
                        <div className='w-full h-px my-2 bg-white/30'/>
                        <p className='text-xl lowercase md:text-[2xl]
                        lg:text-[3xl]'>
                            +44 7301 629522
                        </p>
                    </div>

                    <div className='social-link'>
                        <h2>Social Media</h2>
                        <div className='w-full h-px my-2 bg-white/30'/>
                        <div className='flex flex-wrap gap-2'>
                            {socials.map((socials, index)=>(
                                <a 
                                key={index} 
                                href={socials.href}
                                className='text-xs leading-loose tracking-widest uppercase
                                md:text-sm hover-text-white/80 transition-colors duration-200'>
                                    {"{"}
                                    {socials.name}
                                    {"}"}
                                </a>
                            ))}
                        </div>
                    </div>
                </div>

            </div>
        </div>

        <Marquee 
        items={items}
        className='text-white bg-transparent'/>

    </section>
  )
}

export default Contact