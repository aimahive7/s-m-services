// ====== PINCODE AUTO-FILL FUNCTIONALITY ======

// Pincode auto-fill function using India Post API
async function fetchPincodeData(pincode, stateFieldId, districtFieldId) {
    // Validate pincode
    if (!/^\d{6}$/.test(pincode)) {
        return;
    }

    try {
        const response = await fetch(`https://api.postalpincode.in/pincode/${pincode}`);
        const data = await response.json();

        if (data && data[0] && data[0].Status === "Success" && data[0].PostOffice && data[0].PostOffice.length > 0) {
            const postOffice = data[0].PostOffice[0];
            const state = postOffice.State;
            const district = postOffice.District;

            document.getElementById(stateFieldId).value = state;
            document.getElementById(districtFieldId).value = district;
        } else {
            alert('Invalid pincode. Please enter a valid Indian pincode.');
            document.getElementById(stateFieldId).value = '';
            document.getElementById(districtFieldId).value = '';
        }
    } catch (error) {
        console.error('Error fetching pincode data:', error);
        document.getElementById(stateFieldId).value = '';
        document.getElementById(districtFieldId).value = '';
    }
}

// Initialize pincode listeners
function initPincodeListeners() {
    // Hall form pincode
    const hallPincodeInput = document.getElementById('hallPincode');
    if (hallPincodeInput) {
        // Auto-fill on blur (when user tabs out)
        hallPincodeInput.addEventListener('blur', function () {
            fetchPincodeData(this.value, 'hallState', 'hallDistrict');
        });

        // Auto-fill on input (when 6 digits are entered)
        hallPincodeInput.addEventListener('input', function () {
            if (this.value.length === 6) {
                fetchPincodeData(this.value, 'hallState', 'hallDistrict');
            }
        });
    }

    // Service form pincode
    const servicePincodeInput = document.getElementById('servicePincode');
    if (servicePincodeInput) {
        // Auto-fill on blur (when user tabs out)
        servicePincodeInput.addEventListener('blur', function () {
            fetchPincodeData(this.value, 'serviceState', 'serviceDistrict');
        });

        // Auto-fill on input (when 6 digits are entered)
        servicePincodeInput.addEventListener('input', function () {
            if (this.value.length === 6) {
                fetchPincodeData(this.value, 'serviceState', 'serviceDistrict');
            }
        });
    }
}

// Auto-initialize on DOM load
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initPincodeListeners);
} else {
    initPincodeListeners();
}
