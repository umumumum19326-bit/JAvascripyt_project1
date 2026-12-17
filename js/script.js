let task_main=document.getElementById("tASK_MAIN");
let input1=document.getElementById("input1");
let addListbtn=document.getElementById("addListBtn");
let createlist=()=>{
    let input_value=input1.value;
    // =====================
    let create_li=document.createElement("li");
    create_li.innerText= input_value;
    // ==============
    create_li.classList.add("p-2","bg-light","rounded-3","m-3","creat_li")
    // console.log("no error")
    // ===============
    let checkbox=document.createElement("input")
    checkbox.type="checkbox"
    create_li.prepend(checkbox)
    // ==================
    checkbox.addEventListener("click",()=>{
        create_li.style.textDecorationLine = "line-through";
        console.log("no error")
    })
    // =============
    let delBtn=document.createElement("button")
    delBtn.classList.add("btn","btn-sm","text-danger","fs-4")
    delBtn.innerHTML=`<i class="ri-delete-bin-5-fill"></i>`
    create_li.append(delBtn)
    // =========event_listner_btn
    delBtn.addEventListener("click" ,()=>{
        create_li.remove()

    })
    // =============

    task_main.append(create_li)
    input1.value="";
  
}




addListbtn.addEventListener("click",createlist)