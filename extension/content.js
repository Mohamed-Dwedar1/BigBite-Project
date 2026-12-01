chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
    console.log(request.lang); // هنا بجيب اللغه اللي اليوزر ضغط عليها من popup.js
   const elements = document.querySelectorAll('p, h1, h2, h3, h4, h5, h6, span, a'); // هنا بجيب كل العناصر اللي انا عايز اترجمها
elements.forEach(element => { //هلف على العناصر كلها اللي فالصفحة عندي يشوف هي اتغيرت ولا لأ
 if (!element.dataset.original && element.textContent.trim() !== "") { // هنا بعمل شرط لو العنصر ده مفيهوش نسخه من الكلام الاصلي و مش فاضي يبقى اعمل نسخه من الكلام الاصلي
    element.dataset.original = element.textContent; // هنا بعمل نسخه من الكلام اللي موجود في الصفحه قبل الترجمة علشان لما يخلص الترجمة و عاوز يرجع تاني يلاقي الكلام الاساسي بالانجليزي
 }
});
if(request.lang === 'en') { // لو اليوزر ضغط على الزرار بتاع الانجليزي
    elements.forEach( async element => {
        element.textContent = element.dataset.original; // هنا بجيب الكلام الاصلي اللي انا عملتله نسخه قبل كده وارجعه تاني
    });
    document.documentElement.dir = 'ltr'; // هنا بغير اتجاه الصفحه للاتجاه الطبيعي اللي هو من اليسار لليمين
} else if(request.lang === 'ar') { // لو اليوزر ضغط على الزرار بتاع العربي
     elements.forEach(async element => {
        // هنا بجيب الكلام الاصلي اللي انا عملتله نسخه قبل كده وارجعه تاني
       element.textContent =  await translateToArabic(element.dataset.original);
    });
    document.documentElement.dir = 'rtl';
}
});

async function translateToArabic(text) {
    try {
        const response = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(text)}&langpair=en|ar`);
        const data = await response.json();
        return data.responseData.translatedText;
    } catch (error) {
        console.error("Something went wrong while translating to Arabic:", error);
        return text; // لو حصل خطأ من الاضافة يرجع الكلام الاصلي بتاع الموقع
    }
}


