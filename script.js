//que 1
var count =0 ;
if (window.location.href.includes("2nd.html")) {
    count = 0;
    localStorage.setItem("score", count);
} else if (window.location.href.includes("3rd.html" )){
     count = Number(localStorage.getItem("score"));

} else if (window.location.href.includes("4th.html")){
    count = Number(localStorage.getItem("score"));

} else if (window.location.href.includes("5th.html")){
    count = Number(localStorage.getItem("score"));

}else if (window.location.href.includes("6th.html")){
    count = Number(localStorage.getItem("score"));

} else if (window.location.href.includes("result.html")){
    count = Number(localStorage.getItem("score"));
}
    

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
    option1.disabled = true;
    option2.disabled = true;
    option3.disabled = true;
    option4.disabled = true;

}
function handleClick2() {
    const next= document.createElement('a');
    document.body.appendChild(next);
    next.className='next1';
    next.href='4th.html';
    next.textContent='NEXT';
    options1.disabled = true;
    options2.disabled = true;
    options3.disabled = true;
    options4.disabled = true;
}
function handleClick3() {
    const next= document.createElement('a');
    document.body.appendChild(next);
    next.className='next1';
    next.href='5th.html';
    next.textContent='NEXT';
    optionss1.disabled = true;
    optionss2.disabled = true;
    optionss3.disabled = true;
    optionss4.disabled = true;
}
function handleClick4() {
    const next= document.createElement('a');
    document.body.appendChild(next);
    next.className='next1';
    next.href='6th.html';
    next.textContent='NEXT';
    optionsss1.disabled = true;
    optionsss2.disabled = true;
    optionsss3.disabled = true;
    optionsss4.disabled = true;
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
if(option3){
option3.addEventListener('click', ()=>{
    change3();
    handleClick1();
    count = count + 1;
    localStorage.setItem("score", count);
} )}
if(option1){
    option1.addEventListener('click', () => {
    change3();
    change1();
    handleClick1();
})}
if(option2){
    option2.addEventListener('click', () => {
    change3();
    change2();
    handleClick1();
})}
if(option4){
    option4.addEventListener('click', () => {
    change3();
    change4();
    handleClick1();
})}
//que 2
const options1 = document.querySelector('.s1');
const options2= document.querySelector('.s2');
const options3 = document.querySelector('.s3');
const options4= document.querySelector('.s4');


function changes1() {
    options1.className = 'right1';}
function changes2() {
    options2.className = 'wrong2';
    
}
function changes3() {
    options3.className='wrong3';
}
function changes4() {
    options4.className='wrong4';
}
if (options1) {
    options1.addEventListener('click', () =>{
    changes1();
    handleClick2();
    count = count +1;
    localStorage.setItem("score", count);
})}
if(options2){
    options2.addEventListener('click', () =>{
    changes1();
    changes2();
    handleClick2();})}
if(options3){
    options3.addEventListener('click', () =>{
    changes1();
    changes3();
    handleClick2();})}
if(options4){
    options4.addEventListener('click', () =>{
    changes1();
    changes4();
    handleClick2();})}

//que 3
const optionss1 = document.querySelector('.t1');
const optionss2= document.querySelector('.t2');
const optionss3 = document.querySelector('.t3');
const optionss4= document.querySelector('.t4');

function changess1() {
    optionss1.className = 'right1';
}
function changess2() {
    optionss2.className = 'wrong2';
}
function changess3() {
    optionss3.className='wrong3';
}
function changess4() {
    optionss4.className='wrong4';
}

if (optionss1) {
    optionss1.addEventListener('click', () =>{
    changess1();
    handleClick3();
    count = count +1;
    localStorage.setItem("score", count);
})}
if(optionss2){
    optionss2.addEventListener('click', () =>{
    changess1();
    changess2();
    handleClick3();})}
if(optionss3){
    optionss3.addEventListener('click', () =>{
    changess1();
    changess3();
    handleClick3();})}
if(optionss4){
    optionss4.addEventListener('click', () =>{
    changess1();
    changess4();
    handleClick3();})}

//que 4
const optionsss1 = document.querySelector('.o1');
const optionsss2= document.querySelector('.o2');
const optionsss3 = document.querySelector('.o3');
const optionsss4= document.querySelector('.o4');

function changesss1() {
    optionsss1.className = 'wrong1';
}
function changesss2() {
    optionsss2.className = 'right2';
}
function changesss3() {
    optionsss3.className='wrong3';
}
function changesss4() {
    optionsss4.className='wrong4';
}
if (optionsss1) {
    optionsss1.addEventListener('click', () =>{
    changesss1();
    changesss2();
    handleClick4();
})}
if(optionsss2){
    optionsss2.addEventListener('click', () =>{
    changesss2();
    handleClick4();
    count = count +1;
    localStorage.setItem("score", count);
    })}
if(optionsss3){
    optionsss3.addEventListener('click', () =>{
    changesss3();
    changesss2();
    handleClick4();})}
if(optionsss4){
    optionsss4.addEventListener('click', () =>{
    changesss2();
    changesss4();
    handleClick4();})}

    function handle() {
    const result= document.createElement('a');
    document.body.appendChild(result);
    result.className='result1';
    result.href='result.html';
    result.textContent='RESULT';
    optionssss1.disabled = true;
    optionssss2.disabled = true;
    optionssss3.disabled = true;
    optionssss4.disabled = true;

}


//que 5
const optionssss1 = document.querySelector('.i1');
const optionssss2= document.querySelector('.i2');
const optionssss3 = document.querySelector('.i3');
const optionssss4= document.querySelector('.i4');

function changessss1() {
    optionssss1.className = 'right1';
}
function changessss2() {
    optionssss2.className = 'wrong2';
}
function changessss3() {
    optionssss3.className='wrong3';
}
function changessss4() {
    optionssss4.className='wrong4';
}
if (optionssss1) {
    optionssss1.addEventListener('click', () =>{
    changessss1();
    handle();
    count = count+1;
    localStorage.setItem("score", count);
})}
if(optionssss2){
   optionssss2.addEventListener('click', () =>{
    changessss1();
    changessss2();
handle();})}
if(optionssss3){
    optionssss3.addEventListener('click', () =>{
    changessss1();
    changessss3();
    handle();;
})}
if(optionssss4){
    optionssss4.addEventListener('click', () =>{
    changessss1();
    changessss4();
    handle();
    })}



const stand = document.querySelector('.stand1');
if (stand) {
    stand.innerText = count ;
}