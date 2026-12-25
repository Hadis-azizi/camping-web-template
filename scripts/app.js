const navBtn = document.querySelector('.nav__btn')
const navMenu = document.querySelector('.nav-menu')
const destinationsContainer = document.querySelector('.destinations-cards');
const menuLinks = document.querySelectorAll('.menu-link')


let navOpen = false;
navBtn.addEventListener('click', function(){
    if(navOpen){
        navBtn.classList.remove('nav__btn--open')
        navMenu.classList.remove('nav-menu--open')
        navOpen = false;
    }else{
        navBtn.classList.add('nav__btn--open')
        navMenu.classList.add('nav-menu--open')
        navOpen = true;
    }
})

menuLinks.forEach(link=>{
    link.addEventListener('click', ()=>{
        menuLinks.forEach(item =>{
            item.classList.remove('menu-link--active');
        });
        link.classList.add('menu-link--active');
    });
});

let destinationsArray = [
    {id: 1 , img:'./images/image1.jpg',price: '$36/night' , title:'Trickle Creek Ranch', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 2 , img:'./images/image2.jpg',price: '$43/night' , title:'Dragonfly Tiny Cabin', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 3 , img:'./images/image3.jpg',price: '$98/night' , title:'Tiny Cabin in the mountains', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 4 , img:'./images/image4.jpg',price: '$23/night' , title:'The Stuga', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 5 , img:'./images/image5.jpg',price: '$12/night' , title:'Luxury Tiny Beach Cabin', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 6 , img:'./images/image6.jpg',price: '$15/night' , title:'The Summit Cabin', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 7 , img:'./images/image7.jpg',price: '$22/night' , title:'Kindred Spirits Cabin', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 8 , img:'./images/image8.jpg',price: '$37/night' , title:'The Hermitage Cabin', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 9 , img:'./images/image9.jpg',price: '$44/night' , title:'Red Lifeguard Stand', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 10 , img:'./images/image10.jpg',price: '$27/night' , title:'The Tree House', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 11 , img:'./images/image11.jpg',price: '$31/night' , title:'Barrier island elevated tent', caption:'Book unique camping experiences on over 300,000 campsites.'},
    {id: 12 , img:'./images/image12.jpg',price: '$19/night' , title:'Ninovan on the Shore', caption:'Book unique camping experiences on over 300,000 campsites.'}
    
]

    destinationsContainer.innerHTML = destinationsArray.map((item)=>{
        return ` <div class="place">
                        <div class="place__banner">
                            <img class="place__img" src=${item.img} alt="place-banner" loading="lazy">
                            <div class="place__like">
                                <svg class="place__like-icon" xmlns="http://www.w3.org/2000/svg" width="24.037" height="24.037" viewBox="0 0 24.037 24.037" fill="#fff" stroke="#e76f51" stroke-width="1.5"><path id="Path_955" data-name="Path 955" d="M15.822,8.979v.029H4V-2.1A5.915,5.915,0,0,1,9.912-7.841a5.913,5.913,0,0,1,5.849,5.049,5.912,5.912,0,0,1,.061,11.772Z" transform="translate(2.716 20.496) rotate(-45)"/></svg>
                            </div>
                            <div class="place__price">
                                <p class="price-text">${item.price}</p>
                            </div>
                        </div>
                        <h3 class="place__title">${item.title}</h3>
                        <p class="place__caption">${item.caption}</p>
                         <button class="btn place__btn">
                            <a href="#" class="place__link">Read More</a>
                         </button>
                    </div>
                    `;
      })
      .join('');



destinationsContainer.addEventListener('click',function(event){
    const likeIcon = event.target.closest('.place__like');
    if(!likeIcon) return;
    const svg = likeIcon.querySelector('svg');
    svg.classList.toggle('place__like-icon--fill')
});