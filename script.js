const taskTitle=document.getElementById("taskTitle");
const dateInput=document.getElementById("date");
const timeInput=document.getElementById("time");
const setBtn=document.getElementById("setBtn");
const reminderList=document.getElementById("reminderList");
let reminders=JSON.parse(localStorage.getItem("reminders"))||[];
setBtn.addEventListener("click",addReminder);
renderReminders();
startChecker();
function addReminder() {
    const title=taskTitle.value.trim();
    const date=dateInput.value;
    const time=timeInput.value;
    if(!title||!date||!time){
        alert("Please fill all fields");
        return;
    }
    const reminderTime=new Date(`${date}T${time}`);
    const reminder={
        id:Date.now(),
        title,
        time:reminderTime,
        triggered:false
    };
    reminders.push(reminder);
    localStorage.setItem("reminders",JSON.stringify(reminders));
    renderReminders();
    taskTitle.value="";
    dateInput.value="";
    timeInput.value="";
}
function renderReminders() {
    reminderList.innerHTML="";
    reminders.forEach(reminder=>{
        const div=document.createElement("div");
        div.classList.add("reminder");
        div.innerHTML=`
        <p><strong>${reminder.title}</strong></p>
        <p>${new Date(reminder.time).toLocaleString()}</p>
        <button class="delete-btn"onclick="deleteReminder(${reminder.id})">X</button>
        `
        ;
        reminderList.appendChild(div);
    });
}
function deleteReminder(id) {
    reminders=reminders.filter(r=>r.id!==id);
    localStorage.setItem("reminders",JSON.stringify(reminders));
    renderReminders();
}
function startChecker() {
    setInterval(()=>{
        const now=new Date();
        reminders.forEach(reminder=>{
            if(!reminder.triggered && now>=
                new Date(reminder.time)){
                    alert(`⏰ Reminder:${reminder.title}`);
                    reminder.triggered=true;
                }
        });
        localStorage.setItem("reminders",JSON.stringify(reminders));
    },1000);
}