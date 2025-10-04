
let popUpEle = document.querySelector(".popup"),
    popupKeys = document.querySelectorAll("#Gallery .item i"),
    popupClose = popUpEle.querySelector(".close"),//when I press bottom close it exit
    popupImg = popUpEle.querySelector("img");//select image that stay on it update
    currentImgIndex, //we leave this empty every time put img it will be full moreover I Identify it as a new 
    popupIndicators = popUpEle.querySelectorAll(".indicators li") // assume here hold every indicators
    popupNext =popUpEle.querySelector(".next"),
    popupPrev =popUpEle.querySelector(".prev");//while press next event it hold each of the img 
    imagesList = document.querySelectorAll("#Gallery img");//all img inside gallery
    //self-Invoke function
    (function createIndicators(){
        imagesList.forEach(function(imageEle){
        let newIndicator = document.createElement("li"); //function it will be round of all
        console.log(newIndicator);
        })
        })();
        createIndicator();//function as long as 
    
    function togglePopup(){
    popUpEle.classList.toggle("show");
    }
    function  updateIndicator(){

    }
    function updatePopupImg(newSrc){
     popupImg.setAttribute("src", newSrc);
    }
      function showNextImg(){
        if (currentImgIndex == 5 ){
            togglePopup();
        }
        currentImgIndex =(currentImgIndex <=0)? imagesList.lenth - 1 : --currentImgIndex;// if the function greater than 5 back 0 means current 5 and order 6 back to 0 else pluse 1
        console.log(currentImgIndex);
        return 0;
        let prevtImgIndex = currentImgIndex,
        prevImgSrc = imagesList[nextImgIndex].getAttribute("Src");//I hold specific new img by src
       popupImg.setattribute("src", nextImgSrc);
       updatePopupImg(prevImgSrc);
         uppdateIndicator();



      }
    function uppdateIndicator(){ //function it makes update by mach img no. indicators 
    document.querySelector(".indicators ul li.active").classList.remove("active"); // this function it remove active I didn't identify up because  I am using ether wise in the time          popupIndicators[currentImgIndex].classList.add("active");//match between img list with indicators
   popupIndicators[currentImgIndex].classList.add("active")
    }//I put it in function global becouse it will come next img
    popupKeys.forEach(function (popupKey) {
        popupKey.addEventListener("click", function(e) {
     let currentImgEle = popupKey.parentElement.previousElementSibling,
            currentImgSrc = currentImgEle.getAttribute("src"); // here we hold src
            //we separate list two first up on down by semicolmn
            currentImgIndex =currentImgEle.dataset.index;//it takes "object" then collect "index" inside it
/*             console.log(currentImgIndex);
 */   
            updateIndicator(); // function i call it after i put for it new value
        popupImg.setAttribute("scr", currentImgSrc); // It will be go to the image source
        togglePopup();
        });
    });
    popUpEle.addEventListener("click", togglePopup);
    popUpEle.querySelector(".box").addEventListener("click", function(e){
    });
  
   /*    currentImgIndex++;// I changened here untill to fix in global
 */       
/*     console.log(nextImgSrc);
 */ 
 popupNext.addEventListerner("click", function(){
    
     
    });
popupNext.addEventListener("click", showNextImg);

for(let popupIndicator of popupIndicators){
popupIndicator.addEventListener("click", () => {
        let popupIndicatorsArr = Array.from(popupIndicators);

        currentImgIndex = popupIndicatorsArr.indexOf(popupindicators);
        let currentImgSrc = imagesList[currentImgIndex].getAttribute("src");
        updatePopupImg(currentImgSrc);
        updateIndicator();
     })
}

popupIndicators.forEach((popupIndicator), {
     
});

        
    popupClose.addEventListener("close" , togglePopup); // tell me why u small
    popUpEle.addEventListener("click", togglePopup);//tell me why u capital
   
   
   
   
   
   
   
    //function done when event specific click
  /*   popupKeys.forEach(function (popupKey) {
        popupKey.addEventListener("click", function(e){
        console.log(e.target);
        togglePopup();
        });
    });
 */

/*     popUpEle.querySelector(".box").addEventListener("click", function(e){
    });
    console.log(e.target);
 */
    
 /*    popupKeys.forEach(function (popupKey) {
        popupKey.addEventListener("click", function(){
        console.log(popupKey);
        togglePopup();
    });
    }); */

   /*  popupKeys.forEach(function (popupKey) {
        popupKey.addEventListener("click", function(){
        console.log(this );
        togglePopup();
        });
    }); */


     //when press parent it will close but press on it took stop propagation
        
        //popupKey.addEventListener("click", togglePopup)
        
        //console.log("popupKey"); // locate is inside methode
        

    //open and close in the same it means that if it find function remove it and if it not find function add it

/*
for (let i = 0; i< popupKeys.length; i++){
    
}
*/
/* for (let popupKey of popupKeys){
    popupKey.addEventListener("click", function(){
    console.log("ok");
});
} */
/* popupKeys.forEach(function (popupKey) {
     popupKey.addEventListener("click", function(){
    console.log("ok");
});
}); */

/*     function openPopup(){
    popUpEle.classList.add("show");
};
function closePopup(){
    popUpEle.classList.remove("show");{

    };
} *//* 
popupKeys.forEach(function (popupKey) {
     popupKey.addEventListener("click", function(){
        popUpEle.classList.add("show");

    });
}); */
/* popupClose.addEventListener("close" , function(){
    popUpEle.classList.remove("show");

}); */
/* popupClose.onclick = function(){
    popUpEle.ClassList.remove("show");
} */// make remove when I press bottom close