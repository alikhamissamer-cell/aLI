
document.addEventListener("DOMContentLoaded", function () {

    // نموذج التواصل
    const contactForm = document.getElementById("contactForm");
    const formMessage = document.getElementById("formMessage");

    if (contactForm && formMessage) {
        contactForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();
            const email = document.getElementById("email").value.trim();
            const service = document.getElementById("service").value;
            const message = document.getElementById("message").value.trim();

            if (!name || !email || !service || !message) {
                formMessage.textContent = "من فضلك أكمل جميع البيانات";
                return;
            }

            formMessage.textContent =
                "تم تجهيز رسالتك بنجاح، لكن يجب ربط نموذج التواصل بخدمة إرسال.";

            contactForm.reset();
        });
    }

    // التنقل السلس بين أقسام الموقع
    document.querySelectorAll('a[href^="#"]').forEach(function (link) {
        link.addEventListener("click", function () {
            const target = document.querySelector(this.getAttribute("href"));

            if (target) {
                target.scrollIntoView({
                    behavior: "smooth"
                });
            }
        });
    });

});
