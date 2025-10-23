const prompt = require('prompt-sync')({ sigint: true });

class Product {
    constructor(id, name, price, stock) {
        // TODO
        this.id = id;
        this.name = name;
        this.price = price;
        this.stock = stock
    }
}

class Inventory {
    constructor() {
        // TODO
        this.products = []
    }

    addProduct(p) {
        this.products.push(p);
        console.log(`Produk ${p.name} berhasil ditambahkan! `);
        prompt("Tekan Enter untuk lanjut...");
    }
    removeProduct(id) {
        const index = this.products.findIndex(p => p.id === id);
        if (index !== -1) {
            const removed = this.products.splice(index, 1)[0];
            console.log(`Produk ${removed.name} berhasil dihapus.`);
        } else {
            console.log("Produk tidak ditemukan.");
        }
    }
    restock(id, qty) {
        const product = this.products.find(p => p.id === id);
        if (product) {
            product.stock += qty;
            console.log(`Stok ${product.name} bertambah menjadi ${product.stock}.`);
        } else {
            console.log("Produk tidak ditemukan.");
        }
    }
    sell(id, qty) {
        const product = this.products.find(p => p.id === id);
        if (product) {
            if (product.stock >= qty) {
                product.stock -= qty;
                console.log(`Berhasil menjual ${qty} unit ${product.name}. Sisa stok: ${product.stock}`);
            } else {
                console.log("Stok tidak cukup.");
            }
        } else {
            console.log("Produk tidak ditemukan.");
        }
    }
    list() {
        if (this.products.length === 0) {
            console.log("Belum ada produk dalam inventori.");
        } else {
            console.log();
            console.log();
            console.log();
            console.log("\n=== Daftar Produk ===");
            this.products.forEach(p => {
                console.log(`ID: ${p.id} | Nama: ${p.name} | Harga: ${p.price} | Stok: ${p.stock}`);
            });
        }
    }
}

// ========== CLI ========== //
const inv = new Inventory();

while (true) {
    console.log("\n=== Inventory Menu ===");
    console.log("1. Tambah Produk");
    console.log("2. Hapus Produk");
    console.log("3. Restock");
    console.log("4. Jual Produk");
    console.log("5. Tampilkan Semua");
    console.log("6. Keluar");
    const choice = prompt("> ");

    if (choice === "1") {
        const id = prompt("ID Produk: ");
        const name = prompt("Nama: ");
        const price = parseFloat(prompt("Harga: "));
        const stock = parseInt(prompt("Stok: "));
        const p = new Product(id, name, price, stock);
        inv.addProduct(p);
    } else if (choice === "2") {
        const id = prompt("ID Produk: ");
        inv.removeProduct(id);
    } else if (choice === "3") {
        const id = prompt("ID Produk: ");
        const qty = parseInt(prompt("Jumlah Restock: "));
        inv.restock(id, qty);
    } else if (choice === "4") {
        const id = prompt("ID Produk: ");
        const qty = parseInt(prompt("Jumlah Dijual: "));
        inv.sell(id, qty);
    } else if (choice === "5") {
        inv.list();
    } else if (choice === "6") {
        console.log("Keluar...");
        break;
    }else {
        console.log("Pilihan tidak valid.");
    }
}
