function addTask() {
    let subject = document.getElementById("subject").value;
    let date = document.getElementById("date").value;
  
    if (subject === "" || date === "") {
      alert("Please fill both fields!");
      return;
    }
  
    let li = document.createElement("li");
    li.innerHTML = `${subject} - ${date} 
    <button onclick="this.parentElement.remove()">❌</button>`;
  
    document.getElementById("taskList").appendChild(li);
  
    document.getElementById("subject").value = "";
    document.getElementById("date").value = "";
  }