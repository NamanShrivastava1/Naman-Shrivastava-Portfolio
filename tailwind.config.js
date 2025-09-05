// tailwind.config.js
export default {
    content: ["./index.html", "./src/**/*.{js,jsx}"],
    theme: {
        extend: {
            colors: {
                dusk: "#1a1a1d",
                rust: "#e14b3b",
                ink: "#0f0f10",
            },
            fontFamily: {
                pixel: ['"Press Start 2P"', "ui-monospace", "monospace"],
            },
            boxShadow: {
                pixel: "0 0 0 2px #000, 0 0 0 4px #fff",
            },
        },
    },
    plugins: [],
};
