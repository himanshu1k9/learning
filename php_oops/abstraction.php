<?php

/**
 * -------------------
 * Abstraction: We use abstract classes or interfaces to define a "contract." We hide the complex implementation
 *              details and only show the "what" instead of the "how."
 */

abstract class PaymentGetway {
    abstract public function processPayment($amount);
    abstract public function cancelPayment($amount);

    public function getBalance() {
        return "Your balance is $1000";
    }
}

class Stripe extends PaymentGetway {
    #[Override]
    public function processPayment($amount)
    {
        return "Processing payment with amount $" . $amount . " with stripe...";
    }

    #[Override]
    public function cancelPayment($amount)
    {
        return "Your payment with Stripe cancelation is in process...";
    }
}

class Phonepay extends PaymentGetway {
    #[Override]
    public function processPayment($amount)
    {
        return "Processing payment with amount $" . $amount . " with phonepay...";
    }

    #[Override]
    public function cancelPayment($amount)
    {
        return "Your payment with Phonepay cancelation is in process...";
    }
}

$payment1 = new Stripe();
echo $payment1->processPayment(1000);