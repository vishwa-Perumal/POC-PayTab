package com.poc.system2.system2.controller;


import com.poc.system2.system2.dto.TransactionRequest;
import com.poc.system2.system2.dto.TransactionResponse;
import com.poc.system2.system2.model.CardEntity;
import com.poc.system2.system2.repository.CardRepository;
import com.poc.system2.system2.service.BankingService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1")
public class BankingController {

    @Autowired
    private BankingService bankingService;

    @Autowired
    private CardRepository cardRepository;

    @PostMapping("/process")
    public ResponseEntity<TransactionResponse> processTransaction(@RequestBody TransactionRequest request) {
        TransactionResponse response = bankingService.processCoreTransaction(request);
        if ("SUCCESS".equalsIgnoreCase(response.getStatus())) {
            return ResponseEntity.ok(response);
        } else {
            return ResponseEntity.badRequest().body(response);
        }
    }

    // Added endpoint for Super Admin Dashboard lookup
    @GetMapping("/cards/{cardNumber}")
    public ResponseEntity<CardEntity> getCardDetails(@PathVariable String cardNumber) {
        return cardRepository.findByCardNumber(cardNumber)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}