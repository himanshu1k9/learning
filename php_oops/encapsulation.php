<?php

/**
 * ----------------------
 * is the practice of bundling data and methods into a single unit (a class) and restricting access to 
 * the inner workings. It’s about safety and simplicity.
 * Note: - we use access modifiers (private, protected, public) to lock down the internal state of an object.
 * ----------------------------------------------------------------
 */
class BanckAccount {
    private $balance;

    public function __construct($amount)
    {
        $this->balance = $amount;
    }

    public function deposite($amount) {
        if($amount > 0) {
            $this->balance += $amount;
            return "Amount $" . $amount . " has been credited into your account.";
        }
        return "Please provide a valid amount.";
    }

    public function withdrow($amount) {
        if($this->balance >= $amount) {
            $this->balance -= $amount;
            return "Your withdrowal of $" . $amount . " has been successfull.";
        } else {
            return "Insufficient funcd.";
        }
    }

    public function checkbalance() {
        return "Your available balance is $" . $this->balance . " in your account.";
    }
}

$account = new BanckAccount(1000);
echo $account->checkbalance();
echo $account->deposite(1000);
echo $account->checkbalance();
echo $account->withdrow(1500);
echo $account->checkbalance();