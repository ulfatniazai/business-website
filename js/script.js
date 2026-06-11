/* ===================================
   LOADER
=================================== */

window.addEventListener("load", () => {
    const loader = document.getElementById("loader");

    setTimeout(() => {
        loader.classList.add("hide");
    }, 500);
});

/* ===================================
   STICKY HEADER
=================================== */

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    header.classList.toggle(
        "sticky",
        window.scrollY > 50
    );
});

/* ===================================
   MOBILE MENU
=================================== */

const menuBtn = document.querySelector(".menu-btn");
const nav = document.querySelector("nav");

menuBtn.addEventListener("click", () => {
    nav.classList.toggle("active");

    menuBtn.innerHTML = nav.classList.contains("active")
        ? '<i class="fas fa-times"></i>'
        : '<i class="fas fa-bars"></i>';
});

/* ===================================
   CLOSE MOBILE MENU ON CLICK
=================================== */

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        nav.classList.remove("active");

        menuBtn.innerHTML =
            '<i class="fas fa-bars"></i>';

    });

});

/* ===================================
   DARK / LIGHT MODE
=================================== */

const themeToggle =
document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light");

    const icon =
    themeToggle.querySelector("i");

    if(document.body.classList.contains("light")){
        icon.classList.remove("fa-moon");
        icon.classList.add("fa-sun");
    }else{
        icon.classList.remove("fa-sun");
        icon.classList.add("fa-moon");
    }

});

/* ===================================
   BACK TO TOP BUTTON
=================================== */

const topBtn =
document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if(window.scrollY > 300){
        topBtn.classList.add("show");
    }else{
        topBtn.classList.remove("show");
    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({
        top:0,
        behavior:"smooth"
    });

});

/* ===================================
   SMOOTH SCROLLING
=================================== */

document
.querySelectorAll('a[href^="#"]')
.forEach(anchor => {

    anchor.addEventListener("click", function(e){

        e.preventDefault();

        const target =
        document.querySelector(
            this.getAttribute("href")
        );

        if(target){

            target.scrollIntoView({
                behavior:"smooth"
            });

        }

    });

});

/* ===================================
   COUNTER ANIMATION
=================================== */

const counters =
document.querySelectorAll(".counter");

const startCounters = () => {

    counters.forEach(counter => {

        const target =
        +counter.getAttribute("data-target");

        let count = 0;

        const increment =
        target / 100;

        const updateCounter = () => {

            if(count < target){

                count += increment;

                counter.innerText =
                Math.ceil(count);

                setTimeout(updateCounter,20);

            }else{

                counter.innerText =
                target;

            }

        };

        updateCounter();

    });

};

let counterStarted = false;

window.addEventListener("scroll", () => {

    const stats =
    document.querySelector(".stats");

    if(!stats) return;

    const position =
    stats.getBoundingClientRect().top;

    if(
        position <
        window.innerHeight - 100 &&
        !counterStarted
    ){

        counterStarted = true;
        startCounters();

    }

});

/* ===================================
   PORTFOLIO FILTER
=================================== */

const filterButtons =
document.querySelectorAll("[data-filter]");

const projects =
document.querySelectorAll(".project");

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter =
        button.dataset.filter;

        projects.forEach(project => {

            if(
                filter === "all" ||
                project.classList.contains(filter)
            ){

                project.style.display =
                "block";

            }else{

                project.style.display =
                "none";

            }

        });

    });

});

/* ===================================
   FAQ ACCORDION
=================================== */

const faqItems =
document.querySelectorAll(".faq-item");

faqItems.forEach(item => {

    const question =
    item.querySelector(".question");

    question.addEventListener("click", () => {

        faqItems.forEach(faq => {

            if(faq !== item){

                faq.classList.remove("open");

            }

        });

        item.classList.toggle("open");

    });

});

/* ===================================
   TESTIMONIAL SLIDER
=================================== */

const slides =
document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(index){

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[index].classList.add("active");

}

setInterval(() => {

    currentSlide++;

    if(currentSlide >= slides.length){

        currentSlide = 0;

    }

    showSlide(currentSlide);

}, 4000);

/* ===================================
   SCROLL REVEAL
=================================== */

const revealElements =
document.querySelectorAll(".reveal");

function revealOnScroll(){

    revealElements.forEach(element => {

        const top =
        element.getBoundingClientRect().top;

        const visible =
        120;

        if(top <
            window.innerHeight - visible){

            element.classList.add("active");

        }

    });

}

window.addEventListener(
    "scroll",
    revealOnScroll
);

revealOnScroll();

/* ===================================
   CONTACT FORM VALIDATION
=================================== */

const contactForm =
document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener(
        "submit",
        function(e){

            e.preventDefault();

            const inputs =
            contactForm.querySelectorAll(
                "input, textarea"
            );

            let valid = true;

            inputs.forEach(input => {

                if(
                    input.value.trim() === ""
                ){

                    valid = false;

                    input.style.borderColor =
                    "red";

                }else{

                    input.style.borderColor =
                    "";

                }

            });

            if(valid){

                alert(
                    "Message sent successfully!"
                );

                contactForm.reset();

            }else{

                alert(
                    "Please fill all fields."
                );

            }

        }
    );

}

/* ===================================
   ACTIVE NAVIGATION LINKS
=================================== */

const sections =
document.querySelectorAll("section");

const navLinks =
document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
        section.offsetTop;

        const sectionHeight =
        section.clientHeight;

        if(
            pageYOffset >=
            sectionTop - 200
        ){

            current =
            section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if(
            link.getAttribute("href")
            === `#${current}`
        ){

            link.classList.add("active");

        }

    });

});

/* ===================================
   IMAGE HOVER EFFECT
=================================== */

projects.forEach(project => {

    project.addEventListener(
        "mouseenter",
        () => {

            project.style.transform =
            "translateY(-10px)";

        }
    );

    project.addEventListener(
        "mouseleave",
        () => {

            project.style.transform =
            "translateY(0px)";

        }
    );

});

/* ===================================
   CURRENT YEAR
=================================== */

const footerYear =
document.querySelector(".year");

if(footerYear){

    footerYear.textContent =
    new Date().getFullYear();

}

/* ===================================
   END OF SCRIPT
=================================== */