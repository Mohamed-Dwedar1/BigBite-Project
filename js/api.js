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
    tableBody.innerHTML += `<tr> <td>${meal.name}</td> <td>${meal.restaurant}</td> <td>${meal.price}</td> <td>${meal.category}</td> <td><button onclick="deleteMeal('${meal.id}')"> Delete </button> </td> </tr>`;   
    });
} 
// لازم تكون الفنكشن نوعها async عشان تستنى الرد من اليوزر للتأكيد ب await
async function deleteMeal(id) { //بنعمل فنكشن خاصة بالحذف لكل اي دي بييجي من الفيتش بتاع السيرفر نفسه
    const isConfirmed = confirm("Are You Really Sure You Would Like To Delete This Meal ?");
    if(!isConfirmed) { //عملنا اف كوندشن علشان لو اليوزر قال كانسل يبقى توقف الدالة متمسحش حاجة
        return;
    }
    try {
        await fetch(`${API_URL}/${id}` , {method: "DELETE"})
        getMeals(); //علشان تروح تجيب تاني الوجبات المتبقية من السيرفر من غير ريلود للصفحة


    } catch (error) {
        console.error("Something Went Wrong : " , error);
        
    }

}

let Add_btn = document.querySelector("#add-btn");


async function addMeal() {
    const name = document.getElementById("meal-name").value
    const price = document.getElementById("meal-price").value
    const restaurant = document.getElementById("meal-restaurant").value
    const category = document.getElementById("meal-category").value
    if (!name || !restaurant || !price || !category) { //شرط علشان لو في اي مكان اتساب فاضي يبعت تنبيه انه المكان فاضي
        alert("Please Fill Out All The Fields !");
        return; //علشان توقف البرنامج و ميبعتش حاجة فاضية
    }
    //نروح نعمل متغير جديد بياخد مننا داتا و كدة و نربطها بميثود بوست
    const newMeal = {name , price , restaurant , category };
    try {
        await fetch(API_URL , {
            method: "POST",
            headers: {"Content-Type": "application/json"} ,
            body: JSON.stringify(newMeal) //بتحول ال Object اللي جاي من ال API ل جيسون علشان اعرف ابعته للسيرفر
        }
        )
        getMeals(); //هنعمل استدعاء برضو للفنكشن دي عشان الحاجة تتضاف دايركت من غير ريلود
           document.getElementById("meal-name").value = "";
            document.getElementById("meal-price").value = "";
         document.getElementById("meal-category").value = "";
           document.getElementById("meal-restaurant").value = "";

        //روحنا صفرنا القيم بتاعتهم كلهم علشان لما نخلص الاضافة تتصفر و ترجع فاضية عشان اضيف قيم جديدة

    } catch (error) {
        console.error("Something Went Wrong : ", error); 
    }
        
    }
    document.getElementById("add-btn").addEventListener("click" , addMeal); //بيستدعي الفنكشن بتاعت الاضافة اول ما الزرار Addbtn يتضغط

getMeals();









