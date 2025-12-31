/* =====================================================
   EMPLOYEE PAGE – SUBMIT ISSUE
===================================================== */
document.getElementById("issueForm")?.addEventListener("submit", function (e) {
    e.preventDefault();

    let issueId = "ISS" + Math.floor(1000 + Math.random() * 9000);

    let issueData = {
        name: document.getElementById("name").value,
        empId: document.getElementById("empId").value,
        department: document.getElementById("department").value,
        issue: document.getElementById("issue").value,
        status: "Pending"
    };

    localStorage.setItem(issueId, JSON.stringify(issueData));

    document.getElementById("result").innerHTML =
        "✅ Issue Submitted Successfully!<br><b>Your Issue ID:</b> " + issueId;

    this.reset();
});


/* =====================================================
   TRACK ISSUE – CONDITION BASED PAGE REFRESH
===================================================== */
function trackAndRefresh() {
    let id = document.getElementById("trackId").value.trim();

    if (id === "") {
        alert("❌ Please enter Issue ID");
        return;
    }

    let data = localStorage.getItem(id);

    if (data) {
        // ✅ Issue exists → refresh page
        location.reload();
    } else {
        // ❌ Issue not found → no refresh
        alert("❌ Invalid Issue ID");
    }
}


/* =====================================================
   ADMIN LOGIN
===================================================== */
function adminLogin() {
    let user = document.getElementById("adminUser").value;
    let pass = document.getElementById("adminPass").value;

    if (user === "admin" && pass === "admin123") {
        sessionStorage.setItem("adminLoggedIn", "true");
        window.location.href = "admin.html";
    } else {
        document.getElementById("loginResult").innerText = "❌ Invalid credentials";
    }
}


/* =====================================================
   ADMIN AUTH PROTECTION
===================================================== */
if (window.location.pathname.includes("admin.html")) {
    if (sessionStorage.getItem("adminLoggedIn") !== "true") {
        window.location.href = "admin-login.html";
    }
}


/* =====================================================
   ADMIN PANEL – UPDATE ISSUE STATUS
===================================================== */
function updateStatus() {
    let id = document.getElementById("adminIssueId").value.trim();
    let adminResult = document.getElementById("adminResult");

    if (id === "") {
        adminResult.innerHTML = "❌ Please enter Issue ID";
        return;
    }

    let data = localStorage.getItem(id);

    if (data) {
        let issue = JSON.parse(data);
        issue.status = document.getElementById("newStatus").value;
        localStorage.setItem(id, JSON.stringify(issue));

        adminResult.innerHTML = `
            <b>Issue ID:</b> ${id}<br>
            <b>Name:</b> ${issue.name}<br>
            <b>Employee ID:</b> ${issue.empId}<br>
            <b>Department:</b> ${issue.department}<br>
            <b>Issue:</b> ${issue.issue}<br>
            <b>Status:</b> ${issue.status}
        `;
    } else {
        adminResult.innerHTML = "❌ Issue ID Not Found";
    }
}


/* =====================================================
   LOGOUT
===================================================== */
function logout() {
    sessionStorage.removeItem("adminLoggedIn");
    window.location.href = "admin-login.html";
}
// Auto redirect when ENTER is pressed in Track Issue box
//document.getElementById("trackId")?.addEventListener("keydown", function (e) {
   // if (e.key === "Enter") {
   //     e.preventDefault();
     //   sessionStorage.setItem("trackIssueId", issueId);
    //    window.location.href = "admin-login.html";
  //  }
//});
