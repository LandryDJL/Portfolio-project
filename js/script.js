
const links = document.querySelectorAll(".nav-link");

links.forEach(link => {
    link.addEventListener("click", () => {
        links.forEach(lk => {
            lk.classList.remove("active");
        });
        link.classList.add("active");
    })
});

const year = document.querySelector(".year");

year.innerHTML = new Date().getFullYear();

