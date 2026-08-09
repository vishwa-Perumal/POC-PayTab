package com.poc.system2.system2.dto;

import lombok.AllArgsConstructor;
import lombok.Data;
import java.math.BigDecimal;

@Data
public class TransactionResponse {
    private String status;
    private String reason;
    private BigDecimal updatedBalance;

    public TransactionResponse(String status, String reason, BigDecimal updatedBalance) {
        this.status = status;
        this.reason = reason;
        this.updatedBalance = updatedBalance;
    }

    public String getStatus() {
        return status;
    }

    public void setStatus(String status) {
        this.status = status;
    }

    public String getReason() {
        return reason;
    }

    public void setReason(String reason) {
        this.reason = reason;
    }

    public BigDecimal getUpdatedBalance() {
        return updatedBalance;
    }

    public void setUpdatedBalance(BigDecimal updatedBalance) {
        this.updatedBalance = updatedBalance;
    }
}