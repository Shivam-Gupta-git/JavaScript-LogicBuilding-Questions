//Create you project here from scratch

// Use moviesList array for displaing the Name in the dropdown menu

/****** 
1. Using the given MovieList Array update the dropdown menu and append it to the select element with class "selectMovie".

2. Each option created should have an event attached to it.

3. The event should do the following operation:-
update the movie name and movie Price on the elements with the id "movieName" and "moviePrice" respectively
change the total Price of the element with the id "totalPrice" according to the price of the Movie.

4. There should be a default Movie name as "Flash" and a movie Price as "7" which should be updated on selecting other options.

5. For the Seats:-
You can access all seats using "#seatCont .seat" in the querySelectorAll.
Some seats are already occupied and have class "seat occupied".
Add event listeners to seats other than the occupied ones.

6- The event listener should add the following functionalities:-
If the seat is not already selected select the seat and add "selected" to the classList of the seat.
If the seat is selected deselect the seat and remove the "selected" from the classList.
-The price should be updated based on each selection of seat.
-The seat selected should be added to the element with Id "selectedSeatsHolder" to show how many seats have been selected.

7. The continue button should have an event listener which should be able to perform:-
If there is no seat selected then the alert the user "Oops no seat Selected".
If there are some selected seats then alert the user "Yayy! Your Seats have been booked".
For all the seats that are selected remove "Selected" from the classList and add "occupied" to it.
Update the Price and set it to 0.
Update the seatHolderSection to its default value which is a span with textContent "No seat Selected".

8- For the cancel button add the event listener which should be able to perform the following operation:-
should be able to remove the "selected" from the classList of the selected seats.
Update the Price and set it to 0.
Update the seatHolderSection to its default value which is a span with textContent "No seat Selected".
 */

const moviesList = [
  { movieName: "Flash", price: 7 },
  { movieName: "Spiderman", price: 5 },
  { movieName: "Batman", price: 4 },
];

// DOM Elements
const selectMovie = document.querySelector("#selectMovie");
const movieName = document.querySelector("#movieName");
const moviePrice = document.querySelector("#moviePrice");
const totalPrice = document.querySelector("#totalPrice");

const selectedSeatsHolder = document.querySelector("#selectedSeatsHolder");
const numberOfSeat = document.querySelector("#numberOfSeat");

const seats = document.querySelectorAll("#seatCont .seat");

const proceedBtn = document.querySelector("#proceedBtn");
const cancelBtn = document.querySelector("#cancelBtn");

// Default Movie
let selectedMoviePrice = 7;

// Store selected seats
let selectedSeats = [];

// ----------------------------------
// 1. Populate Movie Dropdown
// ----------------------------------

moviesList.forEach((movie) => {
  const option = document.createElement("option");

  option.value = movie.price;
  option.textContent = `${movie.movieName} ($${movie.price})`;

  selectMovie.appendChild(option);

  // Add event listener to each option
  option.addEventListener("click", () => {
    movieName.textContent = movie.movieName;
    moviePrice.textContent = `$ ${movie.price}`;
    selectedMoviePrice = movie.price;

    updateTotalPrice();
  });
});

// Set default movie
movieName.textContent = "Flash";
moviePrice.textContent = "$ 7";

// ----------------------------------
// 2. Movie Selection Event
// ----------------------------------

selectMovie.addEventListener("change", () => {
  const selectedMovie = moviesList[selectMovie.selectedIndex];

  movieName.textContent = selectedMovie.movieName;
  moviePrice.textContent = `$ ${selectedMovie.price}`;

  selectedMoviePrice = selectedMovie.price;

  updateTotalPrice();
});

// ----------------------------------
// 3. Seat Selection
// ----------------------------------

seats.forEach((seat) => {
  seat.addEventListener("click", () => {

    // Prevent selecting occupied seats
    if (seat.classList.contains("occupied")) {
      return;
    }

    // Check whether seat is already selected
    if (seat.classList.contains("selected")) {

      // Deselect seat
      seat.classList.remove("selected");

      // Remove seat from array
      selectedSeats = selectedSeats.filter(
        (selectedSeat) => selectedSeat !== seat
      );

    } else {

      // Select seat
      seat.classList.add("selected");

      // Add seat to array
      selectedSeats.push(seat);
    }

    updateSelectedSeats();
    updateTotalPrice();
  });
});

// ----------------------------------
// 4. Update Selected Seats
// ----------------------------------

function updateSelectedSeats() {

  // Update number of selected seats
  numberOfSeat.textContent = selectedSeats.length;

  // Clear previous content
  selectedSeatsHolder.innerHTML = "";

  // Check if array is empty
  if (selectedSeats.length === 0) {

    const span = document.createElement("span");

    span.classList.add("noSelected");
    span.textContent = "No Seat Selected";

    selectedSeatsHolder.appendChild(span);

    return;
  }

  // Display selected seats
  selectedSeats.forEach((seat, index) => {

    const span = document.createElement("span");

    span.classList.add("selectedSeat");
    span.textContent = `Seat ${index + 1}`;

    selectedSeatsHolder.appendChild(span);
  });
}

// ----------------------------------
// 5. Update Total Price
// ----------------------------------

function updateTotalPrice() {

  const total = selectedSeats.length * selectedMoviePrice;

  totalPrice.textContent = `$ ${total}`;
}

// ----------------------------------
// 6. Continue Button
// ----------------------------------

proceedBtn.addEventListener("click", () => {

  // Check whether any seat is selected
  if (selectedSeats.length === 0) {

    alert("Oops no seat Selected");

    return;
  }

  alert("Yayy! Your Seats have been booked");

  // Convert selected seats into occupied seats
  selectedSeats.forEach((seat) => {

    seat.classList.remove("selected");
    seat.classList.add("occupied");

  });

  // Empty selected seats array
  selectedSeats = [];

  // Reset price and selected seats section
  updateSelectedSeats();
  updateTotalPrice();
});

// ----------------------------------
// 7. Cancel Button
// ----------------------------------

cancelBtn.addEventListener("click", () => {

  // Remove selected class from all selected seats
  selectedSeats.forEach((seat) => {

    seat.classList.remove("selected");

  });

  // Empty selected seats array
  selectedSeats = [];

  // Reset price and selected seats section
  updateSelectedSeats();
  updateTotalPrice();
});