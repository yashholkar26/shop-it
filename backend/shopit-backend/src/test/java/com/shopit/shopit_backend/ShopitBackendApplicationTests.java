package com.shopit.shopit_backend;

import org.junit.jupiter.api.Test;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.test.context.SpringBootTest;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.shopit.shopit_backend.auth.AuthService;
import com.shopit.shopit_backend.auth.LoginRequest;
import com.shopit.shopit_backend.auth.RegisterRequest;
import com.shopit.shopit_backend.user.UserRepository;

@SpringBootTest
class ShopitBackendApplicationTests {

	@Autowired
	private AuthService authService;

	@Autowired
	private UserRepository userRepository;

	@Autowired
	private PasswordEncoder passwordEncoder;

	@Test
	void contextLoads() {
	}

	@Test
	void registrationHashesPasswordAndLoginIgnoresEmailCase() {
		authService.register(new RegisterRequest("Shopper", "Shopper@Example.com", "secret123"));

		var user = userRepository.findByEmail("shopper@example.com").orElseThrow();
		org.junit.jupiter.api.Assertions.assertNotEquals("secret123", user.getPasswordHash());
		org.junit.jupiter.api.Assertions.assertTrue(
				passwordEncoder.matches("secret123", user.getPasswordHash()));

		var loggedIn = authService.login(new LoginRequest("SHOPPER@example.com", "secret123"));
		org.junit.jupiter.api.Assertions.assertEquals("shopper@example.com", loggedIn.email());

		userRepository.deleteAll();
	}
}
