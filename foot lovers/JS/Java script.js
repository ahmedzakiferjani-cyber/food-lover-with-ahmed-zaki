const BtnClose = document.getElementById("close");
const nextBtn = document.getElementById("next");
const prevBtn = document.getElementById("prev");
const BoxContainer = document.getElementById("boxContainer");
const boxItem = document.getElementById("boxItem");
const images = document.querySelectorAll(".gallary-body img");

const imagesArr = [];
for (let i = 0; i < images.length; i++) {
  imagesArr.push(images[i]);
}

let currentIndex = 0;

function showImage(index) {
  boxItem.style.backgroundImage = "url(" + imagesArr[index].src + ")";
}

for (let j = 0; j < imagesArr.length; j++) {
  imagesArr[j].addEventListener("click", function () {
    BoxContainer.style.display = "flex";
    currentIndex = j;
    showImage(currentIndex);
  });
}


BoxContainer.addEventListener("click", function (event) {
  if(event.target===BoxContainer){
    BoxContainer.style.display ="none";
  }
  if(event.target===BoxContainer|| event.target===BtnClose){
      BoxContainer.style.display = "none";
   }
   if (event.target === prevBtn) {
       currentIndex--;
       if (currentIndex < 0) {
         currentIndex = imagesArr.length - 1;
       }
       showImage(currentIndex);
   }
   if (event.target === nextBtn) {
       currentIndex++;
       if (currentIndex == imagesArr.length) {
         currentIndex =  0;
       }
       showImage(currentIndex);
   }
});












const offers = document.querySelector('.offers-items');
const prev = document.querySelector('.prev');
const next = document.querySelector('.next');
let index = 0;

function slide(to) {
  const total = offers.children.length;
  index = (index + to + total) % total;
  offers.style.transform = `translateX(-${index * 100}%)`;
}

next.onclick = () => slide(1);
prev.onclick = () => slide(-1);


setInterval(() => slide(1), 5000);













let foods = [
    {
        name: "LASAL CHEESE",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food1.png"
      },
      {
        name: "JUMBO CRAB SHRIMP",
        price: "$24.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food2.png"
      },
      {
        name: "KOKTAIL JUICE",
        price: "$12.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food3.png"
      },
      {
        name: "CAPO STEAK",
        price: "$60.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food4.png"
      },
      {
        name: "ORGANIC FRUIT SALAD",
        price: "$8.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food5.png"
      },
      {
        name: "CHEESE PIZZA",
        price: "$18.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food6.png"
      },
      {
        name: "KOFTA MEAT",
        price: "$40.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food7.jpeg"
      },
      {
        name: "SPANISH PIES",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food8.jpeg"
      },
      {
        name: "CHEESE TOST",
        price: "$6.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food9.jpeg"
      },
      {
        name: "FRUIT SALAD",
        price: "$14.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food10.jpeg"
      },
      {
        name: "CHICKEN SHAWARMA",
        price: "$20.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food11.jpeg"
      },
      {
        name: "MEGA CHEESE PIZZA",
        price: "$30.00",
        description: "Lorem ipsum dolor sit amet consectetur adipisicing elit. At, explicabo.",
        image: "./images/food12.jpeg"
      }
]

let right = document.getElementById("food-right");
let left = document.getElementById("food-left");

foods.forEach((food, index) => {

    let item = `
        <article class="foods">

            <div class="imgs">
                <img src="${food.image}" alt="${food.name}">
            </div>

            <div class="dishs">

                <div class="text">
                    <h3>${food.name}</h3>
                    <span class="food-price">${food.price}</span>
                </div>

                <p>${food.description}</p>

            </div>

        </article>
    `;

    if (index < 6) {
        right.insertAdjacentHTML("beforeend", item);
    } else {
        left.insertAdjacentHTML("beforeend", item);
    }

});












let form = document.getElementById("contactForm");

form.addEventListener("submit", function(e) {

    e.preventDefault();

    let username = document.getElementById("username").value.trim();
    let email = document.getElementById("email").value.trim();
    let phone = document.getElementById("phone").value.trim();
    let message = document.getElementById("message").value.trim();

    let valid = true;

    // Username
    if (username === "") {
        document.getElementById("usernameError").innerHTML = "Name is required";
        valid = false;
    } else {
        document.getElementById("usernameError").innerHTML = "";
    }

  
    if (email === "") {
        document.getElementById("emailError").innerHTML = "Email is required";
        valid = false;
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        document.getElementById("emailError").innerHTML = "Enter a valid email";
        valid = false;
    } else {
        document.getElementById("emailError").innerHTML = "";
    }

    // Phone
    if (phone === "") {
        document.getElementById("phoneError").innerHTML = "Phone is required";
        valid = false;
    } else if (!/^\d{10,15}$/.test(phone)) {
        document.getElementById("phoneError").innerHTML = "Enter a valid phone number";
        valid = false;
    } else {
        document.getElementById("phoneError").innerHTML = "";
    }

    
    if (message === "") {
        document.getElementById("messageError").innerHTML = "Message is required";
        valid = false;
    } else {
        document.getElementById("messageError").innerHTML = "";
    }


    if (valid) {
        document.getElementById("result").innerHTML = `
            <h3>Form Submitted Successfully!</h3>
            <p>Name: ${username}</p>
            <p>Email: ${email}</p>
            <p>Phone: ${phone}</p>
            <p>Message: ${message}</p>
        `;

        form.reset();
    }

});