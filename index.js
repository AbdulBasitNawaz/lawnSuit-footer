function sortProducts() {
    const container = document.getElementById('product-container');
    const products = Array.from(container.getElementsByClassName('product'));
    const sortOrder = document.getElementById('sort').value;

    products.sort((a, b) => {
        const priceA = parseFloat(a.getAttribute('data-price'));
        const priceB = parseFloat(b.getAttribute('data-price'));
        return sortOrder === 'low-to-high' ? priceA - priceB : priceB - priceA;
    });

    products.forEach(product => container.appendChild(product));
}


{   //For Navbar Resposivity
    let isMobileView = false;

    function screenSizer() {
        let currentScreenSize = window.innerWidth;
        let navList = document.querySelector(".nav-list");
        let ul = document.querySelector(".ul-links");
        let logo = document.querySelector(".logo");
        let logoUl = document.querySelector(".logo-ul");
        let menuLogo = document.querySelector(".menu-logo");
        let navSearchIcon = document.querySelector(".nav-icon-search");
        let navSearchIconMobile = document.querySelector(".nav-icon-search-mobile");
    
        if (currentScreenSize <= 911 && !isMobileView) {
            logo.style.display = "none";
            ul.style.display = "none";  
            logoUl.style.display = "block";
            menuLogo.style.display = "block"; 
            navSearchIcon.style.display = "none";
            navSearchIconMobile.style.display = "block";
            isMobileView = true;
        } 
        else if (currentScreenSize >= 912 && isMobileView) {
            logo.style.display = "block";
            ul.style.display = "flex";  
            menuLogo.style.display = "none"; 
            logoUl.style.display = "none";
            navSearchIcon.style.display = "block";
            navSearchIconMobile.style.display = "none";
            isMobileView = false;
        }
    }
    
    window.addEventListener("load", screenSizer);
    window.addEventListener("resize", screenSizer);

}

{   //For mobile menu opening and closing action
    let mobileNav = document.querySelector(".mobile-nav");

    function openMenu(){
        mobileNav.style.display = "flex";
        document.body.style.overflow = "hidden";
    }

    function closeMenu(){
        mobileNav.style.display = "none";
        document.body.style.overflow = "auto";
    }
    
}

function removeSale(){
    let sale = document.querySelector(".sale");
    sale.classList.add("hidden");
}


{   //For Smooth search bar transition
    let searchContainer = document.querySelector(".searchbar-centerer");

    function openSearchBar() {
        searchContainer.classList.add("active"); // Add class to slide down
    }

    function closeSearchBar() {
        searchContainer.classList.remove("active"); // Remove class to slide up
    }
    
}


{   //Crowsel - Hero Page crowsel
    let currentIndex = 0;
    const images = document.querySelectorAll(".carousel-image");
    
    function showSlide(index) {
        images.forEach(img => img.classList.remove("active"));
        images[index].classList.add("active");
    }
    
    function nextSlide() {
        currentIndex = (currentIndex + 1) % images.length;
        showSlide(currentIndex);
    }
    
    function prevSlide() {
        currentIndex = (currentIndex - 1 + images.length) % images.length;
        showSlide(currentIndex);
    }
    
    // Auto-slide every some given seconds
    // setInterval(nextSlide, 10000);   .cards-new-arrival-container
}


{   // Cards Container Maker
    function cardsMaker(data, divName){
        let container = document.querySelector(divName);
        container.classList.add("cards-container");
    
        data.forEach(item => {
            let card = document.createElement("div");
            card.classList.add("basic-card");
            
            details = document.createElement("div");
            details.classList.add("details");
    
            let img = document.createElement("img");
            img.src = item.ImageUrl;
            img.classList.add("card-image");
            
            let title = document.createElement("p");
            title.textContent = item.title;
            title.classList.add("card-title");

            let labelSale = document.createElement("label");
            labelSale.textContent = "SALE";
            labelSale.classList.add("label-sale-card");
    
            let priceBox = document.createElement("div");
            priceBox.classList.add("priceBox");
    
            let oldPrice = document.createElement("p");
            oldPrice.textContent = item.oldPrice;
            oldPrice.classList.add("card-old-price");
            let newPrice = document.createElement("p");
            newPrice.textContent = item.newPrice;
            newPrice.classList.add("card-new-price");
            priceBox.appendChild(oldPrice);
            priceBox.appendChild(newPrice);

            
            details.appendChild(title);
            details.appendChild(priceBox);
    
            card.appendChild(img);
            card.appendChild(labelSale);
            card.appendChild(details);
            container.appendChild(card);
            

            {   //Hovering effect - Image
                card.addEventListener("mouseover", () => {
                    img.classList.add("hovered");
                    setTimeout(() => {
                        img.src = item.ImageUrl2;
                        img.classList.remove("hovered");
                    }, 300);
                });
                
                card.addEventListener("mouseout", () => {
                    img.classList.add("hovered"); 
                    setTimeout(() => {
                        img.src = item.ImageUrl;  
                        img.classList.remove("hovered");
                    }, 300);
                });
            }
        });
    }
}

cardsMaker(dataNewArrival, ".new-arrival-cards");
cardsMaker(Zarkash, ".zarkash-cards-section");

function subscribeTagEmail(){
    let subscribe = document.querySelector(".SubscribeTag");
    let email = document.querySelector(".footer_above-col3-email-img");
    subscribe.classList.add("subsTag");
    email.classList.add("subTag1");
}
