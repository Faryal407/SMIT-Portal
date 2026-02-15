
//signup form submit handler
document.addEventListener("DOMContentLoaded", function() {
    const signupForm = document.getElementById("signupForm");
    if(signupForm) {
        signupForm.addEventListener("submit", function(event) {
            event.preventDefault(); // page reload stop karega

            // Get input values
            let email = document.getElementById("email").value;
            let password = document.getElementById("password").value;

            if(email && password) {
                Swal.fire({
                    title: "Signup Successful!",
                    text: "You have been successfully signed up.",
                    icon: "success",
                    timer: 2000
                }).then(() => {
                    // Redirect to dashboard after alert
                    window.location.href = "dashboard.html";
                });
            } else {
                Swal.fire({
                    title: "Please Fill All Fields",
                    text: "All fields are required to complete the signup process.",
                    icon: "warning"
                });
            }
        });
    }
});




// 2. Lost and Found Logic
function saveLostFound() {
    const title = document.getElementById('itemTitle')?.value;
    const desc = document.getElementById('itemDesc')?.value;
    
    if(!title || !desc) {
        Swal.fire({
            icon: "warning",
            title: "Missing Information",
            text: "Please fill all fields",
            confirmButtonColor: '#198754'
        });
        return;
    }


    if(typeof db !== 'undefined') {
        db.collection("lost_found").add({
            title: title,
            desc: desc,
            status: "Pending",
            createdAt: new Date().toISOString()
        }).then(() => {
            Swal.fire({
                icon: "success",
                title: "Report Submitted!",
                text: "Your lost/found item has been reported.",
                confirmButtonColor: '#198754',
                timer: 2000,
                timerProgressBar: true
            }).then(() => location.reload());
        }).catch(err => {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to submit: " + err.message
            });
        });
    } else {
        Swal.fire({
            icon: "success",
            title: "Report Submitted!",
            text: "Your lost/found item has been reported.",
            confirmButtonColor: '#198754',
            timer: 2000,
            timerProgressBar: true
        }).then(() => location.reload());
    }
}

// 3. Complaint Logic
function saveComplaint() {
    const cat = document.getElementById('compCategory')?.value;
    const desc = document.getElementById('compDesc')?.value;
    
    if(!cat || !desc) {
        Swal.fire({
            icon: "warning",
            title: "Missing Information",
            text: "Please fill all fields",
            confirmButtonColor: '#0d6efd'
        });
        return;
    }

    // If Firebase is available
    if(typeof db !== 'undefined') {
        db.collection("complaints").add({
            category: cat,
            description: desc,
            status: "In Progress",
            createdAt: new Date().toISOString()
        }).then(() => {
            Swal.fire({
                icon: "success",
                title: "Complaint Registered!",
                text: "Your complaint has been registered and is being processed. 🛠️",
                confirmButtonColor: '#0d6efd',
                timer: 2500,
                timerProgressBar: true
            }).then(() => location.reload());
        }).catch(err => {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to submit: " + err.message
            });
        });
    } else {
        Swal.fire({
            icon: "success",
            title: "Complaint Registered!",
            text: "Your complaint has been registered and is being processed. 🛠️",
            confirmButtonColor: '#0d6efd',
            timer: 2500,
            timerProgressBar: true
        }).then(() => location.reload());
    }
}


//volunteer form submit handler
document.addEventListener("DOMContentLoaded", function() {
    const volunteerForm = document.getElementById('volunteerForm');
    if(volunteerForm) {
        volunteerForm.addEventListener('submit', function(e) {
            e.preventDefault();
            saveVolunteer();
        });
    }
});

function saveVolunteer() {
    const name = document.getElementById('volName')?.value;
    const event = document.getElementById('volEvent')?.value;
    
    if(!name || !event) {
        Swal.fire({
            icon: "warning",
            title: "Missing Information",
            text: "Please fill in all fields",
            confirmButtonColor: '#ec4899'
        });
        return;
    }
    
    // If Firebase is available, save to Firestore
    if(typeof db !== 'undefined') {
        db.collection("volunteers").add({
            name: name,
            event: event,
            createdAt: new Date().toISOString()
        }).then(() => {
            Swal.fire({
                icon: "success",
                title: "Volunteer Registered!",
                text: "You have been registered as a volunteer! 🙌",
                confirmButtonColor: '#ec4899',
                timer: 2500,
                timerProgressBar: true
            });
        }).catch(err => {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Failed to register: " + err.message
            });
        });
    } else {
        // Fallback for local testing without Firebase
        Swal.fire({
            icon: "success",
            title: "Volunteer Registered!",
            text: "You have been registered as a volunteer! 🙌",
            confirmButtonColor: '#ec4899',
            timer: 2500,
            timerProgressBar: true
        });
    }
}

// Volunteer Registration wrapper function
function registerVolunteer() {
    saveVolunteer();
}

// Logout Function
function logout() {
    Swal.fire({
        title: "Are you sure?",
        text: "Do you want to logout?",
        icon: "warning",
        showCancelButton: true,
        confirmButtonColor: '#dc3545',
        cancelButtonColor: '#6c757d',
        confirmButtonText: 'Yes, logout!'
    }).then((result) => {
        if(result.isConfirmed) {
            // If Firebase is available, sign out
            if(typeof auth !== 'undefined') {
                auth.signOut().then(() => {
                    Swal.fire({
                        icon: "success",
                        title: "Logged Out!",
                        text: "You have been successfully logged out.",
                        timer: 1500,
                        timerProgressBar: true
                    }).then(() => {
                        window.location.href = "index.html";
                    });
                }).catch(err => {
                    Swal.fire({
                        icon: "error",
                        title: "Error",
                        text: "Logout failed: " + err.message
                    });
                });
            } else {
                // Fallback without Firebase
                Swal.fire({
                    icon: "success",
                    title: "Logged Out!",
                    text: "You have been successfully logged out.",
                    timer: 1500,
                    timerProgressBar: true
                }).then(() => {
                    window.location.href = "index.html";
                });
            }
        }
    });
}


