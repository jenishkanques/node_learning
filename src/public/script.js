const btn = document.getElementById("form");
btn.addEventListener("submit", async (event) => {
    event.preventDefault();
    try {
        const formData = new FormData(event.target);
        const url = formData.get("url");
        const shortUrl = formData.get("shortUrl");

        const res = await fetch("/shortener", {
            method: "POST",
            headers: { "Content-Type": "Application/json" },
            body: JSON.stringify({ url, shortUrl })
        });
        const data = await res.json();
        // console.log(data, "data");
        if (!res.ok) {
            throw new Error(data.message);
        }
        const content = "successfully submit data!";
        const p = document.createElement('p');
        p.textContent = content;   // add text to <p>
        btn.appendChild(p);
        p.classList.add('success-msg');
        setTimeout(() => {
            p.remove();
        }, 3000)
    }
    catch (err) {
        alert(err.message)
        console.log(err.message);

    }
    // event.target.reset();
    // Clear the form after logging

});
