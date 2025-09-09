const mountainLeft = document.querySelector('#mountain_left');
const mountainRight = document.querySelector('#mountain_right');
const cloud1 = document.querySelector('#clouds_1');
const cloud2 = document.querySelector('#clouds_2');
const text = document.querySelector('#text');
const man = document.querySelector('#man');

// Get all date containers for parallax effect
const dateContainers = document.querySelectorAll('.date-container');

window.addEventListener('scroll',()=>{
    let value = scrollY;
    mountainLeft.style.left = `-${value/0.7}px`
    cloud2.style.left = `-${value*2}px`
    mountainRight.style.left = `${value/0.7}px`
    cloud1.style.left = `${value*2}px`
    text.style.bottom = `-${value}px`;
    man.style.height = `${window.innerHeight - value}px`
    
    // Parallax effect for date containers
    dateContainers.forEach((container, index) => {
        const speed = 0.5 + (index * 0.1); // Different speed for each container
        const yPos = -(value * speed);
        container.style.transform = `translateY(${yPos}px)`;
    });
})
