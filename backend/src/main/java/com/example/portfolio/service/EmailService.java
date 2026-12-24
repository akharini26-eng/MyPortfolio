
package com.example.portfolio.service;

import com.example.portfolio.entity.ContactMessage;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    @Value("${spring.mail.username}")
    private String receiverEmail;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    public void sendContactNotification(ContactMessage contact) {

        SimpleMailMessage mail = new SimpleMailMessage();

        mail.setTo(receiverEmail);
        mail.setSubject("New Portfolio Contact Message");

        mail.setText(
            "You received a new message from your portfolio!\n\n" +
            "Name: " + contact.getName() + "\n" +
            "Email: " + contact.getEmail() + "\n\n" +
            "Message:\n" + contact.getMessage()
        );

        mailSender.send(mail);
    }
}
