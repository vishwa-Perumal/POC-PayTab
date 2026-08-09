package com.poc.system1.system1.client;

import com.poc.system1.system1.model.TransactionRequest;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.ResponseEntity;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

@Component
public class System2Client {

    private final RestTemplate restTemplate;

    @Value("${system2.base-url}")
    private String system2BaseUrl;

    public System2Client() {
        this.restTemplate = new RestTemplate();
    }

    public ResponseEntity<String> forwardToSystem2(TransactionRequest request) {
        String url = system2BaseUrl + "/api/v1/process";
        return restTemplate.postForEntity(url, request, String.class);
    }
}