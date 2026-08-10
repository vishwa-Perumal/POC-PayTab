package com.poc.system1.system1.controller;

import com.poc.system1.system1.model.TransactionRequest;
import com.poc.system1.system1.service.RoutingService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

//@CrossOrigin(origins = "http://localhost:5173")
@RestController
@RequestMapping("/api/v1")
public class TransactionController {

    @Autowired
    private RoutingService routingService;

    @PostMapping("/transactions")
    public ResponseEntity<String> handleTransaction(@Valid @RequestBody TransactionRequest request) {
        return routingService.processTransaction(request);
    }
}
