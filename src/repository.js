class Repository {

        constructor() {
            this.users = [];
            this.expenses = [];
            this.categories = [];
        }

        insertUser(newUser) {
          this.users.push(newUser);
        }
        insertExpense(newExpense) {
            this.expenses.push(newExpense);
        }
        getAllExpenses(){
            return this.expenses;
        }
        getExpenseById(id) {
            return this.expenses.find(x => x.id === id);
        }
        getAllCategories(){
            return this.categories;
        }
        updateExpense(id, {value, date, category}) {
            const index = this.expenses.findIndex(e => e.id === id);
            this.expenses[index] = {...this.expenses[index], value, date, category}
        }
        deleteExpense() {
            const index = this.expenses.findIndex(e => e.id === id);
            this.expenses.splice(index, 1);
        }


}

export default Repository;