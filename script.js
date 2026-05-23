const buses = [
    {
        name: "Orange Travels",
        time: "08:00 PM - 06:00 AM",
        price: 899
    },
    {
        name: "VRL Travels",
        time: "09:00 PM - 07:00 AM",
        price: 999
    },
    {
        name: "SRS Travels",
        time: "10:00 PM - 08:00 AM",
        price: 799
    }
];

const busList = document.getElementById('busList');
let selectedSeats = [];

function searchBus() {
    busList.innerHTML = '';

    buses.forEach(bus => {
        busList.innerHTML += `
            <div class="bus-card">
                <h3>${bus.name}</h3>
                <p>${bus.time}</p>
                <h2>₹${bus.price}</h2>
                <button class="book-btn" onclick="openModal()">
                    Select Seat
                </button>
            </div>
        `;
    });
}

function openModal() {
    document.getElementById('seatModal').style.display = 'block';

    const seatContainer = document.getElementById('seats');
    seatContainer.innerHTML = '';

    for(let i=1; i<=20; i++) {
        const seat = document.createElement('div');
        seat.classList.add('seat');
        seat.innerText = i;

        seat.addEventListener('click', () => {
            seat.classList.toggle('selected');

            if(selectedSeats.includes(i)) {
                selectedSeats = selectedSeats.filter(s => s !== i);
            } else {
                selectedSeats.push(i);
            }
        });

        seatContainer.appendChild(seat);
    }
}

function closeModal() {
    document.getElementById('seatModal').style.display = 'none';
}

function confirmBooking() {
    const name = document.getElementById('passengerName').value;

    if(!name) {
        alert('Please enter passenger name');
        return;
    }

    if(selectedSeats.length === 0) {
        alert('Please select at least one seat');
        return;
    }

    alert(`Booking Confirmed!\n\nPassenger: ${name}\nSeats: ${selectedSeats.join(', ')}`);

    closeModal();
    selectedSeats = [];
}
