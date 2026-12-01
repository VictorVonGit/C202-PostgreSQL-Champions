document
.querySelectorAll(".aero-btn")
.forEach(button => {

    button.addEventListener("click", () => {

        button.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(.92)" },
                { transform: "scale(1.05)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 300,
                easing: "cubic-bezier(.2,.9,.3,1.3)"
            }
        );

    });

});