let task_main = document.getElementById("tASK_MAIN");
let input1 = document.getElementById("input1");
let addListbtn = document.getElementById("addListBtn");
let Total_tasks = document.getElementById("Total_tasks")
let Completed_Tasks = document.getElementById("Completed_tasks")
let Pending_Tasks = document.getElementById("pending_tasks")
 
    

let createlist = () => {
    let total_value = Total_tasks.innerText
    total_value = +total_value
    // console.log(typeof total_value)
     let Completed_value=Completed_Tasks.innerText
    Completed_value = +Completed_value
    // console.log(typeof Completed_value)
    
    let pending_value=Pending_Tasks.innerText
    pending_value = +pending_value
    // console.log(typeof pending_value)
    let input_value = input1.value;
    // ==============
    total_value++
    Total_tasks.innerText=total_value
    // =====================
    let create_li = document.createElement("li");
    // create_li.innerText= input_value;
    // ==============
    create_li.classList.add("p-2", "bg-light", "rounded-3", "m-3", "creat_li")
    // console.log("no error")
    // ===============
    let span1 = document.createElement("span")
    // span1.classList.add("bg-danger")
    // console.log("no error")
    span1.innerText = input_value
    create_li.append(span1)


    // ===============
    let checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    create_li.prepend(checkbox)
    // ==================
    checkbox.addEventListener("click", () => {
        span1.style.textDecorationLine = "line-through";
        // console.log("no error")
        Completed_value++
        Completed_Tasks.innerText=Completed_value
        pending_value--
        Pending_Tasks.innerText=pending_value
    })
    // =============
    let delBtn = document.createElement("button")
    delBtn.classList.add("btn", "btn-sm", "text-danger", "fs-4")
    delBtn.innerHTML = `<i class="ri-delete-bin-5-fill"></i>`
    create_li.append(delBtn)
    // =========event_listner_btn
    delBtn.addEventListener("click", () => {
        create_li.remove()
        total_value--
        Total_tasks.innerText=total_value


    })
    // =============

    task_main.append(create_li)
    input1.value = "";

}




addListbtn.addEventListener("click", createlist)