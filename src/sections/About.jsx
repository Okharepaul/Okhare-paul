import React from 'react'
import AnimatedHeaderSection from '../components/AnimatedHeaderSection'
import AnimatedTextLines from '../components/AnimatedTextLines';
import { useGSAP } from '@gsap/react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);


const About = () => {

    const text = `I love clean, organized code — no chaos here.
    I build scalable, high-performance solutions from 
    idea to launch with ease.`;

    const aboutText = `I’m Okhare Paul — a caffeine-fueled, curiosity-driven developer 
    who loves turning complex ideas into smooth, scalable digital experiences. From crafting 
    pixel-perfect React & Vue.js interfaces to writing clean, efficient code, I build with 
    one goal: make technology feel effortless.
    When I’m not coding:
    ⚙️ Experimenting with AI-driven systems
    🎨 Designing sleek, user-focused UIs
    🎧 Writing lo-fi beats while debugging
    🌍 Dreaming up the next big idea that connects tech and people
    Let’s build something smart, fast, and unforgettable — one pixel at a time. 🚀`;
    
    const imgRef = React.useRef(null);

    useGSAP(() => {
        gsap.to("#about", {
            scale: 0.95,
            scrollTrigger: {
                trigger: "#about",
                start: "bottom 80%",
                end: "bottom 20%",
                scrub: true,
                markers: false,
            },
            ease: "power1.inOut"
        });

        gsap.set(imgRef.current, {
            clipPath: 'polygon(0% 100%, 100% 100%, 100% 100%, 0% 100%)',
        });

        gsap.to(imgRef.current, {
            clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%)',
            duration: 2,
            ease: 'power4.out',
            scrollTrigger: {
                trigger: imgRef.current,
                start: 'top 85%',
                // toggleActions: 'play none none reverse',
            },
        });
    })

  return (
    <section 
    id='about'
    className='min-h-screen bg-black rounded-b-4xl'>
        <AnimatedHeaderSection 
        subTitle={"Code with Purpose, Built to scale"}
        title={"About"}
        text={text}
        textColor={"text-white"}
        withScrollTrigger={true}/>

        <div className='flex flex-col items-center justify-between gap-16
        px-10 pb-16 text-xl font-light tracking-wide lg:flex-row
        md:text-2xl lg:text-3xl text-white/60'>
            <img 
            ref={imgRef}
            src="images/PaulGrad.jpg" 
            alt="man" 
            className='w-md rounded-3xl '/>

            <AnimatedTextLines 
            text={aboutText}
            className={"w-full"}/>
        </div>
    </section>
  )
}

export default About