const users = [
  {
    name: "Rohan Mehta",
    pic: "https://images.unsplash.com/photo-1504215680853-026ed2a45def?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bio: "Desert rider || chasing horizons",
  },
  {
    name: "Sneha Kapoor",
    pic: "https://images.unsplash.com/photo-1502877338535-766e1452684a?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bio: "Mountain soul || loves freedom rides",
  },
  {
    name: "Arjun Singh",
    pic: "https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?w=800&auto=format&fit=crop&q=60",
    bio: "City biker || speed and thrill",
  },
  {
    name: "sneha Sharma",
    pic: "https://images.unsplash.com/photo-1523413651479-597eb2da0ad6?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bio: "Sunset chaser || two wheels, endless roads",
  },
  {
    name: "Kabir Khan",
    pic: "https://images.unsplash.com/photo-1485988412941-77a35537dae4?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
    bio: "Night rider || adrenaline junkie",
  },
];

function showUsers(arr) {
  arr.forEach(function (user) {
    // Create main card container
    const card = document.createElement("div");
    card.classList.add("card");

    // Create background image
    const img = document.createElement("img");
    img.src = user.pic;
    img.alt = user.name;
    img.classList.add("bg-img");

    // Create blurred layer
    const blurredLayer = document.createElement("div");
    blurredLayer.style.backgroundImage = `url(${user.pic})`;
    blurredLayer.classList.add("blurred-layer");

    // Create content container
    const content = document.createElement("div");
    content.classList.add("content");

    // Create heading
    const heading = document.createElement("h3");
    heading.textContent = user.name;

    // Create paragraph
    const paragraph = document.createElement("p");
    paragraph.textContent = user.bio;

    // Append heading and paragraph into content
    content.appendChild(heading);
    content.appendChild(paragraph);

    // Append children into card
    card.appendChild(img);
    card.appendChild(blurredLayer);
    card.appendChild(content);

    // Finally, append card into the body (or any container)
    document.querySelector(".cards").appendChild(card);
  });
}

// Call the function
showUsers(users);

let inp = document.querySelector(".inp");
inp.addEventListener("input",function(){
  let newUser = users.filter((user)=>{
    return user.name.toLowerCase().includes(inp.value.toLowerCase());
  });

  document.querySelector(".cards").innerHTML="";
  showUsers(newUser);
});
