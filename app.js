
// =====================================
// 1. HOME PAGE IMAGE SLIDER
// =====================================

const slides = document.querySelectorAll(".slide");

if (slides.length > 0) {
    let currentSlide = 0;

    slides[currentSlide].classList.add("active");

    function showNextSlide() {
        slides[currentSlide].classList.remove("active");

        currentSlide = (currentSlide + 1) % slides.length;

        slides[currentSlide].classList.add("active");
    }

    setInterval(showNextSlide, 4000);
}


// =====================================
// 2. SCROLL TO TOP BUTTON
// =====================================

const scrollTopBtn = document.createElement("button");

scrollTopBtn.id = "scrollTopBtn";
scrollTopBtn.textContent = "↑";
scrollTopBtn.setAttribute("aria-label", "Scroll to top");

document.body.appendChild(scrollTopBtn);

window.addEventListener("scroll", function () {
    if (window.scrollY > 300) {
        scrollTopBtn.style.display = "block";
    } else {
        scrollTopBtn.style.display = "none";
    }
});

scrollTopBtn.addEventListener("click", function () {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
});


// =====================================
// 3. DESTINATION FILTER
// =====================================

const regionFilter = document.getElementById("regionFilter");
const typeFilter = document.getElementById("typeFilter");
const priceFilter = document.getElementById("priceFilter");

const destinationCards = document.querySelectorAll(".destination-card");
const noResults = document.getElementById("noResults");

function filterDestinations() {

    if (!regionFilter || !typeFilter || !priceFilter) {
        return;
    }

    const selectedRegion = regionFilter.value;
    const selectedType = typeFilter.value;
    const selectedPrice = priceFilter.value;

    let visibleCount = 0;

    destinationCards.forEach(function (card) {

        const region = card.dataset.region;
        const type = card.dataset.type;
        const price = Number(card.dataset.price);

        let matchesRegion =
            selectedRegion === "all" || region === selectedRegion;

        let matchesType =
            selectedType === "all" || type === selectedType;

        let matchesPrice = true;

        if (selectedPrice === "low") {
            matchesPrice = price <= 6000;
        } else if (selectedPrice === "medium") {
            matchesPrice = price > 6000 && price <= 8000;
        } else if (selectedPrice === "high") {
            matchesPrice = price > 8000;
        }

        if (matchesRegion && matchesType && matchesPrice) {
            card.style.display = "";
            visibleCount++;
        } else {
            card.style.display = "none";
        }

    });

    if (noResults) {
        noResults.style.display = visibleCount === 0 ? "block" : "none";
    }
}

if (regionFilter && typeFilter && priceFilter) {
    regionFilter.addEventListener("change", filterDestinations);
    typeFilter.addEventListener("change", filterDestinations);
    priceFilter.addEventListener("change", filterDestinations);
}


// =====================================
// 4. BOOKING COST CALCULATOR
// =====================================

const bookingForm = document.getElementById("bookingForm");

if (bookingForm) {

    const destination = document.getElementById("destination");
    const travelers = document.getElementById("travelers");

    const hotelOption = document.getElementById("hotel");
const guideOption = document.getElementById("guide");

    const subtotalElement = document.getElementById("subtotal");
    const discountElement = document.getElementById("discount");
    const totalElement = document.getElementById("totalCost");
    const groupMessage = document.getElementById("groupMessage");

    const destinationPrices = {
        sundarbans: 8000,
        coxsbazar: 5000,
        sylhet: 6000,
        bandarban: 10000
    };

    function calculateCost() {

        const selectedDestination = destination.value;
        const numberOfTravelers = Number(travelers.value);

        const basePrice = destinationPrices[selectedDestination] || 0;

        const hotelCost = hotelOption && hotelOption.checked ? 2000 : 0;
        const guideCost = guideOption && guideOption.checked ? 1000 : 0;

        const pricePerPerson = basePrice + hotelCost + guideCost;

        const subtotal = pricePerPerson * numberOfTravelers;

        let discount = 0;

        if (numberOfTravelers >= 5) {
            discount = subtotal * 0.10;
        }

        const total = subtotal - discount;

        subtotalElement.textContent = "৳" + subtotal.toLocaleString("en-BD");
        discountElement.textContent = "৳" + discount.toLocaleString("en-BD");
        totalElement.textContent = "৳" + total.toLocaleString("en-BD");

        if (groupMessage) {
            groupMessage.textContent =
                numberOfTravelers >= 5
                ? "Congratulations! You received a 10% group discount."
                : "Book for 5 or more travelers to receive a 10% discount.";
        }
    }

    destination.addEventListener("change", calculateCost);
    travelers.addEventListener("input", calculateCost);

    if (hotelOption) {
        hotelOption.addEventListener("change", calculateCost);
    }

    if (guideOption) {
        guideOption.addEventListener("change", calculateCost);
    }

    calculateCost();


    // BOOKING FORM VALIDATION

    const travelDate = document.getElementById("travelDate");
    const today = new Date();

    const localToday =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");

    travelDate.min = localToday;

    bookingForm.addEventListener("submit", function (event) {

        event.preventDefault();

        if (!bookingForm.checkValidity()) {
            bookingForm.reportValidity();
            return;
        }

        if (travelDate.value < localToday) {
            alert("Please select today or a future travel date.");
            return;
        }

        document.getElementById("bookingMessage").textContent =
            "Your booking inquiry has been submitted successfully!";

        bookingForm.reset();

        calculateCost();
    });

}


// =====================================
// 5. FAQ ACCORDION
// =====================================

const faqQuestions = document.querySelectorAll(".faq-question");

faqQuestions.forEach(function (question) {

    question.setAttribute("aria-expanded", "false");

    question.addEventListener("click", function () {

        const answer = question.nextElementSibling;

        if (answer) {
            answer.classList.toggle("show");

            const isOpen = answer.classList.contains("show");

            question.setAttribute("aria-expanded", String(isOpen));
        }

    });

});


// =====================================
// 6. CONTACT FORM VALIDATION
// =====================================

const contactForm = document.getElementById("contactForm");

if (contactForm) {

    contactForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const name = document.getElementById("name");
        const email = document.getElementById("email");
        const subject = document.getElementById("subject");
        const message = document.getElementById("message");

        const nameError = document.getElementById("nameError");
        const emailError = document.getElementById("emailError");
        const subjectError = document.getElementById("subjectError");
        const messageError = document.getElementById("messageError");
        const successMessage = document.getElementById("contactSuccess");

        nameError.textContent = "";
        emailError.textContent = "";
        subjectError.textContent = "";
        messageError.textContent = "";
        successMessage.textContent = "";

        let isValid = true;

        if (name.value.trim() === "") {
            nameError.textContent = "Please enter your name.";
            isValid = false;
        }

        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(email.value.trim())) {
            emailError.textContent = "Please enter a valid email address.";
            isValid = false;
        }

        if (subject.value.trim() === "") {
            subjectError.textContent = "Please enter a subject.";
            isValid = false;
        }

        if (message.value.trim().length < 10) {
            messageError.textContent =
                "Message must contain at least 10 characters.";
            isValid = false;
        }

        if (isValid) {
            successMessage.textContent =
                "Your message has been submitted successfully!";

            contactForm.reset();
        }

    });

}
