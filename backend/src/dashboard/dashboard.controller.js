import TransactionModal from "../transaction/transaction.model.js";

// getting all transaction (debit/credit) details done by logged in user
export const getReport = async (req, res) =>{
    try{
        const {id} = req.user;

        const transactions = await TransactionModal.find({
            userId: id
        }).lean();

        let totalCredit = 0;
        let totalDebit = 0;

        transactions.forEach((txn) =>{
            if (txn.transactionType === "cr"){
                totalCredit += txn.amount;
            }
            else if(txn.transactionType === "dr"){
                totalDebit += txn.amount;
            }
        });
        
        const totalTransaction = transactions.length;
        const balance = totalCredit - totalDebit;

        const estimate = (value) => Math.floor(value + value * 0.15);

        // console.log(transactions);
        
        res.status(200).json({
            summary:{
                totalTransaction,
                totalCredit,
                totalDebit,
                balance,
                
                totalTransactionEstimate: estimate(totalTransaction),
                totalCreditEstimate: estimate(totalCredit),
                totalDebitEstimate: estimate(totalDebit),
                balanceEstimate: estimate(balance),
            }
        })

    } catch(err){
        res.status(500).json({
            message: err.message || "Internal server error",
        })
    }
}