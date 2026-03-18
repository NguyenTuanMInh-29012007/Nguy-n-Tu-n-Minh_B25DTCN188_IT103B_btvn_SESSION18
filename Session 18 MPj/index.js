const productName = document.getElementById("productName");
const productCategory = document.getElementById("productCategory");
const productPrice = document.getElementById("productPrice");
const productQuantity = document.getElementById("productQuantity");
const productDescription = document.getElementById("productDescription");
const btn = document.getElementById("submitBtn");
const elementList = document.getElementById("tbody");


let productList = [
    {
        id: 1,
        name: "Dien thoai",
        category: "Điện tử",
        price: 1000,
        quantity: 1,
        description: "Chất lượng cao",
    },
    {
        id: 2,
        name: "Kẹo",
        category: "Thực phẩm",
        price: 500,
        quantity: 5,
        description: "ngon",
    },
    {
        id: 3,
        name: "túi Guice",
        category: "Thời trang",
        price: 6000,
        quantity: 15,
        description: "Đẹp , xịn",
    },
];

const formatCurrency = (num) => {
    return num.toLocaleString("vi-VN") + " VNĐ";
};

// //reder san pham
let idUpdate = null;
let nextId = 4;

const renderProduct = () => {
    const emptyState = document.getElementById("emptyState");
    let html = "";

    if(productList.length > 0){
        emptyState.style.display = "none";
        productList.forEach((p, index) => {
            html += `
            <tr>
                <td>${p.id}</td>
                <td style="font-weight: bold">${p.name}</td>
                <td>${p.category}</td>
                <td style="color: green">${formatCurrency(p.price)}</td>
                <td style="color:${p.quantity < 10 ? 'red' : 'black'}">
                    ${p.quantity}
                </td>      
                <td>${p.description}</td>
                <td>
                    <button>Sửa</button>
                    <button onclick="handleDelete(${index})">Xóa</button>
                </td>
            </tr>`;
        });

         elementList.innerHTML = html; 
    }else{
       
        elementList.innerHTML = ""; //Xóa sạch toàn bộ nội dung ở bên trong ptu HTML
        emptyState.style.display = "block";
        return;
    }

}

renderProduct();

//Them san pham
btn.addEventListener("click", () => {
    let name = productName.value.trim();
    let category = productCategory.value;
    let price = productPrice.value.trim();
    let quantity = productQuantity.value.trim();
    let description = productDescription.value.trim();

    if(name === "" || !name){
        alert("Khong duoc de trong!");
        return;
    }

    if(category === ""){
        alert("Phai chon danh muc cho san pham!");
        return;
    }

    //chuyen doi gia va so luong ve dang Number
    if(price < 0 || isNaN(price) || price === ""){
        alert("Gia khong hop le!");
        return;
    }

    if(quantity < 0 || isNaN(quantity) || quantity === ""){
        alert("So luong khong hop le!");
        return;
    }

    if(description === ""){
        description = "Chưa có mô tả";
    }

    let newProduct = {
        id: nextId++,
        name,
        category,
        price,
        quantity,
        description,
    }

    productList.push(newProduct);

    localStorage.setItem("products", JSON.stringify(productList));

    renderProduct();

    productName.value = "";
    productCategory.value = "";
    productPrice.value = "";
    productQuantity.value = "";
    productDescription.value = "";

});


//Xóa sản phẩm
const handleDelete = (index) => {
    let check = confirm(`Ban co chac chan muon xoa ${productList[index].name}`);

    if(check){
        productList.splice(index, 1);

        localStorage.setItem("products", JSON.stringify(productList));

        renderProduct();
    }
}

//Xoa tat ca san pham
const btnClearAll = document.getElementById("clearAllBtn");
btnClearAll.addEventListener("click", () => {
    let checkClear = confirm("Ban co chac chan XOA TAT CA? Toan bo du lieu cua ban se bi MAT!");
    if(checkClear){
        localStorage.clear();

        productList = [];

        renderProduct(); 
    }
});


//Tim kiem
