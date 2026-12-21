package com.shopit.shopit_backend.auth;

public class InvalidCredentialsException extends RuntimeException {
    public InvalidCredentialsException() {
        super("The email or password you entered is incorrect.");
    }
}
