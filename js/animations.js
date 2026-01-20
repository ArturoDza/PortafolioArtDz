gsap.registerPlugin(ScrollTrigger);



gsap.to(".brand-anim", {
    textShadow: `
    0 0 12px rgba(56,189,248,0.8),
    0 0 25px rgba(56,189,248,0.6),
    0 0 45px rgba(56,189,248,0.4)
`,
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});


gsap.to(".nav-glow", {
    boxShadow: "0 0 30px rgba(56,189,248,0.25)",
    duration: 2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
});

gsap.utils.toArray("section").forEach(section => {
    gsap.from(section, {
        opacity: 0,
        y: 50,
        duration: 1,
        ease: "power2.out",
        scrollTrigger: {
            trigger: section,
            start: "top 80%",
        }
    });
});

gsap.from(".skill-card", {
    opacity: 0,
    y: 50,
    duration: 1.4,    
    stagger: 0.35,     
    ease: "power2.out",
    scrollTrigger: {
        trigger: "#skills",
        start: "top 75%",
    }
});


gsap.from(".project-card", {
    opacity: 0,
    scale: 0.9,
    duration: 0.8,
    stagger: 0.2,
    ease: "back.out(1.4)",
    scrollTrigger: {
        trigger: "#proyectos",
        start: "top 75%",
    }
});
