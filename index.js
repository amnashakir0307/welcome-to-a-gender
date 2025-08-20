var gender = prompt("enter your gender (male/ female)")
 if (gender === "male"){
  document.write ("<h1 style=font-size: larger;display:flex; justify-content: center;align-items: center;>good morning sir </h1>")
 } else if (gender === "female") {
    document.write("<h1 style=font-size: larger;display:flex; justify-content: center;align-items: center;>good morning maam </h1>")
 } else{
       document.write("<h1 style=font-size: larger;display:flex; justify-content: center;align-items: center;>please choose again "+"<br>" + " male/ female </h1>")
 }