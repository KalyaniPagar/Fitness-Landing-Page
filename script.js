function toggleMenu(){
    document.getElementById("navMenu").classList.toggle("open");
}

function closeMenu(){
    document.getElementById("navMenu").classList.remove("open");
}

function home(){
    closeMenu();
    document.getElementById("homes").style.color="rgb(20,251,20)";
    document.getElementById("programs").style.color="white";
    document.getElementById("plans").style.color="white";
    document.getElementById("blogs").style.color="white";
    document.getElementById("contacts").style.color="white";
}

function program(){
    closeMenu();
    document.getElementById("homes").style.color="white";
    document.getElementById("programs").style.color="rgb(20,251,20)";
    document.getElementById("plans").style.color="white";
    document.getElementById("blogs").style.color="white";
    document.getElementById("contacts").style.color="white";
}

function plan(){
    closeMenu();
    document.getElementById("homes").style.color="white";
    document.getElementById("programs").style.color="white";
    document.getElementById("plans").style.color="rgb(20,251,20)";
    document.getElementById("blogs").style.color="white";
    document.getElementById("contacts").style.color="white";
}

function blog(){
    closeMenu();
    document.getElementById("homes").style.color="white";
    document.getElementById("programs").style.color="white";
    document.getElementById("plans").style.color="white";
    document.getElementById("blogs").style.color="rgb(20,251,20)";
    document.getElementById("contacts").style.color="white";
}

function contact(){
    closeMenu();
    document.getElementById("homes").style.color="white";
    document.getElementById("programs").style.color="white";
    document.getElementById("plans").style.color="white";
    document.getElementById("blogs").style.color="white";
    document.getElementById("contacts").style.color="rgb(20,251,20)";
}

function submit(){
    let name=document.getElementById("name");
    let number=document.getElementById("number");

    if(name.value==""){
        alert("Please Enter Name")
    }else if(number.value == ""){
        alert("Please Enter Number")
    }else{
        alert("Thanks For Join: " + name.value)
    }
}