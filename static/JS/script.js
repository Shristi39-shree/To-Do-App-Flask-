// ===============================
// Page Loaded
// ===============================

document.addEventListener("DOMContentLoaded", () => {

    // ===============================
    // Auto Hide Flash Messages
    // ===============================

    const flashes = document.querySelectorAll(".flash");

    flashes.forEach((flash) => {

        setTimeout(() => {

            flash.style.opacity = "0";
            flash.style.transform = "translateY(-20px)";

            setTimeout(() => {
                flash.remove();
            }, 500);

        }, 3000);

    });

    // ===============================
    // Dark Mode
    // ===============================

    const themeBtn = document.getElementById("theme-btn");

    if (themeBtn) {

        if (localStorage.getItem("theme") === "dark") {

            document.body.classList.add("dark");
            themeBtn.innerHTML = "☀️";

        }

        themeBtn.addEventListener("click", () => {

            document.body.classList.toggle("dark");

            if (document.body.classList.contains("dark")) {

                localStorage.setItem("theme", "dark");
                themeBtn.innerHTML = "☀️";

            } else {

                localStorage.setItem("theme", "light");
                themeBtn.innerHTML = "🌙";

            }

        });

    }

    // ===============================
    // Scroll To Top
    // ===============================

    const scrollBtn = document.getElementById("scrollBtn");

    window.addEventListener("scroll", () => {

        if (window.scrollY > 200) {

            scrollBtn.style.display = "block";

        } else {

            scrollBtn.style.display = "none";

        }

    });

    scrollBtn.addEventListener("click", () => {

        window.scrollTo({

            top: 0,
            behavior: "smooth"

        });

    });

    // ===============================
    // Button Hover Animation
    // ===============================

    const buttons = document.querySelectorAll(".btn, .btn-small");

    buttons.forEach(button => {

        button.addEventListener("mouseenter", () => {

            button.style.transform = "translateY(-3px) scale(1.02)";

        });

        button.addEventListener("mouseleave", () => {

            button.style.transform = "translateY(0) scale(1)";

        });

    });

    // ===============================
    // Table Row Animation
    // ===============================

    const rows = document.querySelectorAll(".task-table tbody tr");

    rows.forEach((row, index) => {

        row.style.opacity = "0";
        row.style.transform = "translateY(20px)";

        setTimeout(() => {

            row.style.transition = "0.5s";
            row.style.opacity = "1";
            row.style.transform = "translateY(0)";

        }, index * 120);

    });

});