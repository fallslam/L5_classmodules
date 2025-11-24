// class1.js
export class Department {
    constructor(name, employeesCount, budget) {
        this._name = name;               // название отдела
        this._employeesCount = employeesCount; // количество сотрудников
        this._budget = budget;           // бюджет отдела
    }

    get name() {
        return this._name;
    }
    set name(value) {
        this._name = value;
    }

    get employeesCount() {
        return this._employeesCount;
    }
    set employeesCount(value) {
        this._employeesCount = value;
    }

    get budget() {
        return this._budget;
    }
    set budget(value) {
        this._budget = value;
    }

    show() {
        console.log(
            `Отдел: ${this._name}, сотрудников: ${this._employeesCount}, бюджет: ${this._budget} руб.`
        );
    }

    clear() {
        this._name = null;
        this._employeesCount = 0;
        this._budget = 0;
    }

    copy() {
        return new Department(this.name, this.employeesCount, this.budget);
    }

    // приватный метод, как пример инкапсуляции
    #secretReorg() {
        this._budget = Math.round(this._budget * 0.9);
    }

    static clone(department) {
        return new Department(
            department.name,
            department.employeesCount,
            department.budget
        );
    }
}
