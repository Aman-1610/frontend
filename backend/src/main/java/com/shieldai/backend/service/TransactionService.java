package com.shieldai.backend.service;

import com.shieldai.backend.dto.FraudCheckResponse;
import com.shieldai.backend.dto.MlRequest;
import com.shieldai.backend.dto.TransactionRequest;
import com.shieldai.backend.model.Transaction;
import com.shieldai.backend.repository.TransactionRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.time.LocalDateTime;
import java.util.UUID;

@Service
public class TransactionService {

    @Autowired
    private TransactionRepository transactionRepository;

    @Autowired
    private org.springframework.messaging.simp.SimpMessagingTemplate messagingTemplate;

    @Value("${ml.service.url}")
    private String mlServiceUrl;

    private final RestTemplate restTemplate = new RestTemplate();

    public Transaction processTransaction(TransactionRequest request) {
        // 1. Create Transaction Entity
        Transaction transaction = new Transaction();
        transaction.setTransactionId(UUID.randomUUID().toString());
        transaction.setUserId(request.getUserId());
        transaction.setAmount(request.getAmount());
        transaction.setMerchant(request.getMerchant());
        transaction.setCategory(request.getCategory());
        transaction.setDistanceFromHome(request.getDistanceFromHome());
        transaction.setHourOfDay(request.getHourOfDay());
        transaction.setTimestamp(LocalDateTime.now());
        transaction.setStatus("PENDING");

        // 2. Call ML Model for Fraud Detection
        try {
            MlRequest mlRequest = MlRequest.builder()
                    .amount(request.getAmount())
                    .merchant(request.getMerchant())
                    .category(request.getCategory())
                    .distanceFromHome(request.getDistanceFromHome())
                    .hourOfDay(request.getHourOfDay())
                    .build();

            FraudCheckResponse response = restTemplate.postForObject(
                    mlServiceUrl,
                    mlRequest,
                    FraudCheckResponse.class);

            if (response != null) {
                transaction.setIsFraud(response.getIsFraud());
                transaction.setRiskScore(response.getRiskScore());
                transaction.setVerdict(response.getVerdict());

                if (response.getIsFraud()) {
                    transaction.setStatus("BLOCKED");
                } else {
                    transaction.setStatus("APPROVED");
                }
            } else {
                // Fallback if ML service returns null
                fallbackFraudCheck(transaction);
            }

        } catch (Exception e) {
            System.err.println("Error calling ML Service: " + e.getMessage());
            // Fallback to Rule-Based System
            fallbackFraudCheck(transaction);
        }

        // 3. Save to Database
        Transaction savedTransaction = transactionRepository.save(transaction);

        // 4. Broadcast to WebSocket
        messagingTemplate.convertAndSend("/topic/transactions", savedTransaction);

        return savedTransaction;
    }

    private void fallbackFraudCheck(Transaction transaction) {
        // Simple Rule-Based Logic
        boolean isFraud = false;
        double riskScore = 0.0;

        if (transaction.getAmount() > 10000) {
            isFraud = true;
            riskScore = 0.9;
        } else if (transaction.getDistanceFromHome() > 500) {
            isFraud = true;
            riskScore = 0.8;
        }

        transaction.setIsFraud(isFraud);
        transaction.setRiskScore(riskScore);
        transaction.setVerdict(isFraud ? "Fraud (Rule-Based)" : "Safe");
        transaction.setStatus(isFraud ? "BLOCKED" : "APPROVED");
    }
}
