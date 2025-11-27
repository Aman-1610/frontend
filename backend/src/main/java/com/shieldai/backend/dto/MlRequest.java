package com.shieldai.backend.dto;

import com.fasterxml.jackson.annotation.JsonProperty;
import lombok.Builder;
import lombok.Data;

@Data
@Builder
public class MlRequest {
    private Double amount;
    private String merchant;
    private String category;

    @JsonProperty("distance_from_home")
    private Double distanceFromHome;

    @JsonProperty("hour_of_day")
    private Integer hourOfDay;
}
