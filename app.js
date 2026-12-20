
document.addEventListener('DOMContentLoaded', function() {

    const form = document.getElementById('patient-form');

    const patientsTable = document
        .getElementById('patients-table')
        .getElementsByTagName('tbody')[0];

    const formHeading = document.getElementById('form-heading');

    const submitBtn = document.getElementById('submit-btn');

    // Array to store patient records
    let patients = [];

    let isEditing = false;

    let editId = null;

    // Display Patients
    function displayPatients() {

        patientsTable.innerHTML = '';

        patients.forEach(function(patient) {

            const row = patientsTable.insertRow();

            row.insertCell(0).textContent = patient.name;

            row.insertCell(1).textContent = patient.age;

            row.insertCell(2).textContent = patient.disease;

            const actionCell = row.insertCell(3);

            // Edit Button
            const editButton = document.createElement('button');

            editButton.textContent = 'Edit';

            editButton.className = 'edit-btn';

            editButton.addEventListener('click', function() {
                editPatient(patient.id);
            });

            // Delete Button
            const deleteButton = document.createElement('button');

            deleteButton.textContent = 'Delete';

            deleteButton.className = 'delete-btn';

            deleteButton.addEventListener('click', function() {
                deletePatient(patient.id);
            });

            actionCell.appendChild(editButton);

            actionCell.appendChild(deleteButton);

        });
    }


    // Add or Update Patient
    form.addEventListener('submit', function(event) {

        event.preventDefault();

        const name = document.getElementById('name').value;

        const age = document.getElementById('age').value;

        const disease = document.getElementById('disease').value;


        if (isEditing) {

            // Update Existing Patient

            const patient = patients.find(function(p) {
                return p.id === editId;
            });

            if (patient) {

                patient.name = name;

                patient.age = age;

                patient.disease = disease;

            }

            isEditing = false;

            editId = null;

            formHeading.textContent = 'Add New Patient';

            submitBtn.textContent = 'Add Patient';

        } else {

            // Add New Patient

            const newPatient = {

                id: Date.now(),

                name: name,

                age: age,

                disease: disease

            };

            patients.push(newPatient);

        }

        form.reset();

        displayPatients();

    });


    // Edit Patient
    function editPatient(id) {

        const patient = patients.find(function(p) {
            return p.id === id;
        });

        if (patient) {

            document.getElementById('name').value = patient.name;

            document.getElementById('age').value = patient.age;

            document.getElementById('disease').value = patient.disease;

            isEditing = true;

            editId = id;

            formHeading.textContent = 'Edit Patient';

            submitBtn.textContent = 'Update Patient';

        }

    }


    // Delete Patient
    function deletePatient(id) {

        patients = patients.filter(function(patient) {
            return patient.id !== id;
        });

        displayPatients();

    }

});
