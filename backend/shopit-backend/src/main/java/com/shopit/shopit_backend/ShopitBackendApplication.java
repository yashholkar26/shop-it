package com.shopit.shopit_backend;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
@org.springframework.context.annotation.ComponentScan(basePackages = "com.shopit.shopit_backend")
@org.springframework.data.jpa.repository.config.EnableJpaRepositories(basePackages = "com.shopit.shopit_backend.user")
public class ShopitBackendApplication {

	public static void main(String[] args) {
		SpringApplication.run(ShopitBackendApplication.class, args);
	}

}
