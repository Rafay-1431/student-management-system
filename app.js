let logintoform = document.getElementById('logintoform');
let formtologin = document.getElementById('formtologin');
let loginSection = document.getElementById('loginSection');
let createSection = document.getElementById('createAccount');
let login = document.getElementById('loginBTN');
let createAccForm = document.getElementById('createaccform');
let allUser = JSON.parse(localStorage.getItem('allUser')) || [];


logintoform.addEventListener('click', () => {
    loginSection.style.display = "none";
    createSection.style.display = "block";
})
formtologin.addEventListener('click', () => {

    createSection.style.display = "none";
    loginSection.style.display = "block";
})

login.addEventListener('click', () => {

    let loginEmail = document.getElementById('loginEmail').value;
    let loginPassword = document.getElementById('loginPassword').value;

    
    if (loginEmail === "" || loginPassword === "") {
        Swal.fire({
            title: 'Credentials Missing',
            text: 'Please enter your credentials to log in.',
            icon: 'warning',
            confirmButtonText: 'Try Again',
            confirmButtonColor: '#007bff',
            background: '#f8f9fa',
        });
    }
    else {
      
        let foundUser = allUser.find(user => user.email == loginEmail && user.cnic == loginPassword);
        if(foundUser){
            localStorage.setItem('currentUser' , JSON.stringify(foundUser));
            Swal.fire({
            title: 'Login Successfuly!',
            text: 'Redirecting you to dashboard...',
            icon: 'success',
            timer: 3000, 
            timerProgressBar: true,
            showConfirmButton: false,
            didClose: () => {
                window.location.href = "/dashboard.html"
            }
        });
        }
        else{
Swal.fire({
  title: 'Invalid Credentials',
  text: 'The email or password you entered is incorrect. Please try again.',
  icon: 'error',
  confirmButtonText: 'Try Again',
  confirmButtonColor: '#d33'
});
        }
    }
})

createAccForm.addEventListener('submit', (e) => {
    e.preventDefault();

    let userName = document.getElementById('userName').value;
    let userEmail = document.getElementById('userEmail').value;
    let userFather = document.getElementById('userFather').value;
    let gender = document.querySelector('input[name="gender"]:checked').value;
    let dob = document.getElementById('userbirthDate').value;
    let userCnic = document.getElementById('userCnic').value;
    let userNumber = document.getElementById('userNumber').value;
    let courses = document.getElementById('Corses').value;

    let userData = {
        name: userName,
        email: userEmail,
        fatherName: userFather,
        gender: gender,
        dob: dob,
        cnic: userCnic,
        number: userNumber,
        courses: courses,
    }

    let userExits = allUser.some(user => user.cnic === userCnic);

    if (userExits) {
        Swal.fire({
            icon: 'warning',
            title: 'Oops...',
            text: 'Looks like you’re already part of the family! Try logging in instead.',
        });
    }
    else {
        allUser.push(userData);
        localStorage.setItem('allUser', JSON.stringify(allUser));
        createAccForm.reset();
        Swal.fire({
            title: 'Account Created!',
            text: 'Redirecting you to dashboard...',
            icon: 'success',
            timer: 3000, 
            timerProgressBar: true,
            showConfirmButton: false, 
            didClose: () => {
                createSection.style.display = "none";
                loginSection.style.display = "block";
            }
        });
    }

})