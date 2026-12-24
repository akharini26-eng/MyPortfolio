
package com.example.portfolio.controller;

import com.example.portfolio.entity.ContactMessage;
import com.example.portfolio.service.ContactService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.validation.Valid;
import com.example.portfolio.service.EmailService;
@RestController
@RequestMapping("/api/contact")
@CrossOrigin(origins = "http://localhost:5173")
public class ContactController {

    private final ContactService contactService;
    private final EmailService emailService;

    public ContactController(
            ContactService contactService,
            EmailService emailService) {

        this.contactService = contactService;
        this.emailService = emailService;
    }

    @PostMapping
    public ResponseEntity<String> submitContact(
            @Valid @RequestBody ContactMessage contactMessage) {

        contactService.saveMessage(contactMessage);
        emailService.sendContactNotification(contactMessage);

        return ResponseEntity.ok(
            "Your message has been sent successfully!"
        );
    }
}
