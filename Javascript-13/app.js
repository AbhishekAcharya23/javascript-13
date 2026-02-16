

let btn = document.querySelector("button");
let url = "http://universities.hipolabs.com/search?name=india";




btn.addEventListener("click", async ()=>{
    let inp = document.querySelector("input");
    let state = inp.value;

    let colArr =  await getColleges();

    let list = document.querySelector("#list");
    list.innerText="";
    for(col of colArr){
        console.log(col);
        // console.log(col["state-province"]);
        
        
        if(col["state-province"] == state){
            let li = document.createElement("li");
            li.innerText = col.name;
            list.appendChild(li);
        }
        
    }
    
    
})




async function getColleges() {
  try {
    let res = await axios.get(url);
    // console.log(res.data);
    return res.data;

    
  } catch (e) {
    console.log("error - ", e);
  }

  
}
