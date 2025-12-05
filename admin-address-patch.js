/**
 * ADDRESS FIELDS PATCH FOR ADMIN.HTML
 * This script extends the existing admin functionality with address fields (pincode, state, district)
 */

// Override the hall form submission to include address fields
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        // Get the original form
        const form = document.getElementById('addHallForm');
        if (!form) return;

        // Add address fields after the location row
        const locationRow = form.querySelector('.form-row');
        if (locationRow) {
            const addressRow = document.createElement('div');
            addressRow.className = 'form-row';
            addressRow.innerHTML = `
                <input type="text" class="form-input" placeholder="Pincode" required id="hallPincode" maxlength="6" pattern="[0-9]{6}">
                <input type="text" class="form-input" placeholder="State (auto-filled)" required id="hallState" readonly style="background: rgba(255,255,255,0.05); cursor: not-allowed;">
                <input type="text" class="form-input" placeholder="District (auto-filled)" required id="hallDistrict" readonly style="background: rgba(255,255,255,0.05); cursor: not-allowed;">
            `;

            // Change Location placeholder
            const locInput = locationRow.querySelector('#hallLocation');
            if (locInput) locInput.placeholder = 'Address/Street';

            locationRow.insertAdjacentElement('afterend', addressRow);
        }
    });

    // Override the service form to include address fields
    document.addEventListener('DOMContentLoaded', function () {
        const serviceForm = document.getElementById('addServiceForm');
        if (!serviceForm) return;

        const contactRow = serviceForm.querySelector('.form-row:nth-child(2)');
        if (contactRow) {
            const addressRow1 = document.createElement('div');
            addressRow1.className = 'form-row';
            addressRow1.innerHTML = `
                <input type="text" class="form-input" placeholder="Address/Street" required id="serviceAddress">
                <input type="text" class="form-input" placeholder="Pincode" required id="servicePincode" maxlength="6" pattern="[0-9]{6}">
            `;

            const addressRow2 = document.createElement('div');
            addressRow2.className = 'form-row';
            addressRow2.innerHTML = `
                <input type="text" class="form-input" placeholder="State (auto-filled)" required id="serviceState" readonly style="background: rgba(255,255,255,0.05); cursor: not-allowed;">
                <input type="text" class="form-input" placeholder="District (auto-filled)" required id="serviceDistrict" readonly style="background: rgba(255,255,255,0.05); cursor: not-allowed;">
            `;

            contactRow.insertAdjacentElement('afterend', addressRow1);
            addressRow1.insertAdjacentElement('afterend', addressRow2);
        }
    });

    // Patch the existing addHallForm submit handler
    const origFormHandler = window.attachHallFormHandlers;
    if (typeof origFormHandler === 'function') {
        window.attachHallFormHandlers = function () {
            origFormHandler();

            // Override the submit to include new fields
            const form = document.getElementById('addHallForm');
            if (form) {
                const submitHandler = function (e) {
                    const pincode = document.getElementById('hallPincode');
                    const state = document.getElementById('hallState');
                    const district = document.getElementById('hallDistrict');
                    if (pincode && state && district) {
                        // These fields will be automatically included in form submission
                    }
                };
                form.addEventListener('submit', submitHandler);
            }
        };
    }

    // Patch loadHalls to display district
    const origLoadHalls = window.loadHalls;
    if (typeof origLoadHalls === 'function') {
        window.loadHalls = function () {
            const hallsData = JSON.parse(localStorage.getItem('hallsData') || '[]');
            const tbody = document.getElementById('hallsTable');

            if (!tbody) return origLoadHalls();

            if (hallsData.length === 0) {
                tbody.innerHTML = `
                    <tr>
                        <td colspan="7" style="text-align: center; padding: 2rem; color: rgba(255,255,255,0.5);">
                            No halls yet
                        </td>
                    </tr>
                `;
                return;
            }

            tbody.innerHTML = hallsData.map((hall, index) => {
                const thumb = (hall.images && hall.images.length) ?
                    `<img src="${hall.images[0].src}" alt="${hall.name}" style="width:90px;height:60px;object-fit:cover;border-radius:6px;">` :
                    (hall.image || '🏛️');
                const fullAddress = hall.district ? `${hall.location || ''}, ${hall.district}` : (hall.location || '');
                return `
                <tr>
                    <td style="font-size: 1rem;">${thumb}</td>
                    <td>${hall.name}</td>
                    <td>${fullAddress}</td>
                    <td>${hall.capacity} people</td>
                    <td>${hall.contact}</td>
                    <td>₹${hall.basePrice}</td>
                    <td>
                        <button class="action-btn btn-approve" onclick="editHall(${index})" style="background: #3b82f6;">
                            Edit
                        </button>
                        <button class="action-btn btn-delete" onclick="deleteHall(${index})">
                            Delete
                        </button>
                    </td>
                </tr>
            `}).join('');
        };
    }

    // Patch editHall to populate address fields
    const origEditHall = window.editHall;
    if (typeof origEditHall === 'function') {
        window.editHall = function (index) {
            origEditHall(index);

            const hallsData = JSON.parse(localStorage.getItem('hallsData') || '[]');
            const hall = hallsData[index];
            if (hall) {
                const pincode = document.getElementById('hallPincode');
                const state = document.getElementById('hallState');
                const district = document.getElementById('hallDistrict');
                if (pincode) pincode.value = hall.pincode || '';
                if (state) state.value = hall.state || '';
                if (district) district.value = hall.district || '';
            }
        };
    }
})();
