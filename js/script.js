let task_main = document.getElementById("tASK_MAIN");
let input1 = document.getElementById("input1");
let addListbtn = document.getElementById("addListBtn");
let Total_tasks = document.getElementById("Total_tasks")
let Completed_Tasks = document.getElementById("Completed_tasks")
let Pending_Tasks = document.getElementById("pending_tasks")



let createlist = () => {




    let input_value = input1.value;


    if (input_value == "") {
        alert("Please Enter some text");
        return;
    }

    // ==============
    // =====================
    let create_li = document.createElement("li");
    create_li.classList.add("p-2", "bg-light", "rounded-3", "m-3", "creat_li")
    // console.log("no error")
    // ===============
    let span1 = document.createElement("span")
    span1.innerText = input_value
    span1.classList.add("ms-3")
    // ===============
    let checkbox = document.createElement("input")
    checkbox.type = "checkbox"
    let pDiv = document.createElement("div")
    pDiv.append(checkbox, span1)
    create_li.append(pDiv)
    // ==================
    checkbox.addEventListener("click", () => {
        if (checkbox.checked) {
            span1.classList.add("complete_task")

            //    ====== updating counter
            let completed_value = document.querySelectorAll("#tASK_MAIN li div span.complete_task").length
            Completed_Tasks.innerText = completed_value
            //    =============
            let tatal_value = document.querySelectorAll("#tASK_MAIN li").length;
            console.log(tatal_value)

            let pending_value = tatal_value - completed_value
            Pending_Tasks.innerText = pending_value



            // Pending_Tasks.innerText=pending_value
            // ========== updating progress bar
            let progress_value = completed_value / tatal_value * 100;
            progress_value = Math.round(progress_value)
            let progress_bar = document.getElementById("progress_bar")
            progress_bar.style.width = `${progress_value}%`
            progress_bar.innerText = `${progress_value}%`
        }
        else {
            span1.classList.remove("complete_task")
            // ========= updatting counter
            let completed_value = document.querySelectorAll("#tASK_MAIN li div span.complete_task").length
            Completed_Tasks.innerText = completed_value
            //    =============
            let tatal_value = document.querySelectorAll("#tASK_MAIN li").length;
            console.log(tatal_value)

            let pending_value = tatal_value - completed_value
            Pending_Tasks.innerText = pending_value
            // ========== updating progress bar

            let progress_value = completed_value / tatal_value * 100;
            progress_value = Math.round(progress_value)
            let progress_bar = document.getElementById("progress_bar")
            progress_bar.style.width = `${progress_value}%`
            progress_bar.innerText = `${progress_value}%`


        }

    })
    // =============
    let delBtn = document.createElement("button")
    delBtn.classList.add("btn", "btn-sm", "text-danger", "fs-4")
    delBtn.innerHTML = `<i class="ri-delete-bin-5-fill"></i>`
    create_li.append(delBtn)
    // =========event_listner_btn
    delBtn.addEventListener("click", () => {
        create_li.remove()
        // ======== updating counter
        let completed_value = document.querySelectorAll("#tASK_MAIN li div span.complete_task").length
        Completed_Tasks.innerText = completed_value
        //    =============
        let tatal_value = document.querySelectorAll("#tASK_MAIN li").length;
        Total_tasks.innerText = tatal_value

        let pending_value = tatal_value - completed_value
        Pending_Tasks.innerText = pending_value
        // ========== updating progress bar

        if (tatal_value == 0) {
            progress_bar.style.width = 0 + "%"
            progress_bar.innerText = 0 + "%"

        }
        else {
            let progress_value = completed_value / tatal_value * 100;
            progress_value = Math.round(progress_value)
            let progress_bar = document.getElementById("progress_bar")
            progress_bar.style.width = `${progress_value}%`
            progress_bar.innerText = `${progress_value}%`
        }
    })

    task_main.append(create_li)
    input1.value = "";

    let tatal_value = document.querySelectorAll("#tASK_MAIN li").length;

    Total_tasks.innerText = tatal_value

    // =============
    let completed_value = document.querySelectorAll("#tASK_MAIN li div span.complete_task").length
    let pending_value = tatal_value - completed_value
    Pending_Tasks.innerText = pending_value
    // ========== updating progress bar
    let progress_value = completed_value / tatal_value * 100;
    progress_value = Math.round(progress_value)
    let progress_bar = document.getElementById("progress_bar")
    progress_bar.style.width = `${progress_value}%`
    progress_bar.innerText = `${progress_value}%`

    // =============




}




addListbtn.addEventListener("click", createlist)

input1.addEventListener("keydown", (event) => {
    if (event.key == "Enter") {
        createlist()
    }
})