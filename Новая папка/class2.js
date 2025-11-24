// class2.js
import { Department } from "./class1.js";

export class ITDepartment extends Department {
    constructor(name, employeesCount, budget, supportLevel) {
        super(name, employeesCount, budget);
        this._supportLevel = supportLevel; // уровень поддержки (например, "24/7", "office-only")
    }

    get supportLevel() {
        return this._supportLevel;
    }
    set supportLevel(value) {
        this._supportLevel = value;
    }

    show() {
        console.log(
            `IT-отдел: ${this.name}, сотрудников: ${this.employeesCount}, ` +
            `бюджет: ${this.budget} руб., уровень поддержки: ${this._supportLevel}`
        );
    }

    clear() {
        // очищаем базовые поля через родительский метод
        super.clear();
        this._supportLevel = null;
    }

    copy() {
        return new ITDepartment(
            this.name,
            this.employeesCount,
            this.budget,
            this._supportLevel
        );
    }

    static clone(itDept) {
        return new ITDepartment(
            itDept.name,
            itDept.employeesCount,
            itDept.budget,
            itDept.supportLevel
        );
    }
}
