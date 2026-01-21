import https from "https"
import readline from "readline"

const r1 = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// please signup in exchange rate and 1500 request 
const API_KEY = "fe62e5926faffe4a1932987a";
const url = `https://v6.exchangerate-api.com/v6/${API_KEY}/latest/USD`

const getCurrency = () => {
    return new Promise((resolve, reject) => {
        https.get(url, (response) => {
            let data = "";

            response.on("data", (chunk) => {
                data += chunk;
            });

            response.on("end", () => {
                try {
                    resolve(JSON.parse(data));
                } catch (err) {
                    reject(err);
                }
            });

            response.on("error", (err) => {
                reject(err);
            });
        });
    });
};


const handleInput = (value) => {
    if (isNaN(+value)) {

        console.log("please enter number not a string");
        handleUsdValue();
        return;
    }
    r1.question("please enter a currency like (eg : INR,USD,AUD) : ", async (cur) => {
        try {
            const data = await getCurrency();
            const converter = data?.conversion_rates?.[cur.toUpperCase()];
            if (typeof converter === "number") {
                const finalValue = converter * (+value);
                console.log(`${value} usd -> ${finalValue}`);
                r1.close();
            }
            else {
                console.log("please enter valid curency name like (eg : INR,USD,AUD)");
                handleInput(value);
                return;
            }

        }
        catch (err) {
            console.log("error " + err.message);
        }

    })

}

const handleUsdValue = () => {
    r1.question("enter a usd amount to convert estimate amount : ", handleInput);
}

handleUsdValue();