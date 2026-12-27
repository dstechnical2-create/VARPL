
    const menuButton = document.getElementById("menuToggle");
    const navigation = document.getElementById("navLinks");

    if (menuButton && navigation) {

        menuButton.addEventListener("click", function () {
            const isOpen = navigation.classList.toggle("active");

            menuButton.setAttribute("aria-expanded", String(isOpen));
        });

        navigation.querySelectorAll("a").forEach(function (link) {
            link.addEventListener("click", function () {
                navigation.classList.remove("active");

                menuButton.setAttribute("aria-expanded", "false");
            });
        });
    }

    const year = document.getElementById("currentYear");

    if (year) {
        year.textContent = new Date().getFullYear();
    }

    const blocks = document.querySelectorAll(".sticky-text__block");

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(function (entries) {

            entries.forEach(function (entry) {

                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");

                    observer.unobserve(entry.target);
                }

            });

        }, {
            threshold: 0.15
        });

        blocks.forEach(function (block) {
            observer.observe(block);
        });

    } else {

        blocks.forEach(function (block) {
            block.classList.add("is-visible");
        });

    }

});
