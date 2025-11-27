package com.shieldai.backend.model;

import jakarta.persistence.*;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Entity
@Table(name = "transactions")
@Data
@NoArgsConstructor
@AllArgsConstructor
public class Transaction {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String transactionId; // External ID
    private Long userId;
    private Double amount;
    private String merchant;
    private String category;
    private Double distanceFromHome;
    private Integer hourOfDay;

    private LocalDateTime timestamp;

    // Fraud Detection Results
    private Boolean isFraud;
    private Double riskScore;
    private String verdict; // Safe, Suspicious, Fraud

    // Status
    private String status; // PENDING, APPROVED, BLOCKED
}
