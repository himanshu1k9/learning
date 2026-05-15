<?php

/**
 * ----------------------
 * Polymorphism allows different classes to be treated as the same "type," but they behave differently.
 * ----------------------------------------------------------------------------------------------------------
 */

interface Logger {
    // public function logSuccess($message);
    public function logError($message);
    // public function logInfo($message);
}

class FileLogger implements Logger {
    #[Override]
    public function logError($message)
    {
        return "Writting message to a .txt file has an error: " . $message . "Please verify and rewrite.";
    }
}

 class DatabaseLogger implements Logger {
    #[Override]
    public function logError($message)
    {
        return "Inserting data into your database  has an error: " . $message . "Please verify and reinset.";
    }
 }