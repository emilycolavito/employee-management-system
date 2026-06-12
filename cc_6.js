class Employee {
    constructor(name, department) {
        this.name = name;
        this.department = department;
    }

    describe() {
        return `${this.name} works in the ${this.department} department.`;
    }
}

class Manager extends Employee {
    constructor(name, department, teamSize) {
        super(name, department);
        this.teamSize = teamSize;
    }

    describe() {
        return `${this.name} manages the ${this.department} department with a team of ${this.teamSize} employees.`;
    }
}

class Company {
    constructor() {
        this.employees = [];
    }

    addEmployee(employee) {
        this.employees.push(employee);
    }

    listEmployees() {
        for (let i = 0; i < this.employees.length; i++) {
            console.log(this.employees[i].describe());
        }
    }
}

const employee1 = new Employee("Emily", "Marketing");
const employee2 = new Employee("Sarah", "Sales");
const employee3 = new Employee("Michael", "Customer Service");

const manager1 = new Manager("Jessica", "Marketing", 5);
const manager2 = new Manager("David", "Sales", 8);

const company = new Company();

company.addEmployee(employee1);
company.addEmployee(employee2);
company.addEmployee(employee3);
company.addEmployee(manager1);
company.addEmployee(manager2);

company.listEmployees();