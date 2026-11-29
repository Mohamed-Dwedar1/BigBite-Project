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
    tableBody.innerHTML += `<tr> <td>${meal.name}</td> <td>${meal.restaurant}</td> <td>${meal.price}</td> <td>${meal.category}</td> <td><button onclick="deleteMeal('${meal.id}')"> Delete </button> <button onclick="editMeal('${meal.id}')"> Edit </button> </td> </tr>`;   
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
            headers: {"Content-type": "application/json"} ,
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
    Add_btn.onclick= addMeal; //بيستدعي الفنكشن بتاعت الاضافة اول ما الزرار Addbtn يتضغط

    async function editMeal(id) {
        try{
            const response = await fetch(`${API_URL}/${id}`)
            const data = await response.json();
              document.getElementById("meal-name").value = data.name; //بعد ما ساويناها بالداتا عملنا دوت اسم العنصر ده في ال اي بي اي عشان لو معملتهاش يطبع object 
            document.getElementById("meal-price").value = data.price;
         document.getElementById("meal-category").value = data.category;
           document.getElementById("meal-restaurant").value = data.restaurant;
           document.getElementById("add-btn").textContent = "EDIT" //علشان شكل الزرار يتغير يتحول ل ابديت
           document.getElementById("add-btn").onclick = () => updateMeal(id); //القوس الفاضي ده معناه انه اول ما اضغط الكليك تروح تنده على دالة التحديث دي لو نسيت القوس ده هتتنفذ اصلا من قبل اي حاجة
        } catch (error) {
            console.error("Something Went Wrong : " , error)
        }
    }

async function updateMeal(id) {
    try {
        const data = {
          name : document.getElementById("meal-name").value ,
          price : document.getElementById("meal-price").value ,
        category : document.getElementById("meal-category").value ,
        restaurant : document.getElementById("meal-restaurant").value
        }
        const response = await fetch(`${API_URL}/${id}` , {
            method: "PUT" ,
            headers : {"Content-type" : "application/json"} ,
            body : JSON.stringify(data)
        }
        )
          document.getElementById("add-btn").textContent = "ADD"; //بعد ما يخلص التحديث الزرار يرجع تاني ل ADD 
            document.getElementById("add-btn").onclick = addMeal; 
        document.getElementById("meal-name").value = "";
            document.getElementById("meal-price").value = ""; 
         document.getElementById("meal-category").value = "";
           document.getElementById("meal-restaurant").value = "";
           //بعد ما خلصنا الفيتش بنروح نصفر بقى المستطيل بتاع الانبوت و يرجع فاضي بقى و الزرار كمان بتاع الاضافة يرجع بدل update 
            getMeals();
    }catch (error) {
        console.error("Something Went Wrong :" , error);
    }
}



getMeals();