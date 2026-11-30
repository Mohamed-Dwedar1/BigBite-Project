// call function translate receive language 
function translate(lang){
    //هنا بالبلدي بقول لكروم هات التاب اللي مفتوح دلوقتي دا
    chrome.tabs.query({active:true,currentWind:true},function(tabs){
        //ببعت رساله لكروم بتقول ان التاب اللي انا واقف عليها دلوقتي ترجمها للغه 
        // (اللي اليوزر ضغط على الزرار بتاعها)
chrome.tabs.sendMessage (tabs[0].id,{lang:lang});  
});
}
//اول ما اليوزر يدوس على الزار بيسدعي الداله اللي فوق دي ويبدا ينفز الكلام اللي فوق دا 
document.getElementById('btn-en').addEventListener('click', function(){translate('en');
});
document.getElementById('btn-ar').addEventListener('click', function(){translate('ar');
});