document
.querySelectorAll(".git-btn")
.forEach(button => {

    button.addEventListener("mouseenter", () => {
        button._anim = button.animate(
            [
                { transform: "scale(1.1)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 750,
                iterations: Infinity,
                direction: "alternate",
                easing: "ease-in-out"
            }
        );
    });

    button.addEventListener("mouseleave", () => {
        if (button._anim) {
            button._anim.cancel();
        }
    });

    button.addEventListener("click", () => {
        button.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(.92)" },
                { transform: "scale(1.1)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 500,
                easing: "cubic-bezier(.2,.9,.3,1.3)"
            }
        );

    });

});