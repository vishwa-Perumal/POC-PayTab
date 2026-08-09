package com.poc.system2.system2.repository;

import com.poc.system2.system2.model.CardEntity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface CardRepository extends JpaRepository<CardEntity, String> {
    Optional<CardEntity> findByCardNumber(String cardNumber);
}