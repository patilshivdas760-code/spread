const cl = console.log;

let developer = document.getElementById("developer");

let getInnerHtml = developer.innerHTML;

cl(getInnerHtml)

let arr = [...getInnerHtml];

cl(arr)

let result = arr.map(ele => `<span>${ele}</span>`).join("");

developer.innerHTML = result;
