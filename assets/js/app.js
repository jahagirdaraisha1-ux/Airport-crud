const cl = console.log;

// Selectors
const flightForm = document.getElementById('flightForm');
const flightNumberControl = document.getElementById('flightNumber');
const airlineNameControl = document.getElementById('airlineName');
const sourceControl = document.getElementById('source');
const destinationControl = document.getElementById('destination');
const departureTimeControl = document.getElementById('departureTime');
const arrivalTimeControl = document.getElementById('arrivalTime');
const flightStatusControl = document.getElementById('flightStatus');
const flightContainer = document.getElementById('flightContainer');

const addFlightBtn = document.getElementById('addFlightBtn');
const updateFlightBtn = document.getElementById('updateFlightBtn');


// Database

let flightsArr = [
    {
        flightNumber: "AI101",
        airlineName: "Air India",
        source: "Mumbai",
        destination: "Delhi",
        departureTime: "09:00",
        arrivalTime: "11:15",
        flightStatus: "Scheduled",
        flightId: "101"
    },
    {
        flightNumber: "6E202",
        airlineName: "IndiGo",
        source: "Pune",
        destination: "Bangalore",
        departureTime: "12:30",
        arrivalTime: "14:00",
        flightStatus: "Boarding",
        flightId: "102"
    }
];

if (localStorage.getItem('flightsArr')) {
    flightsArr = JSON.parse(localStorage.getItem('flightsArr'));
}

// save data

function saveData() {
    localStorage.setItem('flightsArr',JSON.stringify(flightsArr));
}


// Create + Read Functionality

function creatList (arr){
    let result = '';
    arr.forEach((ele,i)=>{
        result +=`
        <tr>
           <td>${i + 1}</td>
           <td>${ele.flightNumber}</td>
           <td>${ele.airlineName}</td>
           <td>${ele.source}</td>
           <td>${ele.destination}</td>
           <td>${ele.departureTime}</td>
           <td>${ele.arrivalTime}</td>
           <td>${ele.flightStatus}</td> 
           
           <td>
             <button class="edit-btn"data-id="${ele.flightId}" onclick="onEdit(this)">Edit</button>
             <button class="remove-btn"data-id="${ele.flightId}" onclick="onRemove(this)">Delete</button>
           </td> 
           </tr>
           `;
    });
    flightContainer.innerHTML = result;
} 
  creatList(flightsArr);

// Add Functionality

function onFlightAdd(eve){
    eve.preventDefault();
    let flightObj = {
        flightNumber: flightNumberControl.value,
        airlineName: airlineNameControl.value,
        source: sourceControl.value,
        destination: destinationControl.value,
        departureTime: departureTimeControl.value,
        arrivalTime: arrivalTimeControl.value,
        flightStatus: flightStatusControl.value,
        
        flightId: crypto.randomUUID()
    };
    flightsArr.push(flightObj);

    creatList(flightsArr);

    flightForm.reset();
    saveData();
    swal.fire({
        title: 'Flight added successfully!',
        timer: 3000,
        icon: 'success'
    });
}

// Edit Functionality

function onEdit(ele) {
    let EDIT_ID = ele.dataset.id;
    
    let EDIT_OBJ = flightsArr.find(flight => {
        return flight.flightId === EDIT_ID;
    });

    if(!EDIT_OBJ) return;

    flightNumberControl.value = EDIT_OBJ.flightNumber;
    airlineNameControl.value = EDIT_OBJ.airlineName;
    sourceControl.value = EDIT_OBJ.source;
    destinationControl.value = EDIT_OBJ.destination;
    departureTimeControl.value = EDIT_OBJ.departureTime;
    arrivalTimeControl.value = EDIT_OBJ.arrivalTime;
    flightStatusControl.value = EDIT_OBJ.flightStatus;
    
    addFlightBtn.classList.add('d-none');
    updateFlightBtn.classList.remove('d-none')

    flightForm.setAttribute('data-edit-id',EDIT_ID);

}

// Update Functionality

function onFlightUpdate() {

    let UPDATE_ID = flightForm.getAttribute('data-edit-id');

    let UPDATED_OBJ = flightsArr.find(flight => {
        return flight.flightId === UPDATE_ID;
    });

    if (!UPDATED_OBJ) return;

    UPDATED_OBJ.flightNumber = flightNumberControl.value;
    UPDATED_OBJ.airlineName = airlineNameControl.value;
    UPDATED_OBJ.source = sourceControl.value;
    UPDATED_OBJ.destination = destinationControl.value;
    UPDATED_OBJ.departureTime = departureTimeControl.value;
    UPDATED_OBJ.arrivalTime = arrivalTimeControl.value;
    UPDATED_OBJ.flightStatus = flightStatusControl.value;

     creatList(flightsArr);
     saveData();
     swal.fire({
        title: 'Flight update successfully!',
        timer: 3000,
        icon: 'success'
    });

    flightForm.reset();

    updateFlightBtn.classList.add('d-none');
    addFlightBtn.classList.remove('d-none')

    flightForm.removeAttribute('data-edit-id');

}


// Remove Functionality

function onRemove(ele) {
    let getconfirm = confirm('Are you sure?')
    if(getconfirm){

    let REMOVE_ID = ele.dataset.id;

    let removeIndex = flightsArr.findIndex(flight => {
        return flight.flightId === REMOVE_ID;
    });

    if (removeIndex === -1) return;

    flightsArr.splice(removeIndex, 1);

     creatList(flightsArr);
}
     saveData();
     swal.fire({
        title: 'Flight remove successfully!',
        timer: 3000,
        icon: 'success'
    });

}


// Event Listeners

flightForm.addEventListener('submit', onFlightAdd);

updateFlightBtn.addEventListener('click', onFlightUpdate);