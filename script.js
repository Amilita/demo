const option3 = document.querySelector('.f3');
const option1= document.querySelector('.f1');
const option2 = document.querySelector('.f2');
const option4= document.querySelector('.f4');

function handleClick1() {
    const next= document.createElement('a');
    document.body.appendChild(next);
    next.className='next1';
    next.href='3rd.html';
    next.textContent='NEXT';
}
function handleClick2() {
    const next= document.createElement('a');
    next.className='next1';
    next.href='4th.html';
}
function handleClick3() {
    const next= document.createElement('a');
    next.className='next1';
    next.href='5th.html';
}
function handleClick4() {
    const next= document.createElement('a');
    next.className='next1';
    next.href='6th.html';
}

function change3() {
    option3.className = 'right';
} 
function change1() {
    option1.className = 'wrong1';
    
}
function change2() {
    option2.className='wrong2';
}
function change4() {
    option4.className='wrong4';
}
option3.addEventListener('click', ()=>{
    change3();
    handleClick1();
} )
option1.addEventListener('click', () => {
    change3();
    change1();
    handleClick1();
})
option2.addEventListener('click', () => {
    change3();
    change2();
    handleClick1();
})
option4.addEventListener('click', () => {
    change3();
    change4();
    handleClick1();
})