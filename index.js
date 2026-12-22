



async  function getInfo(){
const data = await fetch('https://api.github.com/repos/javascript-tutorial/en.javascript.info/commits')
.then(response => response.json())
.then(commits => commits);
console.log(data);

 await data.foreach((elements)=>{
    console.log(elems);
    
});


}






async function Cars() {
    const data  = await getInfo
    
}
