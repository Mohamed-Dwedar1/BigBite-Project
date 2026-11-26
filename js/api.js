let API_URL = "https://6b087eb358419b87a439a397.mockapi.io/meals";

async function getMeals() {  
try {
        const response = await fetch(API_URL); //يستنى الرد من السيرفر و يبعته
        const data = await response.json(); // يحول الداتا اللي هتجيلي دي من جيسون ل جافا سكريبت اقدر اتعامل بيها

        console.log(data); //علشان يطبعلي الداتا اللي هتيجي من السيرفر
        displayMeals(data);
    
} catch (error) { //بتهندل الاخطاء اللي بتيجي من الشبكة
    console.error("Something Went Wrong :" , error);
}
    
}
function displayMeals(meals) { // الفنكشن دي بتستلم الاراي بتاعت الوجبات من getMeals وتروح تعرضها في الجدول
    const tableBody = document.getElementById("meals-table-body");  //بنكتب اسم ال id دايركت لكن لو كان Query Selector لازم نحط قبل اسم الاي دي #
    tableBody.innerHTML = ""; //علشان تفضي قيمة الجدول قبل ما تروح تملاه تاني     
    //و دي بتروح لل HTML و تقوم تمسك ال tbody عن طريق الاي دي بتاعها 
    meals.forEach(function (meal) { // بنلف على المتغير meal في الاراي عشان بيكون شايل وجبة وجبة 
    tableBody.innerHTML += `<tr> <td>${meal.name}</td> <td>${meal.restaurant}</td> <td>${meal.price}</td> <td>${meal.category}</td> </tr>`;   
    });



}
getMeals();










