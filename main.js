function time() {
    let now =  new Date();

    let day = now.getDate();
    let month = now.getMonth() +1;
    let year = now.getFullYear();
    alert("current Date :"+ day + " : " + month + " : "+year);
}
time();

// break;


function time() {
    let now = new Date();

    let hr = now.getHours();
    let min = now.getMinutes();
    let sec = now.getSeconds();
    alert("current Date :"+ hr + ":" + min + ":"+ sec );
}
time();


