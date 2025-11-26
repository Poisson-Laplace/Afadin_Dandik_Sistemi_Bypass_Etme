// Otomatik ileri tuşu basma
(function autoNext() {
    const interval = 1000; // 1 saniyede bir kontrol

    const timer = setInterval(() => {
        let nextBtn = document.querySelector("#next");

        if(nextBtn) {
            // Eğer buton görünürse ve aktif değilse, aktif hale getir
            if(nextBtn.classList.contains("cs-disabled") || nextBtn.getAttribute("aria-disabled") === "true") {
                nextBtn.classList.remove("cs-disabled");
                nextBtn.removeAttribute("aria-disabled");
            }

            // Tıklamayı simüle et
            nextBtn.click();
            console.log("Next button clicked!");
        } else {
            console.log("Next button bulunamadı, bekleniyor...");
        }
    }, interval);

    // İstersen stop etmek için: clearInterval(timer);
    // ya da ctrl+c
})();
