let products = [
    // {
    //     id: 1,
    //     name: "Dien thoai",
    //     category: "Điện tử",
    //     price: 1000,
    //     quantity: 1,
    //     description: "Chất lượng cao",
    // },
    // {
    //     id: 2,
    //     name: "Kẹo",
    //     category: "Thực phẩm",
    //     price: 500,
    //     quantity: 5,
    //     description: "ngon",
    // },
    // {
    //     id: 3,
    //     name: "túi Guice",
    //     category: "Thời trang",
    //     price: 6000,
    //     quantity: 15,
    //     description: "Đẹp , xịn",
    // },
];


let idUpdate = null;
let nextId = 4;

let formTitle = document.getElementById("formTitle");
let form = document.querySelector("#productForm");

let nameInput = document.getElementById("productName");//lay ten san pham
let categoryChoice = document.getElementById("productCategory");//danh sach select-option
let priceInput = document.getElementById("productPrice");//lay gia tien
let quantityInput = document.getElementById("productQuantity");//lay ra so luong
let descriptionInput = document.getElementById("productDescription");//lay ra o Mo Ta

let btnSubmit = document.querySelector("#submitBtn");//nut them
let btnCancel = document.querySelector("#cancelBtn");//nut huy
let btnClear = document.querySelector("#clearAllBtn");//nut clear

let searchInput = document.getElementById("searchInput");//o search
let filterCategory = document.getElementById("filterCategory");//o loc Filter

//lay tbody
let tbodyProduct = document.getElementById("tbody");

let totalProducts = document.getElementById("totalProducts");//tong san pham
let totalValue = document.getElementById("totalValue");//tong gia tri (so tien);
let totalQuantity = document.getElementById("totalQuantity");//Tong so luong


let init = () => {
    renderProduct();
    updateStart();
}

const formatCurrency = (num) => {
    return num.toLocaleString("vi-VN") + " VNĐ";
};

//validate form
let validateForm = (name, price, quantity) => {
    if(name === ""){
        Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Tên không được để trống!",
        });
        return false;
    }

    if(price<0 || quantity<0){
        Swal.fire({
        icon: "error",
        title: "Lỗi",
        text: "Tên không được để trống!",
        });
        return false;
    }
    return true;
}

//them
form.addEventListener("submit", (e) => {
    e.preventDefault();

    let name = nameInput.value.trim();
    let category = categoryChoice.value.trim();
    let price = +priceInput.value;
    let quantity = +quantityInput.value;
    let description = descriptionInput.value;

    if(!validateForm(name, price, quantity)) return;

    if(idUpdate === null){
        //idUpdate === null thì nó là thêm vào mảng
        let newProduct = {
            id: nextId++,
            name,
            category,
            price,
            quantity,
            description,
        } 
        products.push(newProduct);
    }else{
        //case UPDATE (nếu idUpdate !== null thì nó sẽ là dạng cập nhật ghi đè)
        let updateProduct = products.find(product => product.id === idUpdate);
        if(!updateProduct) return;

        updateProduct.name = name;
        updateProduct.price = price;
        updateProduct.quantity = quantity;
        updateProduct.category = category;
        updateProduct.description = description;
    }
    init();
    
    nameInput.value = "";
    categoryChoice.value = "";
    priceInput.value = "";
    quantityInput.value = "";
    descriptionInput.value = "";
});

//edit
let editProduct = (id) => {
    let updateProduct = products.find(product => product.id === id);
    if(!updateProduct) return;

    //
    nameInput.value = updateProduct.name;
    priceInput.value = updateProduct.price;
    categoryChoice.value = updateProduct.category;
    quantityInput.value = updateProduct.quantity;
    descriptionInput.value = updateProduct.description;

    //thay doi noi dung cua cac nut
    formTitle.textContent = "Sửa sản phẩm";
    btnSubmit.textContent = "cập nhật";
    btnCancel.style.display = "block"; //Hien thi them nut Huy ra man hinh

    idUpdate = updateProduct.id

    init();
}

//render
const emptyState = document.getElementById("emptyState");

let renderProduct = (list = products) => {
    let html = "";
    if(products.length === 0){
        tbodyProduct.innerHTML = "";
        emptyState.style.display = "block";
        return;
    }else{
        emptyState.style.display = "none";
        list.forEach((product) => {
            html += `
            <tr>
                <td>${product.id}</td>
                <td><strong>${product.name}</strong></td>
                <td>${product.category}</td>
                <td class="price">${formatCurrency(product.price)}</td>
                <td class="quantity">${product.quantity}</td>
                <td class="description">${product.description}</td>
                <td>
                    <div class="action-buttons">
                    <button class="btn-edit" onclick="editProduct(${product.id})">
                        ✏️ Sửa
                    </button>
                    <button class="btn-delete" onclick="deleteProduct(${product.id})">
                        🗑️ Xóa
                    </button>
                    </div>
                </td>
            </tr>
            `;
        });
        tbodyProduct.innerHTML = html;    
    }
    
}

//phan tong ket ở Footer
let updateStart = () => {
    totalProducts.textContent = products.length;

    totalValue.textContent = formatCurrency(products.reduce((acc, cur) => {
        return acc + cur.price;
    },0));

    totalQuantity.textContent = products.reduce((acc, cur) => {
        return acc + cur.quantity;
    }, 0);

}

//xoa
let deleteProduct = (id) => {
    let findProduct = products.find(product => product.id === id);
    if(!findProduct) return; //check neu trung ID

    const swalWithBootstrapButtons = Swal.mixin({
    customClass: {
        confirmButton: "btn btn-success",
        cancelButton: "btn btn-danger"
    },
    buttonsStyling: true
    });
    swalWithBootstrapButtons.fire({
    title: "Are you sure?",
    text: "Ban co muon xoa khong!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonText: "Yes, delete it!",
    cancelButtonText: "No, cancel!",
    reverseButtons: true
    }).then((result) => {
    if (result.isConfirmed) {
        products = products.filter(product => product.id !== id);
        init();

        swalWithBootstrapButtons.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success"
        });
    } else if (
        /* Read more about handling dismissals below */
        result.dismiss === Swal.DismissReason.cancel
    ) {
        swalWithBootstrapButtons.fire({
        title: "Cancelled",
        text: "Your imaginary file is safe :)",
        icon: "error"
        });
    }
    });
}




//Tim kiem
let handleSearch = () => {
    let searchName = searchInput.value.toLowerCase(); //lay o search
    let filter = filterCategory.value; //lay o loc

    let filtered = products;//gán mảng cho dữ liệu trung gian để xử lý lọc
    //Nếu không gán nó sẽ làm thay đổi mảng gốc sau khi tìm kiếm 
    //và lúc đó khi thêm sửa , xóa nó sẽ bị mất dữ liệu

    if(searchName){
        filtered = filtered.filter(product => {
            return product.name.toLowerCase().includes(searchName);
        });
    }

    if(filter){
        filtered = filtered.filter(product => {
            return product.category === filter;
        });
    }   
    renderProduct(filtered);
}

searchInput.addEventListener("input", handleSearch);
filterCategory.addEventListener("change", handleSearch)


//Clear
btnClear.addEventListener("click", () => {
    let check = confirm("Ban co chac chan muon XOA TOAN BO?");
    if(check){
        products = [];
        init();
    }
});

init();