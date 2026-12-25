
package com.example.portfolio.service;

import com.example.portfolio.entity.ContactMessage;
import com.fasterxml.jackson.databind.ObjectMapper;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.net.URI;
import java.net.http.HttpClient;
import java.net.http.HttpRequest;
import java.net.http.HttpResponse;
import java.util.List;
import java.util.Map;

@Service
public class EmailService {

    @Value("${RESEND_API_KEY}")
    private String resendApiKey;

    @Value("${spring.mail.username}")
    private String receiverEmail;

    private final HttpClient httpClient = HttpClient.newHttpClient();
    private final ObjectMapper objectMapper = new ObjectMapper();

    public void sendContactNotification(ContactMessage contact) {

        try {
            Map<String, Object> emailData = Map.of(
                "from", "Portfolio Contact <onboarding@resend.dev>",
                "to", List.of(receiverEmail),
                "subject", "New Portfolio Contact Message",
                "reply_to", contact.getEmail(),
                "text",
                "You received a new message from your portfolio!\n\n" +
                "Name: " + contact.getName() + "\n" +
                "Email: " + contact.getEmail() + "\n\n" +
                "Message:\n" + contact.getMessage()
            );

            String json = objectMapper.writeValueAsString(emailData);

            HttpRequest request = HttpRequest.newBuilder()
                .uri(URI.create("https://api.resend.com/emails"))
                .header("Authorization", "Bearer " + resendApiKey)
                .header("Content-Type", "application/json")
                .POST(HttpRequest.BodyPublishers.ofString(json))
                .build();

            HttpResponse<String> response = httpClient.send(
                request,
                HttpResponse.BodyHandlers.ofString()
            );

            if (response.statusCode() < 200 ||
                response.statusCode() >= 300) {
                throw new RuntimeException(
                    "Resend email failed: " + response.body()
                );
            }

        } catch (Exception e) {
            throw new RuntimeException(
                "Unable to send contact notification", e
            );
        }
    }
}
