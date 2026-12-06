
function validate() {
    let n = document.getElementById("name").value;
    let u = document.getElementById("user").value;
    let e = document.getElementById("email").value;
    let p = document.getElementById("pass").value;
    let c = document.getElementById("confirm").value;
    let m = document.getElementById("msg");
    let errors = "";
    if (!n || !u || !e || !p || !c)
        errors += "Fill all fields!<br>";
    if (e && !e.includes("@"))
        errors += "Invalid Email!<br>";
    if (p && p.length < 6)
        errors += "Password must be 6 characters!<br>";
    if (p !== c)
        errors += "Passwords do not match!<br>";
    if (errors == "")
        m.innerHTML = "Registration Successful!";
    else
        m.innerHTML = errors;
    return false;
}
