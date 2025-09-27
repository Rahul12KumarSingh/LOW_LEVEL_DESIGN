
// const current = new Date() ;

// const month = current.getMonth() ;
// const year = current.getFullYear() ;
// const day = current.getDate() ;


// console.log(`Current Date : ${day}-${month+1}-${year}`) ;
// console.log("current : " , current) ;
 

//Bank Account...

//Depositing..
//WithDrawing..
//Balance...


class BankAccount {
    constructor(intitalAmount : number) {
        this.balance = intitalAmount ;
    }
 
    private balance : number = 0 ;

    deposit(amount : number){
        this.balance += amount ;
    }

    withdraw(amount : number){
         if(this.balance >= amount){
            this.balance -= amount ;
         }
    }

    checkBalance(): number{
        return this.balance ;
    }
}

const rahulAccount = new BankAccount(500) ;

rahulAccount.deposit(1000) ;
rahulAccount.withdraw(400) ;

const balance : number = rahulAccount.checkBalance() ;
console.log("Balance is : " , balance) ;





