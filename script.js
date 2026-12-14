

/* =========================================================
   MY DETAILS: type between the quotes, then save.
   A button with an empty link shows but does nothing.
========================================================= */
const CONFIG = {
    email:    "muazzamagha880@gmail.com",
    phone:    "",   // "+91 98765 43210"
    resume:   "resume.pdf",

    github:   "https://github.com/muazzam110",   // "https://github.com/your-username"
    linkedin: "https://www.linkedin.com/in/muazzam-agha-32a337327?utm_source=share_via&utm_content=profile&utm_medium=member_android",   // "https://www.linkedin.com/in/your-username"
    x:        "",   // "https://x.com/your-username"

    // GitHub repository of each project
    "bytebank": "",
    "invoiceguard": "",
    "linkedin-growth-copilot": "",
    "teambrain": "",

    // Live demo of each project
    "live-bytebank": "",
    "live-invoiceguard": "",
    "live-linkedin-growth-copilot": "",
    "live-teambrain": ""
};

document.querySelectorAll("[data-link]").forEach(el => {
    const key = el.dataset.link;
    const value = CONFIG[key];
    // buttons stay visible; only the optional phone button hides when empty
    el.hidden = key === "phone" && !value;
    if(!value){ el.title = "Link not added yet"; return; }
    el.href = key === "phone" ? "tel:" + value.replace(/[^+\d]/g, "") : value;
});
const phoneLabel = document.querySelector(".phone-label");
if(phoneLabel) phoneLabel.textContent = CONFIG.phone;

document.querySelectorAll('a[href^="mailto:"]').forEach(a => {
    a.href = "mailto:" + CONFIG.email;
    const label = a.querySelector("span:not(.contact-icon)");
    if(label) label.textContent = CONFIG.email;
});

document.querySelector("[data-resume]").href = CONFIG.resume;

/* =========================================================
   THEME
========================================================= */

const themeButton =
    document.getElementById("themeButton");

let savedTheme = null;
try{ savedTheme = localStorage.getItem("portfolio-theme"); }catch(e){}

const systemDark =
    window.matchMedia(
        "(prefers-color-scheme: dark)"
    ).matches;

const initialTheme =
    savedTheme ||
    (systemDark ? "dark" : "light");

document.documentElement.setAttribute(
    "data-theme",
    initialTheme
);


themeButton.addEventListener(
    "click",
    () => {

        const current =
            document.documentElement
            .getAttribute("data-theme");

        const next =
            current === "dark"
                ? "light"
                : "dark";

        document.documentElement
            .setAttribute(
                "data-theme",
                next
            );

        try{ localStorage.setItem("portfolio-theme", next); }catch(e){}

    }
);


/* =========================================================
   DROPDOWN MENU
========================================================= */

const menuButton = document.getElementById("menuButton");
const menuList = document.getElementById("menuList");

function setMenu(open){
    menuList.hidden = !open;
    menuButton.setAttribute("aria-expanded", open);
}

menuButton.addEventListener("click", () => setMenu(menuList.hidden));
document.addEventListener("click", e => { if(!e.target.closest(".menu")) setMenu(false); });
menuList.addEventListener("click", () => setMenu(false));
document.addEventListener("keydown", e => { if(e.key === "Escape") setMenu(false); });


/* =========================================================
   PROJECT ACCORDION
========================================================= */

const projects =
    document.querySelectorAll(".project");

projects.forEach(project => {

    const main =
        project.querySelector(".project-main");

    main.addEventListener(
        "click",
        () => {

            const open =
                project.classList.contains("open");

            projects.forEach(item => {
                item.classList.remove("open");
            });

            if(!open){
                project.classList.add("open");
            }

        }
    );

});


/* =========================================================
   CONTRIBUTION GRAPH
========================================================= */

const grid =
    document.getElementById(
        "contributionGrid"
    );

const columns = 52;
const rows = 7;

for(let x = 0; x < columns; x++){

    for(let y = 0; y < rows; y++){

        const cell =
            document.createElement("div");

        cell.className = "cell";

        const value =
            (
                Math.sin(
                    x * 1.73 +
                    y * 2.41
                ) +

                Math.cos(
                    x * .63 -
                    y * 1.17
                ) +

                2
            ) / 4;

        if(value > .84){

            cell.classList.add("l4");

        }else if(value > .68){

            cell.classList.add("l3");

        }else if(value > .50){

            cell.classList.add("l2");

        }else if(value > .34){

            cell.classList.add("l1");

        }

        grid.appendChild(cell);

    }

}


/* =========================================================
   REVEAL
========================================================= */

const reveal =
    document.querySelectorAll(".reveal");

const observer =
    new IntersectionObserver(
        entries => {

            entries.forEach(entry => {

                if(entry.isIntersecting){

                    entry.target
                        .classList
                        .add("visible");

                    observer.unobserve(
                        entry.target
                    );

                }

            });

        },
        {
            threshold:.12
        }
    );

reveal.forEach(element => {
    observer.observe(element);
});


/* =========================================================
   HERO PARALLAX
========================================================= */

const codeCard =
    document.querySelector(".code-card");

document.addEventListener(
    "mousemove",
    event => {

        if(window.innerWidth < 900){
            return;
        }

        const x =
            (
                event.clientX /
                window.innerWidth -
                .5
            ) * 2;

        const y =
            (
                event.clientY /
                window.innerHeight -
                .5
            ) * 2;

        codeCard.style.transform =
            `
            rotate(${2 + x * 1.1}deg)
            translate(${x * 3}px,${y * 3}px)
            `;

    }
);

