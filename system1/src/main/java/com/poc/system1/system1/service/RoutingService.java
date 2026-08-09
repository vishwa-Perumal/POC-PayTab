package com.poc.system1.system1.service;

import com.poc.system1.system1.client.System2Client;
import com.poc.system1.system1.model.TransactionRequest;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Service;

@Service
public class RoutingService {

    @Autowired
    private System2Client system2Client;

    public ResponseEntity<String> processTransaction(TransactionRequest request) {
        // Routing Logic: Check if card number starts with '4' (Visa simulation)
        if (request.getCardNumber() == null || !request.getCardNumber().startsWith("4")) {
            return ResponseEntity
                    .status(HttpStatus.BAD_REQUEST)
                    .body("{\"status\": \"DECLINED\", \"reason\": \"Card range not supported\"}");
        }

        // Route valid transaction to System 2
        try {
            return system2Client.forwardToSystem2(request);
        } catch (Exception e) {
            return ResponseEntity
                    .status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("{\"status\": \"ERROR\", \"reason\": \"System 2 unavailable\"}");
        }
    }
}