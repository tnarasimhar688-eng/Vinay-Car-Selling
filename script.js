const cars = [

    {
        name: "BMW 3 Series",
        brand: "BMW",
        price: 6500000,
        fuel: "Petrol",
        year: 2024,
        type: "New",
        image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?w=600"
    },

    {
        name: "Audi A6",
        brand: "Audi",
        price: 5500000,
        fuel: "Diesel",
        year: 2023,
        type: "Used",
        image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?w=600"
    },

    {
        name: "Mercedes Benz",
        brand: "Mercedes",
        price: 7500000,
        fuel: "Petrol",
        year: 2024,
        type: "New",
        image: "https://images.unsplash.com/photo-1618843479313-40f8afb4b4d8?w=600"
    },

    {
        name: "Tata Nexon EV",
        brand: "Tata",
        price: 1800000,
        fuel: "Electric",
        year: 2024,
        type: "Used",
        image: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?w=600"
    },

    {
        name: "Toyota Fortuner",
        brand: "Toyota",
        price: 4200000,
        fuel: "Diesel",
        year: 2023,
        type: "Used",
        image: "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600"
    }

];


// DISPLAY CARS

function displayCars(list) {

    const container = document.getElementById("carContainer");

    container.innerHTML = "";

    if (list.length === 0) {
        container.innerHTML = "<h3>No cars found!</h3>";
        return;
    }

    list.forEach((car, index) => {

        container.innerHTML += `

        <div class="car-card">

            <img src="${car.image}" alt="${car.name}">

            <div class="car-info">

                <h3>${car.name}</h3>

                <p>Year: ${car.year}</p>

                <p>Fuel: ${car.fuel}</p>

                <p>Condition: ${car.type}</p>

                <div class="price">
                    ₹${car.price.toLocaleString("en-IN")}
                </div>

                <button onclick="enquire('${car.name}')">
                    Enquire Now
                </button>

            </div>

        </div>

        `;

    });

}


// SEARCH AND FILTER

function filterCars() {

    const search = document.getElementById("search")
        .value.toLowerCase();

    const brand = document.getElementById("brand").value;

    const fuel = document.getElementById("fuel").value;

    const filtered = cars.filter(car => {

        return (

            car.name.toLowerCase().includes(search) &&

            (brand === "all" || car.brand === brand) &&

            (fuel === "all" || car.fuel === fuel)

        );

    });

    displayCars(filtered);

}


// WHATSAPP ENQUIRY

function enquire(carName) {

    const phone = "919876543210";

    const message = `Hello, I am interested in ${carName}. Please share more details.`;

    window.open(
        `https://wa.me/${phone}?text=${encodeURIComponent(message)}`,
        "_blank"
    );

}


// SELL CAR FORM

document.getElementById("sellForm")
.addEventListener("submit", function(e) {

    e.preventDefault();

    const name = document.getElementById("sellerName").value;

    const model = document.getElementById("carName").value;

    const price = document.getElementById("carPrice").value;

    const phone = document.getElementById("sellerPhone").value;

    const message =
    `Hello AutoWorld!
    Seller: ${name}
    Car: ${model}
    Expected Price: ₹${price}
    Phone: ${phone}`;

    document.getElementById("sellMessage").innerText =
    "Opening WhatsApp to submit your car details!";

    window.open(
        `https://wa.me/919876543210?text=${encodeURIComponent(message)}`,
        "_blank"
    );

});


// INITIAL DISPLAY

displayCars(cars);
