const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());

// Khai báo giá cho tất cả các ID xe ở trên
const dealerPricing = {
    1: [{ dealer: "Downtown Motors", price: "$25,000" }, { dealer: "Uptown Auto", price: "$24,500" }],
    2: [{ dealer: "Family Car Center", price: "$30,000" }, { dealer: "City Drive", price: "$31,200" }],
    3: [{ dealer: "Sports Auto", price: "$40,000" }, { dealer: "Elite Motors", price: "$39,800" }],
    4: [{ dealer: "Chevy Hub", price: "$35,000" }, { dealer: "Muscle Cars Inc", price: "$36,000" }],
    5: [{ dealer: "Luxury Auto", price: "$45,000" }, { dealer: "Euro Drive", price: "$44,500" }],
    6: [{ dealer: "Merc Dealer VN", price: "$50,000" }, { dealer: "Global Motors", price: "$49,900" }]
};

app.get('/pricing', (req, res) => {
    const productId = req.query.productId;
    
    if (productId && dealerPricing[productId]) {
        res.json(dealerPricing[productId]);
    } else if (productId === "all") {
        let allPrices = [];
        for (let key in dealerPricing) {
            allPrices = allPrices.concat(dealerPricing[key]);
        }
        res.json(allPrices);
    } else {
        res.json([]);
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`API is running on port ${PORT}`));