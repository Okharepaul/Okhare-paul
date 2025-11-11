import React from 'react'
import { use, useRef } from "react"
import AnimatedTextLines from "../components/AnimatedTextLines"
import { useGSAP } from "@gsap/react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const AnimatedHeaderSection = ({subTitle, title, text, textColor, withScrollTrigger = false,}) => {

    const contextRef = useRef(null);
    const headerRef = useRef(null);
    
    
    useGSAP(() => {
        const tl = gsap.timeline({
            scrollTrigger: withScrollTrigger ? {
                trigger: contextRef.current,
            } : undefined,
        });
        tl.from(contextRef.current, {
            y:"50vh",
            duration:1,
            ease:"circ.out",
        });
        tl.from(headerRef.current, {
            opacity:0,
            y:"200",
            duration:2,
            ease:"circ.out",
        },"<+0.2");
    }, []);

  return (

    <div ref={contextRef}>

        <div style={{clipPath: "polygon(0 0, 100% 0%, 100% 100%, 0% 100%)"}}>
            <div 
            ref={headerRef}
            className="flex flex-col justify-center gap-15 pt-16 sm:gap-13 lg:gap-20">
                <p className={`text-xs font-light tracking-[0.4rem] uppercase px-5
                ${textColor}`}>
                    {subTitle}
                </p>

                <div className="px-5">
                    <h1 className={`flex flex-col flex-wrap gap-12 uppercase
                    banner-text-responsive sm:gap-16 md:block ${textColor}`}>
                        {title}
                    </h1>
                </div>
            </div>
        </div>

        <div className={`relative px-10 ${textColor}`}>
            {/* thin black line just below the header */}
            <div className={`absolute inset-x-0 top-0 border-t-2 ${textColor}`} />

            <div className="py-12 sm:py-10 text-end">
                <AnimatedTextLines text={text} className={`font-light 
                uppercase value-text-responsive ${textColor}`}/>
            </div>
        </div>

    </div>
  )
}

export default AnimatedHeaderSection