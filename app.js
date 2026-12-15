const express = require("express");

const app = express();

app.use(express.static("public"));

const PORT = process.env.PORT || 8080;

const offers = [
    {
        title: "Grocery Special",
        discount: "50% OFF",
        description: "Special discounts on groceries."
    },
    {
        title: "Weekend Offer",
        discount: "BUY 1 GET 1",
        description: "Exclusive weekend shopping offers."
    },
    {
        title: "Festival Sale",
        discount: "30% OFF",
        description: "Special festival discounts."
    }
];

app.get("/", (req, res) => {
    res.send(`
        <!DOCTYPE html>
        <html>
        <head>
            <title>SmartStore Ads</title>
            <link rel="stylesheet" href="/style.css">
        </head>
        <body>
            <header>
                <h1>SmartStore Ads</h1>
                <p>Your local store, your best offers!</p>
            </header>

            <main>
                <h2>Latest Advertisements</h2>

                <div class="offers">
                    ${offers.map(offer => `
                        <div class="card">
                            <h2>${offer.title}</h2>
                            <h1>${offer.discount}</h1>
                            <p>${offer.description}</p>
                        </div>
                    `).join("")}
                </div>
            </main>
        </body>
        </html>
    `);
});

app.get("/health", (req, res) => {
    res.status(200).json({
        status: "healthy",
        application: "SmartStore Ads"
    });
});

module.exports = app;

if (require.main === module) {
    app.listen(PORT, () => {
        console.log(`Application running on port ${PORT}`);
    });
}