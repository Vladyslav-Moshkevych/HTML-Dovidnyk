* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

html {
    scroll-behavior: smooth;
}

body {
    font-family: Arial, sans-serif;
    background: #f0f2f5;
    color: #333;
    line-height: 1.6;
    font-size: 16px;
}

header {
    background: linear-gradient(135deg, #263b80, #4776c7);
    color: white;
    text-align: center;
    padding: clamp(24px, 5vw, 40px) 16px;
}

header h1 {
    font-size: clamp(25px, 4vw, 36px);
    margin-bottom: 10px;
}

header p {
    font-size: clamp(16px, 2vw, 18px);
}

.menu-toggle {
    display: none;
    width: 100%;
    min-height: 48px;
    padding: 12px 16px;
    border: 0;
    border-radius: 0;
    background: #192b60;
    color: white;
    font-size: 16px;
    font-weight: bold;
    text-align: left;
    cursor: pointer;
}

nav {
    display: flex;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 8px 22px;
    background: #192b60;
    padding: 14px 16px;
}

nav a {
    display: inline-flex;
    align-items: center;
    min-height: 44px;
    color: white;
    text-decoration: none;
    font-weight: bold;
    padding: 8px;
}

nav a:hover,
nav a:focus-visible {
    color: #ffd166;
}

main {
    width: min(100% - 32px, 1000px);
    margin: 30px auto;
}

section {
    min-width: 0;
    background: white;
    padding: clamp(18px, 3vw, 25px);
    margin-bottom: 25px;
    border-radius: 12px;
    box-shadow: 0 3px 10px rgba(0,0,0,0.1);
    overflow-wrap: anywhere;
}

section h2 {
    color: #263b80;
    margin-bottom: 15px;
    border-bottom: 2px solid #4776c7;
    padding-bottom: 10px;
    font-size: clamp(20px, 3vw, 25px);
}

section h3 {
    margin-top: 20px;
    color: #4776c7;
}

section p {
    margin: 10px 0;
}

code {
    display: block;
    max-width: 100%;
    overflow-x: auto;
    white-space: pre-wrap;
    overflow-wrap: anywhere;
    background: #e9edf5;
    padding: 12px;
    margin: 10px 0;
    border-radius: 6px;
    color: #263b80;
}

img, video, iframe {
    max-width: 100%;
    height: auto;
}

button {
    background: #315da8;
    color: white;
    border: none;
    padding: 12px 20px;
    margin: 8px 5px;
    border-radius: 7px;
    cursor: pointer;
    font-size: 16px;
    min-height: 44px;
}

button:hover,
button:focus-visible {
    background: #192b60;
}

#newElement {
    margin-top: 15px;
    color: #263b80;
    font-weight: bold;
}

footer {
    background: #192b60;
    color: white;
    text-align: center;
    padding: 25px 16px;
    margin-top: 30px;
}

footer p {
    overflow-wrap: anywhere;
}

/* Планшети */
@media (min-width: 768px) and (max-width: 1023px) {
    main {
        width: min(100% - 40px, 900px);
    }

    section {
        padding: 22px;
    }

    nav {
        gap: 6px 12px;
    }
}

/* Смартфони */
@media (max-width: 767px) {
    header {
        padding: 26px 14px;
    }

    .menu-toggle {
        display: block;
    }

    nav {
        display: none;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        padding: 6px 12px 12px;
    }

    nav.open {
        display: flex;
    }

    nav a {
        width: 100%;
        justify-content: center;
        border-top: 1px solid rgba(255,255,255,0.15);
        margin: 0;
    }

    main {
        width: calc(100% - 24px);
        margin: 18px auto;
    }

    section {
        padding: 18px;
        margin-bottom: 18px;
    }

    button {
        width: 100%;
        margin: 6px 0;
    }

    footer {
        padding: 20px 12px;
    }
}

/* Дуже вузькі екрани */
@media (max-width: 380px) {
    main {
        width: calc(100% - 16px);
    }

    section {
        padding: 14px;
    }
}
