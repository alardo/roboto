




/////////////////////////////////////////////
var list = localStorage.getItem('list');
var date = localStorage.getItem('date');
var minu = localStorage.getItem('minu');
var hearttime = localStorage.getItem('hearttime');
var stop = false;
const _MS_PER_SEC = 1000;
const _COEF = 4;
const _HEARTTIME  =  60 * 60 * 2;
function save(min, lis, hert){
localStorage.setItem('minu', min.toString());
  localStorage.setItem('date', new Date());
  localStorage.setItem('list', JSON.stringify(lis));
  localStorage.setItem('hearttime', hert.toString());
}
function loose(){
              minu = 0;
              //date = null;
              list = [];
              hearttime = null;
              save(minu,list,hearttime);
}
document.addEventListener('DOMContentLoaded', function () {
/////////////////////////////

let installPrompt = null;
const installButton = document.querySelector("#install");

window.addEventListener("beforeinstallprompt", (event) => {
  event.preventDefault();
  installPrompt = event;
  installButton.removeAttribute("hidden");
});
installButton.addEventListener("click", async () => {
  if (!installPrompt) {
    return;
  }
  const result = await installPrompt.prompt();
  console.log(`Install prompt was: ${result.outcome}`);
  disableInAppInstallPrompt();
});

function disableInAppInstallPrompt() {
  installPrompt = null;
  installButton.setAttribute("hidden", "");
}
////////////////////////////
if(date != null){
      date = new Date(date);
      //alert(date);
    }else{
      date = new Date();
    } 
if(minu != null){
      minu = Math.round(parseInt(minu)-(new Date().getTime()-date.getTime())/_MS_PER_SEC);
    }else{
      minu = 60 * 60 * 24;
    }
    if(list !=null){
      list = JSON.parse(list);
    }else{
      list = [];
    }
    if(hearttime != null && hearttime > 0){
      hearttime = Math.round(parseInt(hearttime)-(new Date().getTime()-date.getTime())/_MS_PER_SEC);
    }else{
      hearttime = _HEARTTIME;
    }
    
  // alert(minu);
    //alert(minu+" "+new Date()+"  "+date+"  "+hearttime);
    //alert(Math.round((new Date().getTime()-date.getTime())/_MS_PER_SEC));
    
    setInterval(save, 1000, minu, list, hearttime);
}, false);
    //alert(date);
  //alert(list);
    const player = document.getElementById('player');
  //const canvas2 = document.getElementById('canvasimg');
  //const context = canvas2.getContext('2d');
  //const captureButton = document.getElementById('capture');

  const constraints = {
    video: true,
  };
var msg = null;
var content = null;
var input = document.getElementById('inp');
// File based scanning
function af(){

input.onchange = e => { 

   // getting a hold of the file reference
   var file = e.target.files[0]; 

   // setting up the reader
   var reader = new FileReader();
   reader.readAsDataURL(file); // this is reading as data url

   // here we tell the reader what to do when it's done reading...
   reader.onload = readerEvent => {
      content = readerEvent.target.result; // this is the content!
     // alert(content);
      //document.querySelector('#content').style.backgroundImage = 'url('+ content +')';
   }

}

input.click();
}
const html5QrCode = new Html5Qrcode(/* element id */ "reader");
// File based scanning
const fileinput = document.getElementById('qr');
input.addEventListener('change', e => {
  if (e.target.files.length == 0) {
    // No file selected, ignore 
    return;
  }

  const imageFile = e.target.files[0];
  // Scan QR Code
  html5QrCode.scanFile(imageFile, true)
  .then(decodedText => {
    // success, use decodedText
    if(!list.includes(decodedText))
   { msg = "This "+decodedText+" barcode is delicious!"
    list.push(decodedText);
    minu += 60 * 60 * _COEF;
    save(minu, list, hearttime);
    }else{
    msg = "I\'ve already eaten this barcode! Feed me w/ other, please!";
  }
  })
  .catch(err => {
    // failure, handle it.
    msg = 'Error scanning file: ' + err;
  });
});
/**
function onScanSuccess(decodedText, decodedResult) {
  // handle the scanned code as you like, for example:
  console.log(`Code matched = ${decodedText}`, decodedResult);
}

function onScanFailure(error) {
  // handle scan failure, usually better to ignore and keep scanning.
  // for example:
 // console.warn(`Code scan error = ${error}`);
}

let html5QrcodeScanner = new Html5QrcodeScanner(
  "reader",
  { fps: 10, qrbox: {width: 250, height: 250} },false);
html5QrcodeScanner.render(onScanSuccess, onScanFailure);
*/

var canvas2 = document.getElementById("canvas2");
var ima = new Image(); 
var canvas = document.getElementById("myCanvas");
var ctx = canvas.getContext("2d");
var elemLeft = canvas.offsetLeft + canvas.clientLeft;
var elemTop = canvas.offsetTop + canvas.clientTop;
var elements = [];
var hearts = [];
var menus = [];

var x = canvas.width/5;
var y = canvas.height-30;
var g = .01;
var acc = 0;
var tt = 0;
var item = null;
heartplay = false;
canvas.addEventListener('click', function(event) {
  item = null;
  //af();
    var xc = event.pageX - elemLeft;
    var yc = event.pageY - elemTop;
menus.forEach(function(ele, i) {
        if (yc > ele.y && yc < ele.y + ele.hei
            && xc > ele.x && xc < ele.x+ ele.wid) {
            acc+=10;
            y-=50;
            //acc+=10;
            //y-=50;
            //heartplay = true;
            if(i == 0){
            af();
            }
            if(i == 1 && hearttime < 1){
            hearttime += _HEARTTIME;
            minu -= _HEARTTIME*2;
            save(minu,list,hearttime);
            msg = null;
            }
            if(i == 3){
              loose();
            }
            setTimeout(function(){
              msg = null;
            }, 10000);
            if(item != i){
            item = i;
            }else{
            item = null;
            }
          
        }
    });
hearts.forEach(function(ele) {
        if (yc > ele.hy && yc < ele.hy + ele.hei
            && xc > ele.hx && xc < ele.hx+ ele.wid) {
            
            //acc+=10;
            //y-=50;
            //heartplay = true;
            ele.display = false;
            minu += 10;
          
          
        }
    });
elements.forEach(function(element) {
        if (yc > element.top && yc < element.top + element.height 
            && xc > element.left && xc < element.left + element.width) {
            
            acc+=10;
            y-=50;
            heartplay = true;
            //alert(acc+" "+tt+" "+g);
          
        }
    });
}, false);

ctx.canvas.width  = window.innerWidth;
  ctx.canvas.height = window.innerHeight;
var dx = 1;
var dy = 0;
var dir = "plu";
var diry = "pluy"
var heart = {
hx:x,
hy:y,
hdx:1,
hdy:-1.5,
ttt:0,
first: true,
display:true,
wid: 50,
hei:50,
};
var eat = {
name:'Eat',
x:0,
y:canvas.height-(canvas.width/4),
wid:(canvas.width/4)-0,
hei:(canvas.width/4)-0
};
var pet = {
name:'Pet',
x:(canvas.width/4),
y:canvas.height-(canvas.width/4),
wid:canvas.width/4,
hei:canvas.width/4
};
var sleep = {
name:'Sleep',
x:(canvas.width/4)*2,
y:canvas.height-(canvas.width/4),
wid:canvas.width/4,
hei:canvas.width/4
};
var play = {
name:'Play',
x:(canvas.width/4)*3,
y:canvas.height-(canvas.width/4),
wid:canvas.width/4,
hei:canvas.width/4
};


  //hearts = [];
 
//popu();



const image0 = document.getElementById("source0");
const image1 = document.getElementById("source1");
const image2 = document.getElementById("source2");
const image4 = document.getElementById("source4");
const image5 = document.getElementById("source5");
const image3 = document.getElementById("source3");
const image6 = document.getElementById("source6");
const image7 = document.getElementById("source7");
const image8 = document.getElementById("source8");
const image9 = document.getElementById("source9");
const image10 = document.getElementById("source10");
//const image11 = document.getElementById("source11");
const imageh = document.getElementById("sourceh");
const imageb = document.getElementById("sourceb");
const imagem = document.getElementById("sourcem");
const imagebs = document.getElementById("sourcebs");
const imagemo = document.getElementById("sourcemo");
const imagehe = document.getElementById("sourcehe");
const imageba = document.getElementById("sourceba");
const imagebar = document.getElementById("sourcebar");
const imagebg = document.getElementById("sourcebg");
const imageblo = document.getElementById("sourceblo");
var voice = "🤖"
eat.img = "🍖";
pet.img = "❤️‍🩹";
sleep.img = "💤";
play.img = "🏀";
menus[0] = eat;
menus[1] = pet;
menus[2] = sleep;
menus[3] = play;
var anim = [image0,image1,image2,image3, image4,image5, image6, image7, image8, image9, image10];
var n = Math.floor(Math.random()*3);
function drawBall() {
  acc -= g*tt;
    /**ctx.beginPath();
    ctx.arc(x, y, 10, 0, Math.PI*2);
    ctx.fillStyle = "#0095DD";
    ctx.fill();
    ctx.closePath();*/
    elements = [];
    elements.push({
      width:200,
      height:200,
      left:x,
      top:y
    });
    ctx.drawImage(anim[n], x, y, 200, 200);
    
    if(x > canvas.width-200){
      dir = "min";
    }
    if(x < 0){
      dir = "plu"
    }
    if(dir == "plu"){
      x += dx;
    }else{
      x -= dx;
    }
    if(y > canvas.height-(canvas.height/4)-100){
      diry = "miny";
      tt = 0;
      acc = 0;
    }
    if(y < 0){
      diry = "pluy";
    }
    y -= dy+acc;
}
function drawComm(){
  menus.forEach(function(m, i) {
    
    if(i == item){
  ctx.drawImage(imageb, m.x, (canvas.height-m.hei), m.hei, m.wid);
    }else{
      ctx.drawImage(imagebs, m.x, (canvas.height-m.hei), m.hei, m.wid);
    }
  //ctx.drawImage(m.img, m.x+5, (canvas.height-m.hei)+5, m.hei-10 , m.wid-10);
  ctx.fillStyle = '#000';
    ctx.font = '40px mono';
    ctx.fillText(m.img, (m.x+m.hei/3)-10, canvas.height-m.hei/3);
  });
}
function drawMsg(){
  if(msg != null){
    ctx.fillStyle = '#FFF';
    ctx.fillRect(eat.x,canvas.height-eat.hei-20, canvas.width, 20);
    ctx.fillStyle = '#000';
    ctx.font = '15px mono';
    ctx.fillText(msg, 5, canvas.height-eat.hei-5);
    //msg = null;
    }
}
function drawheart(){
  hearts.forEach(function(h){
    
    if (h.first){
    ctx.drawImage(imageh, x, y, h.hei, h.wid);
    h.first = false;
    h.hx = x;
    h.hy = y;
    h.hdx = Math.floor(Math.random()*10)*(Math.round(Math.random())-1);
    }else{
      if(h.display){
      ctx.drawImage(imageh, h.hx, h.hy, h.hei, h.wid);
      }
    }
    if(h.hx > canvas.width-1 || h.hx < 1){
      h.hdx = h.hdx*(-1);
      //alert("ora");
    }
    h.hy += h.hdy+(g*h.ttt);
    h.hx += h.hdx
    h.ttt+=2;
    if(h.hy > canvas.height-(canvas.height/4)){
      popu();
      h.display = false;
      heartplay = false;
    }
  });
  
}
function drawMin(){
  ctx.drawImage(imagebar,5, 5,110,110);
  ctx.fillStyle = '#FFF';
    ctx.font = '19px mono';
  if(parseInt(minu) < 1){
    ctx.fillText('You loose!', 120, 5+110/2);
  }else{
    var time = minu;
    var hours = Math.floor(time / 3600);
    time = time - hours * 3600;
    var minutes = Math.floor(time / 60);
    var seconds = time - minutes * 60;
    
    ctx.fillText(hours+"h. "+minutes+"m. "+seconds+"sec. 💀", 120, 5+110/2);
  //minu--;
  }
}
function drawBlo(){
  var nn = n * 5;
  ctx.drawImage(imageblo,x+160+nn, y-50, 100,100);
  ctx.fillStyle = '#000';
  ctx.font = '40px mono';
  if(true){
    //display stuff in the balloon
    //ctx.drawImage(imagehe,x+160+n+25, y-35, 50,50);
    ctx.fillText(voice,x+160+nn+30, y);
  }else{
   // ctx.font = '40px mono';
  ctx.fillText(". . .", x+160+nn+30,y);
  }
}
function draw() {
  
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(imagebg, 0, 0, canvas.width, canvas.height);
    drawBall();
    drawComm();
    drawMsg();
    drawMin();
    drawBlo();
    if(heartplay){
      drawheart();
    }
  tt++;
}
function textx(){
 n = Math.floor(Math.random()*10);
 //drawMin();
 //minu--;
}
function popu(){
  hearts = [];
  for(var i = 0; i<  5; i++){
  hearts.push(JSON.parse(JSON.stringify(heart)));
}
}
popu();
function clock(){
  if(!stop){
  minu--;
  }
  
  if(minu < 1){
    minu = 60 * 60 * 24;
    //alert('You loose!');
  }
  if(hearttime < 1){
    msg = "Heal me!" + msg;
    voice = "💔";
  }else{
    hearttime--;
    voice = "🤖";
  }
  //console.log(hearttime);
  save(minu,list,hearttime);
}
setInterval(draw, 10);
//setInterval(popu, 10000);
setInterval(textx, 200);
setInterval(clock, 1000);
//setInterval(drawMin, 1);
//var im = null;
/**
var imag = null;
var im;
function handleImageUpload(){
  var imageup = document.getElementById("upload").files[0];

    var reader = new FileReader();

  reader.onload = function(e) {
      im = e.target.result;
    }
if(imageup){
   reader.readAsDataURL(imageup);
}
}
function startQ(){
  
 // context.drawImage(player, 0, 0, canvas2.width, canvas2.height);
//console.log(im);
  // Attach the video stream to the video element and autoplay.
  ima.src = im;
 	console.log(ima);
	canvas2.width = ima.width;
	canvas2.height = ima.height;
	canvas2.getContext("2d").drawImage(ima, 0, 0);
	imag = new Image();
	imag.src = canvas2.toDataURL("image/jpeg");
	console.log(imag);
  
Quagga.decodeSingle({
    decoder: {
        readers: ["ean_reader"] // List of active readers
    },
    locate: true, // try to locate the barcode in the image
    src: imag.src
}, function(result){
    if(result != undefined && result.codeResult) {
        alert(result.codeResult.code);
    } else {
        alert("not detected");
    }
});
}
*/
