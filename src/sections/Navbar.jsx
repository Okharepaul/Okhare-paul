import React, { useEffect, useRef } from 'react'
import { socials } from '../constants';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { Link } from 'react-scroll';

// NOTE: remove incorrect plugin registration. useGSAP is a hook, not a GSAP plugin.
// If you had a plugin to register (ScrollTrigger, Observer, etc.) register them properly.
// gsap.registerPlugin(useGSAP); // <-- REMOVE or comment out if present

export const Navbar = () => {

    const navRef = useRef(null);
    const LinksRef = useRef([]);
    const contactRef = useRef(null);
    const topLineRef = useRef(null);
    const bottomLineRef = useRef(null);
    const tl = useRef(null);
    const iconTL = useRef(null);
    const [isOpen, setIsOpen] = React.useState(false);
    const [showBurger, setShowBurger] = React.useState(true);

    // build GSAP timelines on mount
    useGSAP(() => {
        gsap.set(navRef.current, { xPercent: 100 });
        gsap.set([LinksRef.current, contactRef.current], {
            autoAlpha: 0,
            x: -20,
        });

        tl.current = gsap
        .timeline({paused: true})
        .to(navRef.current, {
            xPercent: 0,
            duration: 1.5,
            ease: 'power3.out',
        })
        .to(LinksRef.current, {
            autoAlpha: 1,
            x: 0,
            stagger: 0.1,
            duration: 0.5,
            ease: 'power2.out',
        },"<")
        .to(contactRef.current, {
            autoAlpha: 1,
            x: 0,
            duration: 0.5,
            ease: 'power2.out',
        },"<+0.02")

        iconTL.current = gsap
        .timeline({paused: true})
        .to(topLineRef.current, {
            rotation: 45,
            y: 3.3,
            duration: 0.3,
            ease: 'power2.inOut',
        })
        .to(bottomLineRef.current, {
            rotation: -45,
            y: -3.3,
            duration: 0.3,
            ease: 'power2.inOut',
        }, "<");
    }, []);


    useEffect(() => {
        let lastScrollY = window.scrollY;
        const handleScroll = () => {
            const currentScrollY = window.scrollY;

            setShowBurger(currentScrollY <= lastScrollY || currentScrollY < 10);

            lastScrollY = currentScrollY;
        }

        window.addEventListener('scroll', handleScroll, {
            passive: true,
        })
        return () =>  window.removeEventListener('scroll', handleScroll);
    }, [])

    const toggleMenu = () => {
        if(isOpen){
            tl.current.reverse();
            iconTL.current.reverse();
            setIsOpen(false);
        } else {
            tl.current.play();
            iconTL.current.play();
            setIsOpen(true);
        } 
    }

    // new helper: close nav when a section becomes active (i.e. arrival)
    const closeNav = () => {
        if (tl.current) tl.current.reverse();
        if (iconTL.current) iconTL.current.reverse();
        setIsOpen(false);
    }

  return (

    <>

    <nav 
    ref={navRef}
    className='fixed z-50 flex flex-col justify-between w-full h-full
    px-10 uppercase bg-black text-white/80 py-28 gap-y-10
    md:w-1/2 md:left-1/2'>
        <div className='flex flex-col text-5xl gap-y-2 mb-25 md:text-5xl lg:text-7xl '>
            {['home', 'services', 'about', 'work', 'contact'].map((section, index) => (
                <div key={index} ref={(el) => (LinksRef.current[index] = el)}>
                    <Link 
                    to={`${section}`}
                    smooth
                    spy={true}              // enable active spying
                    offset={0}
                    duration={2000}
                    onSetActive={() => closeNav()} // close when scroll arrives
                    className='transition-all duration-300 cursor-pointer hover:text-white'>
                        {section}
                    </Link>
                </div>
            ))}
        </div>

        <div ref={contactRef} className='flex flex-col flex-wrap justify-between 
        gap-8 md:flex-row'>
            <div className='font-light' >
                <p className='tracking-wider text-white/50'>E-mail</p>
                <a 
                href='mailto:okharepaul247@gmail.com'
                aria-label='Send email to Okhare Paul'
                className='text-l tracking-widest lowercase text-pretty'>
                    okharepaul247@gmail.com
                </a>
            </div>

            <div className='font-light'>
                <p className='tracking-wider text-white/50'>Social Media</p>
                <div className='flex flex-col flex-wrap md:flex-row gap-x-2'>
                    {socials.map((social, index) => (
                        <a 
                        key={index} 
                        href={social.href}
                        className='text-sm leading-loose tracking-widest uppercase hover:text-white
                        transition-colors duration-300'>
                            {"{"}
                            {social.name}
                            {"}"}
                        </a>
                    ))}
                </div>
            </div>
        </div>
    </nav>

    <div
    onClick={toggleMenu} 
    style={
        showBurger
        ? {clipPath: "circle(50% at 50% 50%)"} 
        : {clipPath: "circle(0% at 50% 50%)"}
    }
    className='fixed z-50 flex flex-col items-center justify-center gap-1 transition-all
    duration-300 bg-black rounded-full cursor-pointer w-14 h-14 md:w-20 md:h-20 top-4
    right-10'>
        <span ref={topLineRef} className='block w-8 h-0.5 bg-white rounded-full origin-center'></span>
        <span ref={bottomLineRef} className='block w-8 h-0.5 bg-white rounded-full origin-center'></span>
    </div>

    </>

  )
}

export default Navbar
