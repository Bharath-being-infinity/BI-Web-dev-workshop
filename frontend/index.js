let user = 0;

let name = document.getElementById("userName");
let gender = document.getElementById("gender");
let url = document.getElementById("userImage");
function showNextUser() {
    if (user == 0) {
        name.innerHTML = "Jane Doe";
        gender.innerHTML = "female";
        url.src = "./img_jane_doe.png";
        user = 1;
    } else {
        name.innerHTML = "John Doe";
        gender.innerHTML = "male";
        url.src = "./img_john_doe.png";
        user = 0;
    }
}

async function showRandomUser(){
     try {
        let res = await fetch("https://randomuser.me/api/");
        let data = await res.json();

        let user = data.results[0];

        name.innerHTML =
            user.name.first + " " + user.name.last;

        gender.innerHTML =
            user.gender;

        url.src =
            user.picture.large;

    } catch (error) {
        console.log("Error:", error);
    }
}