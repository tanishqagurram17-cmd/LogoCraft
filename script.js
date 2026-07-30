window.onload=function(){

let savedIcon = localStorage.getItem("selectedIcon");
let savedName = localStorage.getItem("selectedName");


if(savedIcon){

document.getElementById("logoIcon").innerHTML=savedIcon;

}


if(savedName){

document.getElementById("companyName").value=savedName;

updateLogo();

}

}
const companyName = document.getElementById("companyName");
const tagline = document.getElementById("tagline");

const primaryColor = document.getElementById("primaryColor");
const secondaryColor = document.getElementById("secondaryColor");

const fontStyle = document.getElementById("fontStyle");
const logoStyle = document.getElementById("logoStyle");


const previewName = document.getElementById("previewName");
const previewTagline = document.getElementById("previewTagline");

const logoBox = document.getElementById("logoBox");
const logoIcon = document.getElementById("logoIcon");



function updateLogo(){


    previewName.innerText =
    companyName.value || "Your Brand";


    previewTagline.innerText =
    tagline.value || "Your tagline goes here";


    previewName.style.color =
    primaryColor.value;


    previewTagline.style.color =
    secondaryColor.value;


    previewName.style.fontFamily =
    fontStyle.value;


}





function changeIcon(icon){

    logoIcon.innerHTML = icon;

}




function changeStyle(){


    let style = logoStyle.value;


    if(style === "circle"){

        logoBox.style.borderRadius="50%";

    }


    else if(style==="square"){

        logoBox.style.borderRadius="0px";

    }


    else if(style==="rounded"){

        logoBox.style.borderRadius="30px";

    }


    else{

        logoBox.style.borderRadius="20px";

    }


}





/* DOWNLOAD LOGO */


function downloadLogo(){


    html2canvas(logoBox).then(canvas=>{


        let link=document.createElement("a");


        link.download="LogoCraft-Logo.png";


        link.href=
        canvas.toDataURL();


        link.click();


    });



}