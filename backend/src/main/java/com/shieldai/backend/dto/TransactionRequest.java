package com.shieldai.backend.dto;

import lombok.Data;

@Data
public class TransactionRequest {
    private Long userId;
    private Double amount;
    private String merchant;
    private String category;
    private Double distanceFromHome;
    private Integer hourOfDay;
}
