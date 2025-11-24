// index.js
import { Department } from "./class1.js";
import { ITDepartment } from "./class2.js";

const mainDept = new Department("Отдел продаж", 15, 2_000_000);
const itDept = new ITDepartment("IT-отдел", 8, 3_500_000, "24/7");

// Родительский класс
console.log("Родительский класс Department");
mainDept.show();

const deptCopy = mainDept.copy();
console.log("Копия отдела:");
deptCopy.show();

mainDept.clear();
console.log("После clear() для Department:");
mainDept.show();

// Дочерний класс
console.log("Дочерний класс ITDepartment");
itDept.show();

const itCopy = itDept.copy();
console.log("Копия IT-отдела:");
itCopy.show();

const itClone = ITDepartment.clone(itDept);
console.log("Клон IT-отдела:");
itClone.show();

itDept.clear();
console.log("После clear() для ITDepartment:");
itDept.show();
