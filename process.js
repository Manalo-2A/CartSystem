// step select all products
// log all products

const main = document.querySelector('#meow');

const section = main.firstElementChild;
const div = section.firstElementChild;
const h2 = div.firstElementChild;
const div1 = div.nextElementSibling;

// console.log(div1);

const products = div1.children;
// console.log(products);

// step 3   

const cart = main.lastElementChild


console.log(cart)

// step 2. convert HTML collections to array

const productArray = Array.from(products);
// console.log(productArray);

productArray.forEach((p) =>{
    p.addEventListener('click', ()=>{

        // // step 4
        // const h5 = document.createElement('h5');
        // h5.innerText = p.firstElementChild
        //                 .innerText;
        // // step 5
        // cart.appendChild(h5);




        // console.log('click me!')
    })
});
