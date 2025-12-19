   
        window.onload = function () {
            const saveTable = localStorage.getItem("tableData");
            if(saveTable){
                document.getElementById("tableBody").innerHTML = saveTable;
            }
        }

        function addTask(){
            const nameInput = document.getElementById("nameInput").value.trim();
            const stockAmount = document.getElementById("stockAmount").value.trim();
            const stockType = document.getElementById("stockType").value.trim();

            if(nameInput ==="" || stockAmount === "" || stockType ===""){
                alert("Enter all the required inputs");
                return;
            }
            

            const tableBody = document.getElementById("tableBody");
            const row = document.createElement("tr");
         row.innerHTML = `<td>${nameInput}</td><td> <button onclick="dec(this)">-</button>
            <span class="count">${stockAmount}</span> ${stockType}
            <button onclick="inc(this)">+</button></td>
            <td><button onclick="del(this)">Delete</button></td>`;
         tableBody.appendChild(row); 

            saveTable();
             document.getElementById("nameInput").value = "";
             document.getElementById("stockAmount").value = "";
              document.getElementById("stockType").value = "";
        };
function dec(button){
    const count = button.nextElementSibling;
    if(Number(count.textContent) > 0){
    count.textContent = Number(count.textContent) - 1;
    }
        saveTable();
    }
function inc(button){
    const count = button.previousElementSibling;
count.textContent = Number(count.textContent) + 1;
        saveTable();
    }
function del(button){
    const row = button.closest("tr");
    row.remove();
    saveTable();
}
function saveTable(){
       const tableBody = document.getElementById("tableBody");
    
    localStorage.setItem("tableData", tableBody.innerHTML)
        };
