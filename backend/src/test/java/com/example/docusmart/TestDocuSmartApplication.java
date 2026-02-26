package com.example.docusmart;

import org.springframework.boot.SpringApplication;

public class TestDocuSmartApplication {

	public static void main(String[] args) {
		SpringApplication.from(DocuSmartApplication::main).with(TestcontainersConfiguration.class).run(args);
	}

}
