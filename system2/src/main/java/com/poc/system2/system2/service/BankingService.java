package com.poc.system2.system2.service;

import com.poc.system2.system2.dto.TransactionRequest;
import com.poc.system2.system2.dto.TransactionResponse;
import com.poc.system2.system2.model.CardEntity;
import com.poc.system2.system2.repository.CardRepository;
import com.poc.system2.system2.security.HashUtil;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import jakarta.annotation.PostConstruct;
import java.math.BigDecimal;
import java.util.Optional;

@Service
public class BankingService {

    @Autowired
    private CardRepository cardRepository;

    @PostConstruct
    public void initTestData() {
        // Seed default test card with $SHA-256$ hashed PIN ('1234' -> hash)
        if (cardRepository.count() == 0) {
            CardEntity testCard = new CardEntity();
            testCard.setCardNumber("4111222233334444");
            // Hash for PIN '1234'
            testCard.setPinHash(HashUtil.hashPin("1234"));
            testCard.setBalance(new BigDecimal("500.00"));
            cardRepository.save(testCard);
        }
    }

    public TransactionResponse processCoreTransaction(TransactionRequest request) {
        // 1. Validate if Card Number exists
        Optional<CardEntity> cardOpt = cardRepository.findByCardNumber(request.getCardNumber());
        if (cardOpt.isEmpty()) {
            return new TransactionResponse("DECLINED", "Invalid card", null);
        }

        CardEntity card = cardOpt.get();

        // 2. Validate PIN via $SHA-256$ Hashing Match
        boolean isPinValid = HashUtil.verifyPin(request.getPin(), card.getPinHash());
        if (!isPinValid) {
            return new TransactionResponse("DECLINED", "Invalid PIN", null);
        }

        // 3. Process Transaction Type (Withdraw vs Top-Up)
        if ("withdraw".equalsIgnoreCase(request.getType())) {
            if (card.getBalance().compareTo(request.getAmount()) < 0) {
                return new TransactionResponse("DECLINED", "Insufficient balance", card.getBalance());
            }
            card.setBalance(card.getBalance().subtract(request.getAmount()));
        } else if ("topup".equalsIgnoreCase(request.getType())) {
            card.setBalance(card.getBalance().add(request.getAmount()));
        } else {
            return new TransactionResponse("DECLINED", "Invalid transaction type", card.getBalance());
        }

        // Save updated balance
        cardRepository.save(card);

        return new TransactionResponse("SUCCESS", "Transaction completed successfully", card.getBalance());
    }
}